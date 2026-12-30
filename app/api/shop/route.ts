import { NextRequest, NextResponse } from "next/server";
import {
  randomUUID,
  createHash,
  createHmac,
  timingSafeEqual,
  scrypt,
} from "node:crypto";
import { promisify } from "node:util";
import sharp from "sharp";
import { storage } from "./b2";
import { legacy } from "../../../components/catalog";
const derive = promisify(scrypt);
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
class Invalid extends Error {}
function check(test: unknown, message = "Invalid input"): asserts test {
  if (!test) throw new Invalid(message);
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
async function get(key: string) {
  return (await (await storage()).read(key))?.json();
}
async function list(prefix: string) {
  const keys = await (await storage()).keys(prefix + "/");
  const rows = [];
  for (let i = 0; i < keys.length; i += 12)
    rows.push(...(await Promise.all(keys.slice(i, i + 12).map(get))));
  return rows.filter(Boolean).sort((a, b) => b.created - a.created);
}
// Only share public catalog reads. Order history is always fetched per account.
const catalogCache = new Map<
  string,
  { until: number; rows: ReturnType<typeof list> }
>();
function catalog(kind: string) {
  const cached = catalogCache.get(kind);
  if (cached && cached.until > Date.now()) return cached.rows;
  const rows = list(kind).catch((error) => {
    catalogCache.delete(kind);
    throw error;
  });
  catalogCache.set(kind, { until: Date.now() + 15000, rows });
  return rows;
}
function failure(e: unknown) {
  if (e instanceof Invalid) return reply({ error: e.message }, 400);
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
              "Cache-Control": "public,max-age=86400",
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
    const [products, banners, orders] = await Promise.all([
      catalog("products"),
      catalog("banners"),
      email && req.nextUrl.searchParams.has("orders")
        ? list(
            isAdmin && req.nextUrl.searchParams.has("admin")
              ? "orders"
              : "orders/" + hash(email),
          )
        : [],
    ]);
    return reply({
      email,
      isAdmin,
      products:
        isAdmin && req.nextUrl.searchParams.has("admin")
          ? products
          : products.filter((p) => !p.visibility || p.visibility === "Active"),
      banners,
      orders,
    });
  } catch (e) {
    return failure(e);
  }
}
const attempts = new Map<string, number[]>();
const registering = new Set<string>();
async function authenticate(email: string, password: string, signup: boolean) {
  check(
    /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email) && email.length <= 254,
    "Enter a valid email",
  );
  check(
    password.length >= 10 && password.length <= 256,
    "Use 10–256 characters",
  );
  const recent = (attempts.get(email) || []).filter(
    (t) => Date.now() - t < 600000,
  );
  check(recent.length < 10, "Try again in 10 minutes");
  attempts.set(email, [...recent, Date.now()]);
  const invalid = "Invalid email or password";
  if (email === admin) {
    check(
      !signup &&
        process.env.ADMIN_PASSWORD &&
        equal(password, process.env.ADMIN_PASSWORD),
      invalid,
    );
  } else {
    const key = "users/" + hash(email);
    check(!registering.has(email), "Registration in progress");
    if (signup) registering.add(email);
    try {
      const user = await get(key);
      const salt = user?.salt || randomUUID();
      const digest = ((await derive(password, salt, 64)) as Buffer).toString(
        "hex",
      );
      if (signup) {
        check(!user, "Email already registered");
        await (await storage()).put(key, { salt, digest });
      } else check(user && equal(user.digest, digest), invalid);
    } finally {
      if (signup) registering.delete(email);
    }
  }
  attempts.delete(email);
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
export async function POST(req: NextRequest) {
  try {
    check(
      req.headers.get("x-shop") === "1" &&
        Number(req.headers.get("content-length")) < 4500000,
    );
    const form = await req.formData();
    const field = (key: string) => String(form.get(key) ?? "").trim();
    const action = field("action");
    if (action === "logout") {
      const res = reply({});
      res.cookies.delete("shop");
      return res;
    }
    if (action === "login" || action === "signup")
      return await authenticate(
        field("email").toLowerCase(),
        String(form.get("password") ?? ""),
        action === "signup",
      );
    const email = identity(req),
      isAdmin = !!email && email === admin;
    const kind = field("kind"),
      id = field("id"),
      owner =
        kind === "orders" && isAdmin ? field("email").toLowerCase() : email;
    check(
      ["products", "orders", "banners"].includes(kind) &&
        ["save", "delete"].includes(action),
    );
    if (!isAdmin && !(email && kind === "orders" && !id && action === "save"))
      return reply({ error: "Sign in required" }, 403);
    check(
      !id ||
        uuid.test(id) ||
        (kind === "products" && Object.hasOwn(legacy, id)) ||
        (kind === "banners" && /^campaign[123]$/.test(id)),
    );
    const uid = id || randomUUID();
    const key = kind + "/" + (kind === "orders" ? hash(owner) + "/" : "") + uid;
    const db = await storage(),
      old = id ? await get(key) : null;
    check(!id || old, "Record no longer exists");
    if (action === "delete") {
      check(old);
      await db.put(key, { deleted: true });
      catalogCache.delete(kind);
      return reply({});
    }
    const base = { id: uid, created: old?.created || Date.now() };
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
      const orderDate =
        isAdmin && field("date")
          ? Date.parse(field("date") + "T00:00:00+05:45")
          : base.created;
      check(
        Number.isFinite(orderDate) &&
          customer.length <= 120 &&
          ["Paid", "Unpaid", "Refunded", "Unknown"].includes(payment),
      );
      const ids = form.getAll("product").map(String),
        counts = form.getAll("qty").map(Number),
        prices = form.getAll("unitPrice");
      check(
        ids.length > 0 &&
          ids.length <= 30 &&
          ids.length === counts.length &&
          new Set(ids).size === ids.length,
        "Select distinct products, up to 30 per order",
      );
      const items = await Promise.all(
        ids.map(async (product, i) => {
          const qty = counts[i];
          check(
            Number.isInteger(qty) && qty > 0 && qty <= 99,
            "Quantity must be 1–99",
          );
          check(uuid.test(product) || Object.hasOwn(legacy, product));
          const prior = (old?.items || [old]).find(
            (line?: { product: string }) => line?.product === product,
          );
          const p = await get("products/" + product);
          if (!prior || qty > prior.qty) {
            check(
              p && (!p.visibility || p.visibility === "Active"),
              "Select an active product",
            );
            check(
              p.stock == null || qty <= p.stock,
              "Insufficient stock for " + p.title,
            );
          }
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
      await db.put(key, {
        ...base,
        ...items[0],
        items,
        total,
        customer,
        district,
        city,
        notes,
        orderDate,
        payment,
        email: owner,
        status,
        address,
        phone,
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
      const stock = form.has("stock")
        ? field("stock") === ""
          ? null
          : Number(field("stock"))
        : (old?.stock ?? null);
      if (kind === "products") {
        check(
          ["Active", "Draft", "Archived"].includes(visibility) &&
            sku.length <= 80,
          "Invalid product status or SKU",
        );
        check(
          stock === null ||
            (Number.isSafeInteger(stock) && stock >= 0 && stock <= 1000000000),
          "Enter a valid stock quantity",
        );
        if (sku)
          check(
            !(await catalog("products")).some(
              (p) => p.id !== uid && p.sku?.toLowerCase() === sku.toLowerCase(),
            ),
            "SKU already in use",
          );
      }
      const file = form.get("image");
      let img = old?.img;
      if (file instanceof File && file.size) {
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
        check(
          bytes && bytes.length <= 2300000,
          "Unable to compress image to 2.3 MB",
        );
        const image = randomUUID();
        await db.put("images/" + image, bytes);
        img = "/api/shop?image=" + image;
      }
      check(img, "Choose an image");
      await db.put(key, {
        ...base,
        title,
        description,
        ...(kind === "products" ? { sku, visibility, stock } : {}),
        brand,
        category,
        price,
        img,
        mobile: old?.img === img ? old?.mobile : undefined,
        detail: old?.detail,
      });
    }
    catalogCache.delete(kind);
    return reply({ id: uid });
  } catch (e) {
    return failure(e);
  }
}
