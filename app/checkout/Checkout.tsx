"use client";
import { useState, useEffect, useRef, type FormEvent } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CircleCheck,
  Phone,
  ShoppingBag,
} from "lucide-react";
import {
  DeliveryFields,
  OrderItems,
  readCart,
  clearOrdered,
  type Choice,
} from "@/components/OrderFields";
import type { Row } from "@/components/Shop";
import Skeleton from "@/components/Skeleton";
import { money } from "@/components/AdminData";

type Catalog = { products: Row[]; initial: Choice[]; cart: boolean };
type Review = {
  form: FormData;
  items: {
    id: string;
    title: string;
    price: number;
    img: string;
    qty: number;
  }[];
};
// One ID per checkout, kept until an order succeeds, so trying again after a
// lost reply updates the saved order. Not crypto.randomUUID: that needs HTTPS.
type Attempt = { order: string; emails: string[] };
const attemptKey = "tbi-checkout";
function newAttempt(): Attempt {
  const order = "10000000-1000-4000-8000-100000000000".replace(/[018]/g, (c) =>
    (
      Number(c) ^
      (crypto.getRandomValues(new Uint8Array(1))[0] & (15 >> (Number(c) / 4)))
    ).toString(16),
  );
  return { order, emails: [] };
}
function readAttempt(): Attempt | null {
  try {
    return JSON.parse(sessionStorage.getItem(attemptKey) || "null");
  } catch {
    return null;
  }
}
function saveAttempt(attempt: Attempt | null) {
  try {
    if (attempt) sessionStorage.setItem(attemptKey, JSON.stringify(attempt));
    else sessionStorage.removeItem(attemptKey);
  } catch {}
}
const panel =
  "min-w-0 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6";
const primary =
  "flex w-full items-center justify-center gap-2 rounded-xl bg-[#1453d8] px-4 py-3 font-semibold text-white disabled:opacity-60";
