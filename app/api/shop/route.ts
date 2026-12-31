import { get, list, publicCatalog, invalidateCatalog } from "./catalog";
import { NextRequest, NextResponse } from "next/server";
import {
  randomUUID,
  createHash,
  createHmac,
  timingSafeEqual,
} from "node:crypto";

import sharp from "sharp";
import { storage } from "./b2";
import { legacy } from "../../../components/catalog";

const admin = process.env.ADMIN_EMAIL?.toLowerCase();
const hash = (s: string) => createHash("sha256").update(s).digest("hex");
const equal = (a: string, b: string) =>
  timingSafeEqual(Buffer.from(hash(a)), Buffer.from(hash(b)));
const sign = (s: string) =>
  createHmac("sha256", process.env.SESSION_SECRET!).update(s).digest("hex");
const reply = (data: object, status = 200) =>
  NextResponse.json(data, {
    status,
    headers: { "Cache-Control": "private, no-store" },
  });
class Invalid extends Error {
  constructor(
    message: string,
    readonly status = 400,
  ) {
    super(message);
  }
}
function check(
  test: unknown,
  message = "Invalid input",
  status = 400,
): asserts test {
  if (!test) throw new Invalid(message, status);
}
const uuid =
  /^[a-f0-9]{8}-[a-f0-9]{4}-4[a-f0-9]{3}-[89ab][a-f0-9]{3}-[a-f0-9]{12}$/;
function identity(req: NextRequest) {
  const [token, mac] = req.cookies.get("shop")?.value.split(".") || [];
  if (!token || !mac || !equal(sign(token), mac)) return "";
  const { email, until } = JSON.parse(
    Buffer.from(token, "base64url").toString(),
  );
  return until > Date.now() ? (email as string) : "";
}
function failure(e: unknown) {
  if (e instanceof Invalid) return reply({ error: e.message }, e.status);
  console.error(e instanceof Error ? e.message : "Shop error");
  return reply({ error: "Storage unavailable. Please try again." }, 503);
}
export async function GET(req: NextRequest) {
  try {
    const image = req.nextUrl.searchParams.get("image");
    if (image !== null) {
      check(uuid.test(image));
      const file = await (await storage()).read("images/" + image);
      return file
        ? new Response(file.body, {
            headers: {
              "Content-Type": "image/webp",
              "Cache-Control": "public,max-age=31536000,immutable",
              "X-Content-Type-Options": "nosniff",
            },
          })
        : new Response(null, { status: 404 });
    }
    const email = identity(req),
      isAdmin = !!email && email === admin;
    if (req.nextUrl.searchParams.has("editor")) {
      if (!isAdmin) return reply({ error: "Admin login required" }, 403);
      const id = req.nextUrl.searchParams.get("editor") || "";
      check(!id || uuid.test(id) || Object.hasOwn(legacy, id));
      const [reference, product] = await Promise.all([
        get("reference/google-electronics").catch(() => null),
        id ? get("products/" + id) : null,
      ]);
      if (id && !product)
        return reply({ error: "Product no longer available" }, 404);
      return reply({ reference, product });
    }
    const adminView = isAdmin && req.nextUrl.searchParams.has("admin");
    if (!adminView) return reply(await publicCatalog());
    const [products, banners, orders] = await Promise.all([
      list("products"),
      list("banners"),
      req.nextUrl.searchParams.has("orders") ? list("orders") : [],
    ]);
    return reply({ email, isAdmin: true, orders, products, banners });
  } catch (e) {
    return failure(e);
  }
}
let attempts: number[] = [];
async function authenticate(email: string, password: string) {
  const invalid = "Invalid email or password";
  check(!!admin && email === admin && password.length <= 256, invalid);
  attempts = attempts.filter((t) => Date.now() - t < 600000);
  check(attempts.length < 10, "Try again in 10 minutes");
  attempts.push(Date.now());
  check(
    process.env.ADMIN_PASSWORD && equal(password, process.env.ADMIN_PASSWORD),
    invalid,
  );
  attempts = [];
  const token = Buffer.from(
    JSON.stringify({ email, until: Date.now() + 86400000 }),
  ).toString("base64url");
  const res = reply({ email, isAdmin: email === admin });
  res.cookies.set("shop", token + "." + sign(token), {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 86400,
  });
  return res;
}
// Saves run one at a time, so two orders can't take the same stock. Keep slow
// work (form checks, images, listings) outside, because customers wait here.
// shortcut: this covers one server process. Running several needs a database.
let queue: Promise<unknown> = Promise.resolve();
function locked<T>(work: () => Promise<T>) {
  const run = queue.then(work);
  queue = run.catch(() => {});
  return run;
}
type Saved = Record<string, any>;
type SavedLine = { product: string; qty: number; taken?: number };
const takenBy = (lines: SavedLine[], product: string) =>
  lines.find((l) => l.product === product)?.taken || 0;
