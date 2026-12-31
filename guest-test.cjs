globalThis.AsyncLocalStorage = require("node:async_hooks").AsyncLocalStorage;
const { chromium } = require("playwright-core"),
  assert = require("node:assert/strict");
(async () => {
  process.env.BUCKET_NAME = "test-" + crypto.randomUUID();
  process.env.KeyID = process.env.applicationKey = "test";
  process.env.SESSION_SECRET = crypto.randomUUID();
  process.env.ADMIN_EMAIL = "demo@example.invalid";
  process.env.ADMIN_PASSWORD = crypto.randomUUID();
  const map = new Map(
    ["UltraBook", "TabPlus"].map((id, i) => [
      "products/" + id,
      {
        id,
        title: id,
        category: "Laptop",
        price: 1000 * (i + 1),
        stock: 5,
        img: "/c15be5a51b8a9753.png",
      },
    ]),
  );
  const originalFetch = global.fetch;
  let listings = 0,
    busyUploads = 0,
    lostReplies = 0,
    visitor = 0;
  global.fetch = async (input, init) => {
    const req = new Request(input, init);
    const { hostname, pathname } = new URL(req.url);
    if (hostname === "127.0.0.1") return originalFetch(req);
    const host = "https://storage.invalid";
    if (hostname === "api.backblazeb2.com")
      return Response.json({
        apiInfo: { storageApi: { apiUrl: host, downloadUrl: host } },
        authorizationToken: "test",
      });
    assert.equal(hostname, "storage.invalid");
    if (pathname.endsWith("list_buckets"))
      return Response.json({
        buckets: [{ bucketType: "allPrivate", bucketId: "test" }],
      });
    if (pathname.endsWith("list_file_names")) {
      listings++;
      const { prefix } = await req.json();
      return Response.json({
        files: [...map.keys()]
          .map((k) => ({ fileName: "shop/" + k }))
          .filter((f) => f.fileName.startsWith(prefix)),
      });
    }
    if (pathname.endsWith("hide_file")) {
      map.delete((await req.json()).fileName.slice(5));
      return Response.json({});
    }
    if (pathname.endsWith("get_upload_url"))
      return Response.json({
        uploadUrl: host + "/upload",
        authorizationToken: "test",
      });
    if (pathname === "/upload") {
      if (busyUploads > 0) {
        busyUploads--;
        return Response.json({ code: "service_unavailable" }, { status: 503 });
      }
      const name = req.headers.get("X-Bz-File-Name").slice(5);
      map.set(name, await req.json());
      if (lostReplies > 0 && name.startsWith("orders/")) {
        lostReplies--;
        return Response.json({ code: "timeout" }, { status: 503 });
      }
      return Response.json({});
    }
    const key = pathname.split("/shop/")[1];
    return map.has(key)
      ? Response.json(map.get(key))
      : new Response(null, { status: 404 });
  };
  const app = require("next")({ dev: false });
  await app.prepare();
  require("http")
    .createServer(app.getRequestHandler())
    .listen(3487, "127.0.0.1");
  const base = "http://127.0.0.1:3487";
  const b = await chromium.launch({ channel: "msedge", headless: true });
  const p = await b.newPage();
  p.setDefaultTimeout(9000);
  const errors = [];
  p.on("pageerror", (e) => errors.push(e.message));
  let browserCatalogRequests = 0;
  p.on("request", (r) => {
    if (r.url() === base + "/api/shop" && r.method() === "GET")
      browserCatalogRequests++;
  });
  const html = await (await fetch(base)).text();
  assert.match(html, /aria-label="Shopping"/);
  assert(html.includes("UltraBook"));
  for (const width of [1440, 390, 320, 768]) {
    await p.setViewportSize({ width, height: 840 });
    await p.goto(base);
    await p.waitForSelector("nav[aria-label=Shopping]");
    assert.equal(
      await p.locator('a[href*="/admin"],a[href*="/account"]').count(),
      0,
    );
    assert.equal(
      await p
        .locator("nav[aria-label=Shopping] .lucide-circle-user-round")
        .count(),
      0,
    );
    assert.equal(await p.getByText(/log ?in|sign ?(up|in)/i).count(), 0);
    await p.goto(base + "/checkout");
    await p.waitForSelector(".delivery-fields");
    assert.equal(await p.locator("input[type=password]").count(), 0);
    assert(
      await p.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
    );
    console.log("navbar + checkout", width);
  }
  assert.match(
    await (await fetch(base + "/checkout")).text(),
    /class="delivery-fields/,
  );
  assert.equal(listings, 2);
  assert.equal(browserCatalogRequests, 0);
  console.log("SSR and shared catalog cache passed");
  await p.setViewportSize({ width: 390, height: 840 });
  await p.evaluate(() =>
    localStorage.setItem(
      "tbi-cart",
      JSON.stringify({ UltraBook: 2, TabPlus: 1 }),
    ),
  );
  await p.goto(base);
  await p.getByRole("button", { name: "Shopping cart", exact: true }).click();
  await p.locator('[href="/checkout?cart=1"]').click();
  await p.waitForSelector(".order-entry");
  assert.equal(await p.locator(".order-entry").count(), 2);
  const info = {
    customer: "Guest Test",
    phone: "9800000000",
    email: "guest@example.invalid",
    district: "Kathmandu",
    city: "Kathmandu",
    address: "Ward 8",
    notes: "Call first",
  };
  for (const [k, v] of Object.entries(info))
    await p.fill("[name=" + k + "]", v);
  await p.getByText("Review order", { exact: true }).click();
  await p.getByText("Edit details or items").click();
  await p.locator('[aria-label="Decrease quantity"]').first().click();
  await p.getByText("Review order", { exact: true }).click();
  map.get("products/UltraBook").price = 1500;
  await p.getByText("Place order", { exact: true }).click();
  await p.getByRole("alert").filter({ hasText: "Price changed" }).waitFor();
  map.get("products/UltraBook").price = 1000;
  await p.getByText("Place order", { exact: true }).click();
  await p.waitForSelector("text=Order received");
  const orders = [...map.values()].filter((r) => r.email);
  assert.equal(orders.length, 1);
  const order = orders[0];
  assert.equal(order.total, 3000);
  assert.equal(order.payment, "Unpaid");
  assert.equal(order.status, "Pending");
  assert.equal(order.source, "Guest checkout");
  assert.deepEqual(
    await p.evaluate(() => JSON.parse(localStorage.getItem("tbi-cart"))),
    { UltraBook: 1 },
  );
  const get = async () =>
    p.evaluate(
      async () => await (await fetch("/api/shop?orders&admin")).json(),
    );
  assert(!(await get()).orders);
  for (const data of [
    { action: "signup" },
    { action: "login", email: info.email, password: "test12345678" },
    { action: "delete", kind: "orders", id: order.id },
    { action: "checkout", kind: "products" },
    { action: "checkout", kind: "orders", id: order.id },
  ]) {
    const f = new FormData();
    for (const [k, v] of Object.entries(data)) f.set(k, v);
    const res = await fetch(base + "/api/shop", {
      method: "POST",
      headers: { "x-shop": "1" },
      body: f,
    });
    assert(res.status >= 400);
  }
  console.log("guest receipt, privacy, cart and access checks passed");
  await p.goto(base + "/account?product=TabPlus");
  await p.waitForSelector(".order-entry");
  assert(p.url().includes("/checkout?product=TabPlus"));
  await p.goto(base + "/admin/login");
  await p.fill("[name=email]", process.env.ADMIN_EMAIL);
  await p.fill("[name=password]", process.env.ADMIN_PASSWORD);
  const password = p.locator("[name=password]");
  await p.getByRole("button", { name: "Show password" }).click();
  assert.equal(await password.getAttribute("type"), "text");
  await p.getByRole("button", { name: "Hide password" }).click();
  assert.equal(await password.getAttribute("type"), "password");
  await p.getByText("Log in", { exact: true }).click();
  await p.waitForSelector(".commerce");
  assert.equal((await get()).orders.length, 1);
  const productSave = await p.request.post(base + "/api/shop", {
    headers: { "x-shop": "1" },
    multipart: {
      kind: "products",
      action: "save",
      id: "UltraBook",
      title: "Updated laptop",
      price: "1500",
    },
  });
  assert.equal(productSave.status(), 200);
  assert((await (await fetch(base)).text()).includes("Updated laptop"));
  console.log("Live price verification and catalog invalidation passed");
  const send = async (data, admin, ip = "10.0.0." + ++visitor) => {
    const options = {
      headers: { "x-shop": "1", "x-forwarded-for": ip },
      multipart: data,
    };
    const res = admin
      ? await p.request.post(base + "/api/shop", options)
      : await guest.post(base + "/api/shop", options);
    return { status: res.status(), ...(await res.json()) };
  };
  const guest = (await b.newContext()).request;
  const guestOrder = (qty) => ({
    ...info,
    action: "checkout",
    kind: "orders",
    order: crypto.randomUUID(),
    product: "TabPlus",
    qty: String(qty),
    unitPrice: "2000",
  });
  const orderCount = () =>
    [...map.keys()].filter((k) => k.startsWith("orders/")).length;
  const stock = () => map.get("products/TabPlus").stock;
  const setStock = (n) => (map.get("products/TabPlus").stock = n);
  const saved = (id) =>
    map.get(
      [...map.keys()].find((k) => k.startsWith("orders/") && k.endsWith(id)),
    );
  const update = (order, id, status, qty = 3) =>
    send({ ...order, action: "save", id, status, qty: String(qty) }, true);
  // The browser order placed earlier took one unit of each product.
  assert.equal(stock(), 4);
  setStock(5);
  const before = orderCount();
  const first = guestOrder(3);
  const [one, two] = [await send(first), await send(first)];
  assert.equal(one.status, 200);
  assert.equal(two.id, one.id);
  assert.equal(orderCount(), before + 1);
  assert.equal(stock(), 2);
  const moved = { ...first, email: "new@example.invalid", qty: "2" };
  const edited = await send({ ...moved, tried: first.email });
  assert.equal(edited.id, one.id);
  assert.equal(orderCount(), before + 1);
  assert.equal(saved(one.id).email, "new@example.invalid");
  assert.equal(stock(), 3);
  console.log("repeated or edited checkout keeps one order");
  busyUploads = 2;
  assert.equal((await send(guestOrder(1))).status, 200);
  assert.equal(stock(), 2);
  busyUploads = 3;
  assert.equal((await send(guestOrder(1))).status, 503);
  assert.equal(orderCount(), before + 2);
  assert.equal(stock(), 2);
  console.log("busy storage is retried");
  setStock(1);
  const race = await Promise.all([1, 1, 1].map((n) => send(guestOrder(n))));
  assert.deepEqual(race.map((r) => r.status).sort(), [200, 400, 400]);
  assert.equal(stock(), 0);
  console.log("the last unit sells once");
  setStock(3);
  const save = (status, qty) => update(moved, one.id, status, qty);
  assert.equal((await save("Processing", 2)).status, 200);
  assert.equal(stock(), 3);
  assert.equal((await send({ ...moved, qty: "1" })).status, 409);
  assert.equal((await save("Shipped", 5)).status, 200);
  assert.equal(stock(), 0);
  assert.equal((await save("Shipped", 6)).status, 400);
  assert.equal((await save("Cancelled", 5)).status, 200);
  assert.equal(stock(), 5);
  assert.equal((await save("Pending", 2)).status, 200);
  assert.equal(stock(), 3);
  const remove = (order, id) =>
    send({ action: "delete", kind: "orders", id, email: order.email }, true);
  assert.equal((await remove(moved, one.id)).status, 200);
  assert.equal(stock(), 5);
  const gone = guestOrder(2),
    delivered = await send(gone);
  await update(gone, delivered.id, "Delivered", 2);
  assert.equal((await remove(gone, delivered.id)).status, 200);
  assert.equal(stock(), 3);
  // An order confirmed before stock tracking must not add stock when cancelled.
  const old = guestOrder(1),
    legacyOrder = await send(old);
  await update(old, legacyOrder.id, "Processing", 1);
  delete saved(legacyOrder.id).stocked;
  assert.equal((await update(old, legacyOrder.id, "Cancelled", 1)).status, 200);
  assert.equal(stock(), 2);
  const product = (data) =>
    send(
      {
        kind: "products",
        action: "save",
        id: "TabPlus",
        title: "TabPlus",
        price: "2000",
        ...data,
      },
      true,
    );
  assert.equal((await product({ stock: "9", stockWas: "9" })).status, 200);
  assert.equal(stock(), 2);
  assert.match(
    (await product({ stock: "8", stockWas: "9" })).error,
    /changed to 2/,
  );
  assert.equal((await product({ stock: "8", stockWas: "2" })).status, 200);
  assert.equal(stock(), 8);
  console.log("stock follows orders and edits");
  setStock(5);
  const unsure = guestOrder(2);
  lostReplies = 3;
  const kept = await send(unsure);
  assert.equal(kept.status, 200);
  assert.equal(stock(), 3);
  assert.equal((await send(unsure)).id, kept.id);
  assert.equal(stock(), 3);
  busyUploads = 3;
  assert.equal((await remove(unsure, kept.id)).status, 503);
  assert.equal(stock(), 3);
  assert.equal((await remove(unsure, kept.id)).status, 200);
  assert.equal(stock(), 5);
  setStock(null);
  const untracked = guestOrder(2),
    placed = await send(untracked);
  setStock(5);
  await update(untracked, placed.id, "Processing", 2);
  assert.equal(stock(), 5);
  await update(untracked, placed.id, "Processing", 3);
  assert.equal(stock(), 4);
  await update(untracked, placed.id, "Cancelled", 3);
  assert.equal(stock(), 5);
  console.log("stock survives storage errors and late counting");
  setStock(50);
  const repeat = guestOrder(1);
  for (let i = 0; i < 12; i++)
    assert.equal((await send(repeat, false, "10.9.9.9")).status, 200);
  for (let i = 0; i < 9; i++)
    assert.equal((await send(guestOrder(1), false, "10.9.9.9")).status, 200);
  assert.equal((await send(guestOrder(1), false, "10.9.9.9")).status, 429);
  assert.equal((await send(guestOrder(1), false, "10.9.9.8")).status, 200);
  setStock(8);
  console.log("one visitor cannot flood orders");
  // Lost reply, then the customer edits the email and tries again, without
  // crypto.randomUUID as on a plain http page.
  const shopper = await (await b.newContext()).newPage();
  shopper.setDefaultTimeout(9000);
  await shopper.addInitScript(() => (crypto.randomUUID = undefined));
  await shopper.goto(base + "/checkout?product=TabPlus");
  await shopper.waitForSelector(".order-entry");
  for (const [k, v] of Object.entries(info))
    await shopper.fill("[name=" + k + "]", v);
  let lost = false;
  await shopper.route("**/api/shop", async (route) => {
    if (lost || route.request().method() !== "POST") return route.continue();
    lost = true;
    await route.fetch();
    await route.abort();
  });
  const beforeLost = orderCount();
  await shopper.getByText("Review order", { exact: true }).click();
  await shopper.getByText("Place order", { exact: true }).click();
  await shopper
    .getByRole("alert")
    .filter({ hasText: "won’t be ordered twice" })
    .waitFor();
  assert.equal(orderCount(), beforeLost + 1);
  await shopper.getByText("Edit details or items").click();
  await shopper.fill("[name=email]", "fixed@example.invalid");
  await shopper.getByText("Review order", { exact: true }).click();
  await shopper.getByText("Place order", { exact: true }).click();
  await shopper.waitForSelector("text=Order received");
  assert.equal(orderCount(), beforeLost + 1);
  assert.equal(stock(), 7);
  console.log("lost reply then edit keeps one order");
  const unsized = await new Promise((resolve, reject) => {
    const req = require("http").request(
      base + "/api/shop",
      {
        method: "POST",
        headers: {
          "x-shop": "1",
          "Content-Type": "multipart/form-data; boundary=x",
          "Transfer-Encoding": "chunked",
        },
      },
      (res) => {
        let text = "";
        res.on("data", (d) => (text += d));
        res.on("end", () => resolve(text));
      },
    );
    req.on("error", reject);
    req.end(
      '--x\r\nContent-Disposition: form-data; name="action"\r\n\r\nlogin\r\n--x--\r\n',
    );
  });
  assert.match(unsized, /Invalid input/);
  console.log("uploads without a size are refused");
  await p.goto(base);
  await p.waitForSelector("nav[aria-label=Shopping]");
  assert.equal(await p.locator('a[href*="/admin"]').count(), 0);
  assert.deepEqual(errors, []);
  console.log("legacy redirect and manual admin access passed");
  await b.close();
  process.exit(0);
})().catch((e) => {
  console.log(e.stack.slice(0, 600));
  process.exit(1);
});