export default function Checkout({ products }: { products: Row[] | null }) {
  const [data, set] = useState<Catalog>(),
    [error, warn] = useState(""),
    [review, show] = useState<Review>(),
    [busy, lock] = useState(false),
    [receipt, confirm] = useState("");
  const attempt = useRef<Attempt>(null);
  useEffect(() => {
    if (!products) {
      warn("Could not load the catalog. Please try again.");
      return;
    }
    const query = new URLSearchParams(location.search),
      id = query.get("product"),
      qty = Number(query.get("qty"));
    set({
      products,
      cart: !id,
      initial: id
        ? [{ id, qty: Number.isInteger(qty) && qty > 0 ? qty : 1 }]
        : readCart(),
    });
  }, [products]);
  function prepare(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!data || busy || review) return;
    const form = new FormData(e.currentTarget);
    const items = form.getAll("product").map((id, i) => {
      const product = data.products.find((p) => p.id === id);
      return product
        ? { ...product, qty: Number(form.getAll("qty")[i]) }
        : null;
    });
    if (!items.length || items.some((p) => !p))
      return warn("Choose available products before reviewing your order.");
    if (items.length > 30)
      return warn("Choose up to 30 different products per order.");
    for (const key of [
      "customer",
      "email",
      "phone",
      "city",
      "district",
      "address",
      "notes",
    ])
      form.set(key, String(form.get(key) || "").trim());
    if (
      !/\p{L}/u.test(String(form.get("customer"))) ||
      String(form.get("customer")).length < 2 ||
      ["city", "district", "address"].some((k) => !form.get(k))
    )
      return warn("Enter your full name and complete delivery address.");
    form.set("action", "checkout");
    form.set("kind", "orders");
    warn("");
    show({ form, items: items.filter((p) => p !== null) });
    window.scrollTo(0, 0);
  }
  async function place() {
    if (!review || busy) return;
    warn("");
    lock(true);
    const current = (attempt.current ??= readAttempt() || newAttempt());
    const email = String(review.form.get("email"));
    current.emails = [
      email,
      ...current.emails.filter((e) => e !== email),
    ].slice(0, 5);
    saveAttempt(current);
    review.form.set("order", current.order);
    review.form.delete("tried");
    for (const e of current.emails) review.form.append("tried", e);
    try {
      const response = await fetch("/api/shop", {
        method: "POST",
        headers: { "x-shop": "1" },
        body: review.form,
      }).catch(() => null);
      const result = await response?.json().catch(() => null);
      if (!response || !result)
        throw Error(
          "We couldn’t confirm your order. Press “Place order” again. You won’t be charged, and it won’t be ordered twice.",
        );
      // Done with this ID: the order is saved, or the shop is processing it.
      if (response.ok || response.status === 409) saveAttempt(null);
      if (!response.ok)
        throw Error(result.error || "Please review your order.");
      if (data?.cart) clearOrdered(review.form);
      confirm(result.id.slice(0, 8).toUpperCase());
      history.replaceState(null, "", "/checkout");
      window.scrollTo(0, 0);
    } catch (e) {
      warn(
        e instanceof Error
          ? e.message
          : "Unable to confirm your order. Please try again.",
      );
    } finally {
      lock(false);
    }
  }
  const field = (name: string) => String(review?.form.get(name) || "");
  const alert = error && (
    <p role="alert" className="rounded-lg bg-red-50 p-3 text-sm text-red-800">
      {error}
    </p>
  );
  return (
    <main className="min-h-dvh bg-[#f5f7fb] text-[#101e36]">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-4 sm:px-7">
          <a href="/" className="flex items-center gap-2">
            <img
              className="size-11 object-contain"
              src="/c15be5a51b8a9753.png"
              alt=""
            />
            <span className="text-sm font-extrabold">
              2 BROTHERS
              <span className="block text-xs font-bold text-blue-700">
                IMPORTERS
              </span>
            </span>
          </a>
          <a
            href="/"
            className="flex items-center gap-2 text-sm font-semibold text-blue-700"
          >
            <ArrowLeft size={16} />
            Back to store
          </a>
        </div>
      </header>
      <div className="mx-auto max-w-6xl px-4 py-7 sm:px-7 sm:py-10">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
          <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
            {receipt
              ? "Order received"
              : review
                ? "Review your order"
                : "Guest checkout"}
          </h1>
          <ol className="flex items-center gap-3 text-xs font-semibold sm:text-sm">
            {["Details", "Review", "Confirmation"].map((label, i) => {
              const step = receipt ? 2 : review ? 1 : 0;
              return (
                <li
                  key={label}
                  aria-current={step === i ? "step" : undefined}
                  className={
                    "flex items-center gap-1.5 " +
                    (step < i ? "text-slate-500" : "text-blue-700")
                  }
                >
                  <span
                    className={
                      "grid size-6 place-items-center rounded-full " +
                      (step < i ? "bg-slate-200" : "bg-blue-700 text-white")
                    }
                  >
                    {step > i ? <Check size={14} /> : i + 1}
                  </span>
                  {label}
                </li>
              );
            })}
          </ol>
        </div>
        {!products ? (
          <div className={panel}>
            {alert}
            <button
              onClick={() => location.reload()}
              className="mt-4 font-semibold text-blue-700"
            >
              Retry
            </button>
          </div>
        ) : (
          <>
            <form onSubmit={prepare} hidden={!!review}>
              <div className="grid items-start gap-5 lg:grid-cols-[1.15fr_1fr]">
                <div className={panel + " shop-form"}>
                  <DeliveryFields />
                </div>
                <section className={panel + " space-y-5"}>
                  {data ? (
                    <OrderItems
                      products={data.products}
                      initial={data.initial}
                    />
                  ) : (
                    <Skeleton />
                  )}
                  <p className="text-sm leading-6 text-slate-600">
                    Delivery charges and payment will be confirmed by phone. No
                    payment is taken online.
                  </p>
                  {alert}
                  <button disabled={!data} className={primary}>
                    Review order <ArrowRight size={17} />
                  </button>
                </section>
              </div>
            </form>
            {review && (
              <div className="grid items-start gap-5 lg:grid-cols-2">
                <section className={panel + " space-y-4 break-words"}>
                  {receipt && (
                    <div role="status" className="space-y-3">
                      <CircleCheck size={36} className="text-emerald-600" />
                      <h2 className="text-xl font-bold">
                        Thank you, {field("customer")}!
                      </h2>
                      <p>
                        Save your order number <strong>#{receipt}</strong> for
                        reference.
                      </p>
                    </div>
                  )}
                  <h2 className="font-bold">Delivery details</h2>
                  <div className="space-y-1 text-sm leading-6 text-slate-600">
                    <strong>{field("customer")}</strong>
                    <p>
                      {field("phone")} · {field("email")}
                    </p>
                    <p>
                      {["address", "city", "district"].map(field).join(", ")}
                    </p>
                    {field("notes") && <p>Delivery notes: {field("notes")}</p>}
                  </div>
                  <p className="flex gap-2 rounded-xl bg-blue-50 p-4 text-sm leading-6 text-blue-900">
                    <Phone className="mt-1 shrink-0" size={16} />
                    We’ll call to confirm availability, delivery charges and
                    payment. No payment has been taken.
                  </p>
                  {!receipt && (
                    <button
                      disabled={busy}
                      className="text-sm font-semibold text-blue-700"
                      onClick={() => {
                        show(undefined);
                        warn("");
                        window.scrollTo(0, 0);
                      }}
                    >
                      Edit details or items
                    </button>
                  )}
                </section>
                <section className={panel + " space-y-4"}>
                  <h2 className="flex items-center gap-2 font-bold">
                    <ShoppingBag size={19} />
                    Order summary
                  </h2>
                  {review.items.map((p) => (
                    <div
                      key={p.id}
                      className="flex items-center gap-3 border-b border-slate-100 pb-4 text-sm"
                    >
                      <img
                        src={p.img}
                        alt=""
                        className="size-12 rounded-lg object-contain"
                      />
                      <div className="min-w-0 flex-1 break-words">
                        <b>{p.title}</b>
                        <p className="mt-1 text-slate-500">
                          {p.qty} × {money(p.price)}
                        </p>
                      </div>
                      <b>{money(p.price * p.qty)}</b>
                    </div>
                  ))}
                  <div className="order-amount">
                    Item total
                    <strong>
                      {money(
                        review.items.reduce(
                          (sum, p) => sum + p.price * p.qty,
                          0,
                        ),
                      )}
                    </strong>
                  </div>
                  {alert}
                  {receipt ? (
                    <a className={primary} href="/">
                      Continue shopping
                    </a>
                  ) : (
                    <button disabled={busy} onClick={place} className={primary}>
                      {busy ? "Placing order…" : "Place order"}
                    </button>
                  )}
                </section>
              </div>
            )}
          </>
        )}
      </div>
    </main>
  );
}
