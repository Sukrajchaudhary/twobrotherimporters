import { unstable_cache, revalidateTag } from "next/cache";
import { storage } from "./b2";
import type { Row } from "@/components/Shop";

export async function get(key: string) {
  const file = await (await storage()).read(key, AbortSignal.timeout(15000));
  return file?.json();
}
export async function list(prefix: string) {
  const keys = await (await storage()).keys(prefix + "/");
  const rows = [];
  for (let i = 0; i < keys.length; i += 12)
    rows.push(...(await Promise.all(keys.slice(i, i + 12).map(get))));
  return rows.filter(Boolean).sort((a, b) => b.created - a.created);
}

const tag = "storefront-catalog";
const scope = process.env.BUCKET_NAME || "";
export const publicProducts = unstable_cache(
  async (): Promise<Row[]> =>
    (await list("products")).filter(
      (p) => !p.visibility || p.visibility === "Active",
    ),
  [scope, "active-products-v1"],
  { tags: [tag], revalidate: 120 },
);
const banners = unstable_cache(() => list("banners"), [scope, "banners-v1"], {
  tags: [tag],
  revalidate: 120,
});
export async function publicCatalog() {
  const [products, promos] = await Promise.all([publicProducts(), banners()]);
  return { products, banners: promos };
}
export function invalidateCatalog(kind: string) {
  if (kind === "products" || kind === "banners")
    revalidateTag(tag, { expire: 0 });
}