// The only place that moves stock. Each line records in `taken` how many units
// it really took, so giving stock back never adds more than that.
async function saveOrder(key: string, old: Saved | null, order: Saved) {
  const db = await storage();
  const before: SavedLine[] = old?.stocked ? old.items : [];
  const ids = [
    ...new Set([...before, ...order.items].map((l: SavedLine) => l.product)),
  ];
  const products = new Map<string, Saved | undefined>(
    await Promise.all(
      ids.map(async (id) => [id, await get("products/" + id)] as const),
    ),
  );
  const items: SavedLine[] = order.items.map((l: SavedLine) => {
    const prior = before.find((b) => b.product === l.product);
    const untaken = prior ? prior.qty - (prior.taken || 0) : 0;
    const tracked = order.stocked && products.get(l.product)?.stock != null;
    return { ...l, taken: tracked ? Math.max(0, l.qty - untaken) : 0 };
  });
  const changes: { key: string; from: Saved; to: Saved }[] = [];
  for (const [id, p] of products) {
    if (p?.stock == null) continue;
    const stock = p.stock + takenBy(before, id) - takenBy(items, id);
    check(stock >= 0, "Insufficient stock for " + p.title);
    if (stock !== p.stock)
      changes.push({ key: "products/" + id, from: p, to: { ...p, stock } });
  }
  const rev = randomUUID();
  try {
    const writes = await Promise.allSettled(
      changes.map((c) => db.put(c.key, c.to)),
    );
    const failed = writes.find((w) => w.status === "rejected");
    if (failed) throw failed.reason;
    await db.put(key, { ...order, items, rev });
  } catch (e) {
    // An error can also mean "saved, but the reply was lost", so look first.
    // If this read fails too, stock stays lowered: better than overselling.
    if ((await get(key))?.rev !== rev) {
      await Promise.allSettled(changes.map((c) => db.put(c.key, c.from)));
      throw e;
    }
  } finally {
    if (changes.length) invalidateCatalog("products");
  }
}
// At most 10 different orders per visitor in 10 minutes. Retries of the same
// order are free. shortcut: counted per server process, by the address the
// host's proxy adds last. Behind two proxies, limit at the outer one instead.
const recent = new Map<string, Map<string, number>>();
function limitOrders(req: NextRequest, order: string) {
  const now = Date.now();
  for (const [ip, orders] of recent) {
    for (const [id, time] of orders) if (now - time > 600000) orders.delete(id);
    if (!orders.size) recent.delete(ip);
  }
  const ip =
    req.headers.get("x-forwarded-for")?.split(",").at(-1)?.trim() || "";
  const orders = recent.get(ip) || new Map<string, number>();
  check(
    orders.has(order) || orders.size < 10,
    "Too many orders. Please try again in 10 minutes or contact us.",
    429,
  );
  orders.set(order, now);
  recent.set(ip, orders);
}
async function saveImage(file: File) {
  check(
    file.size <= 2300000 &&
      ["image/png", "image/jpeg", "image/webp"].includes(file.type),
    "Use JPG, PNG or WebP up to 2.3 MB",
  );
  const source = sharp(Buffer.from(await file.arrayBuffer()), {
    limitInputPixels: 24000000,
  }).rotate();
  let bytes: Buffer | undefined;
  for (const width of [1920, 1600, 1280, 960]) {
    bytes = await source
      .clone()
      .resize({
        width,
        height: width,
        fit: "inside",
        withoutEnlargement: true,
      })
      .webp({ quality: 85 })
      .toBuffer()
      .catch(() => {
        throw new Invalid("Invalid or oversized image");
      });
    if (bytes.length <= 2300000) break;
  }
  check(bytes && bytes.length <= 2300000, "Unable to compress image to 2.3 MB");
  const image = randomUUID();
  await (await storage()).put("images/" + image, bytes);
  return "/api/shop?image=" + image;
}
export async function POST(req: NextRequest) {
  try {
    // A missing length reads as 0 and is refused, so the limit can't be skipped.
    const length = Number(req.headers.get("content-length"));
    check(req.headers.get("x-shop") === "1" && length > 0 && length < 4500000);
    const form = await req.formData();
    const field = (key: string) => String(form.get(key) ?? "").trim();
    const action = field("action");
    if (action === "logout") {
      const res = reply({});
      res.cookies.delete("shop");
      return res;
    }
    if (action === "login")
      return await authenticate(
        field("email").toLowerCase(),
        String(form.get("password") ?? ""),
      );
    const guest = action === "checkout";
    const email = identity(req);
    const isAdmin = !guest && !!email && email === admin;
    const kind = field("kind"),
      id = field("id"),
      owner = field("email").toLowerCase();
    if (guest) {
      check(kind === "orders" && !id, "Checkout can only create a new order");
    } else {
      if (!isAdmin) return reply({ error: "Admin login required" }, 403);
      check(
        ["products", "orders", "banners"].includes(kind) &&
          ["save", "delete"].includes(action),
      );
    }
    check(
      !id ||
        uuid.test(id) ||
        (kind === "products" && Object.hasOwn(legacy, id)) ||
        (kind === "banners" && /^campaign[123]$/.test(id)),
    );
    const order = guest ? field("order") : "";
    check(!order || uuid.test(order));
    const uid = id || order || randomUUID();
    const orderKey = (address: string) => "orders/" + hash(address) + "/" + uid;
    const key = kind === "orders" ? orderKey(owner) : kind + "/" + uid;
    const db = await storage();
    if (action === "delete") {
      await locked(async () => {
        const row = await get(key);
        check(row, "Record no longer exists");
        // Cancel first to give the stock back, so a failed delete can be
        // repeated. Delivered goods are gone and give nothing back.
        if (kind === "orders" && row.stocked && row.status !== "Delivered")
          await saveOrder(key, row, {
            ...row,
            status: "Cancelled",
            stocked: false,
          });
        await db.put(key, { deleted: true });
      });
      invalidateCatalog(kind);
      return reply({});
    }
    const old = id ? await get(key) : null;
    check(!id || old, "Record no longer exists");
    if (kind === "orders") {
      const status = isAdmin ? field("status") : "Pending";
      const district = field("district"),
        city = field("city"),
        notes = field("notes");
      check(
        (!!old || (!!district && !!city)) &&
          district.length <= 80 &&
          city.length <= 100 &&
          notes.length <= 500,
        "Enter your district and city or municipality",
      );
      const address = field("address"),
        phone = field("phone");
      check(
        /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(owner) &&
          address &&
          address.length <= 500 &&
          owner.length <= 254 &&
          /^\+?[() 0-9-]{7,25}$/.test(phone) &&
          /^\d{7,15}$/.test(phone.replace(/\D/g, "")),
        "Check email, phone and delivery address",
      );
      check(
        [
          "Pending",
          "Processing",
          "Confirmed",
          "Shipped",
          "Delivered",
          "Cancelled",
        ].includes(status),
      );
      const payment = isAdmin
        ? field("payment") || old?.payment || "Unpaid"
        : "Unpaid";
      const customer = field("customer") || old?.customer || "";
      check(
        customer.length >= 2 &&
          customer.length <= 120 &&
          /\p{L}/u.test(customer),
        "Enter the recipient’s full name",
      );
      const chosenDate =
        isAdmin && field("date")
          ? Date.parse(field("date") + "T00:00:00+05:45")
          : undefined;
      check(
        (chosenDate === undefined || Number.isFinite(chosenDate)) &&
          ["Paid", "Unpaid", "Refunded", "Unknown"].includes(payment),
      );
      const ids = form.getAll("product").map(String),
        counts = form.getAll("qty").map(Number),
        prices = form.getAll("unitPrice");
      check(
        (!guest || prices.length === ids.length) &&
          ids.length > 0 &&
          ids.length <= 30 &&
          ids.length === counts.length &&
          new Set(ids).size === ids.length,
        "Select distinct products, up to 30 per order",
      );
      ids.forEach((product, i) => {
        check(
          Number.isInteger(counts[i]) && counts[i] > 0 && counts[i] <= 99,
          "Quantity must be 1–99",
        );
        check(uuid.test(product) || Object.hasOwn(legacy, product));
      });
      if (guest) limitOrders(req, uid);
      const items = await Promise.all(
        ids.map(async (product, i) => {
          const qty = counts[i];
          // Guests have no `old` here, so they always pay today's price.
          // Admins keep the agreed one.
          const prior = (old?.items || [old]).find(
            (line?: { product: string }) => line?.product === product,
          );
          const p = await get("products/" + product);
          if (!prior || qty > prior.qty)
            check(
              p && (!p.visibility || p.visibility === "Active"),
              "Select an active product",
            );
          if (prices.length)
            check(
              Number(prices[i]) === (prior?.price ?? p.price),
              "Price changed. Refresh and review your order.",
            );
          return {
            product,
            qty,
            title: prior?.title ?? p.title,
            price: prior?.price ?? p.price,
          };
        }),
      );
      const total = items.reduce((n, l) => n + l.qty * l.price, 0);
      // A repeated checkout (lost reply, double press, edited details) replaces
      // the order already saved under this ID. The email is part of the key, so
      // look under every email this checkout tried.
      const tried = order ? form.getAll("tried").slice(0, 5) : [];
      const keys = [
        ...new Set([
          key,
          ...tried.map((e) => orderKey(String(e).trim().toLowerCase())),
        ]),
      ];
      await locked(async () => {
        const found = (
          await Promise.all(keys.map(async (k) => ({ k, row: await get(k) })))
        ).filter((f) => f.row);
        check(!id || found.length, "Record no longer exists");
        check(
          !guest ||
            found.every(
              ({ row }) => row.status === "Pending" && row.payment === "Unpaid",
            ),
          "We already received this order and are processing it. Contact us to change it.",
          409,
        );
        const current = found[0]?.row ?? null;
        const created = current?.created ?? Date.now();
        await saveOrder(key, current, {
          id: uid,
          created,
          ...items[0],
          // Every order holds stock until cancelled, except those confirmed
          // before stock was tracked: nobody knows if it was already adjusted.
          stocked:
            status !== "Cancelled" &&
            (!current ||
              !!current.stocked ||
              ["Pending", "Cancelled"].includes(current.status)),
          source: current?.source || (guest ? "Guest checkout" : "Admin"),
          items,
          total,
          customer,
          district,
          city,
          notes,
          orderDate: chosenDate ?? created,
          payment,
          email: owner,
          status,
          address,
          phone,
        });
        for (const { k } of found)
          if (k !== key) await db.put(k, { deleted: true });
      });
    } else {
      const title = field("title"),
        description = field("description"),
        price = Number(field("price"));
      check(
        title && title.length <= 120 && description.length <= 1000,
        "Check title and description",
      );
      if (kind === "products")
        check(
          Number.isSafeInteger(price) && price > 0 && price <= 1e9,
          "Enter a positive whole price",
        );
      const category = field("category"),
        brand = field("brand");
      check(
        category.length <= 80 && brand.length <= 80,
        "Use up to 80 characters per category and brand",
      );
      const sku = field("sku") || old?.sku || "",
        visibility = field("visibility") || old?.visibility || "Active";
      const newStock = field("stock") === "" ? null : Number(field("stock"));
      if (kind === "products") {
        check(
          ["Active", "Draft", "Archived"].includes(visibility) &&
            sku.length <= 80,
          "Invalid product status or SKU",
        );
        check(
          newStock === null ||
            (Number.isSafeInteger(newStock) &&
              newStock >= 0 &&
              newStock <= 1000000000),
          "Enter a valid stock quantity",
        );
        if (sku)
          check(
            !(await list("products")).some(
              (p) => p.id !== uid && p.sku?.toLowerCase() === sku.toLowerCase(),
            ),
            "SKU already in use",
          );
      }
      const file = form.get("image");
      const img =
        file instanceof File && file.size ? await saveImage(file) : old?.img;
      check(img, "Choose an image");
      await locked(async () => {
        const current = id ? await get(key) : null;
        check(!id || current, "Record no longer exists");
        // An unchanged stock field must not undo orders placed while editing.
        const compare = !!current && form.has("stockWas");
        const stockEdited =
          form.has("stock") &&
          !(compare && field("stock") === field("stockWas"));
        const stock = current?.stock ?? null;
        check(
          !stockEdited || !compare || field("stockWas") === String(stock ?? ""),
          "Stock changed to " +
            (stock ?? "untracked") +
            " while you were editing. Reload the page and try again.",
        );
        await db.put(key, {
          id: uid,
          created: current?.created ?? Date.now(),
          title,
          description,
          ...(kind === "products"
            ? { sku, visibility, stock: stockEdited ? newStock : stock }
            : {}),
          brand,
          category,
          price,
          img,
          mobile: old?.img === img ? old?.mobile : undefined,
          detail: old?.detail,
        });
      });
    }
    invalidateCatalog(kind);
    return reply({ id: uid });
  } catch (e) {
    return failure(e);
  }
}
