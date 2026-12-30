const bucket = process.env.BUCKET_NAME!;
async function checked(r: Response) {
  if (!r.ok)
    throw new Error(
      "B2 " + r.status + " " + (await r.json().catch(() => ({}))).code,
    );
  return r.json();
}
async function connect() {
  const auth = await checked(
    await fetch("https://api.backblazeb2.com/b2api/v3/b2_authorize_account", {
      cache: "no-store",
      headers: {
        Authorization:
          "Basic " +
          Buffer.from(
            process.env.KeyID + ":" + process.env.applicationKey,
          ).toString("base64"),
      },
    }),
  );
  const { apiUrl, downloadUrl } = auth.apiInfo.storageApi;
  const headers = {
    Authorization: auth.authorizationToken,
    "Content-Type": "application/json",
  };
  async function call(name: string, body: object) {
    return checked(
      await fetch(apiUrl + "/b2api/v3/b2_" + name, {
        method: "POST",
        headers,
        body: JSON.stringify(body),
      }),
    );
  }
  const [b] = (
    await call("list_buckets", {
      accountId: auth.accountId,
      bucketName: bucket,
    })
  ).buckets;
  if (b?.bucketType !== "allPrivate") throw Error("Private bucket required");
  const bucketId = b.bucketId;
  return {
    async read(key: string) {
      const r = await fetch(downloadUrl + "/file/" + bucket + "/shop/" + key, {
        headers,
        cache: "no-store",
      });
      if (r.status === 404) return null;
      if (!r.ok) throw Error("Download " + r.status);
      return r;
    },
    async put(key: string, value: object, mediaType = "image/webp") {
      const fileName = "shop/" + key;
      if (value instanceof Buffer || !("deleted" in value)) {
        const u = await call("get_upload_url", { bucketId });
        const body = Buffer.isBuffer(value)
          ? value
          : Buffer.from(JSON.stringify(value));
        await checked(
          await fetch(u.uploadUrl, {
            method: "POST",
            headers: {
              Authorization: u.authorizationToken,
              "X-Bz-File-Name": fileName,
              "Content-Type": Buffer.isBuffer(value)
                ? mediaType
                : "application/json",
              "X-Bz-Content-Sha1": "do_not_verify",
            },
            body: new Uint8Array(body),
          }),
        );
      } else await call("hide_file", { bucketId, fileName });
    },
    async keys(prefix: string) {
      let startFileName: string | undefined;
      const keys: string[] = [];
      do {
        const page = await call("list_file_names", {
          bucketId,
          prefix: "shop/" + prefix,
          startFileName,
          maxFileCount: 1000,
        });
        for (const file of page.files) keys.push(file.fileName.slice(5));
        startFileName = page.nextFileName;
      } while (startFileName);
      return keys;
    },
  };
}
let connection: ReturnType<typeof connect> | undefined,
  expires = 0;
export function storage() {
  if (!connection || Date.now() > expires) {
    expires = Date.now() + 3600000;
    connection = connect().catch((e) => {
      connection = undefined;
      throw e;
    });
  }
  return connection;
}
