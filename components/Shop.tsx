"use client";
import { useEffect, useState, type FormEvent } from "react";

import {
  DeliveryFields,
  OrderItems,
  readCart,
  clearOrdered,
  type Choice,
} from "./OrderFields";
import Skeleton from "./Skeleton";
import Dashboard from "./Dashboard";
import { ArrowLeft } from "lucide-react";
export type Line = {
  product: string;
  qty: number;
  price: number;
  title: string;
};
export type Row = {
  sku?: string;
  stock?: number | null;
  visibility?: string;
  customer?: string;
  city?: string;
  district?: string;
  notes?: string;
  payment?: string;
  orderDate?: number;
  items?: Line[];
  total?: number;
  id: string;
  title: string;
  img: string;
  description: string;
  brand?: string;
  category?: string;
  price: number;
  email: string;
  status: string;
  phone: string;
  address: string;
  product: string;
  qty: number;
  created: number;
};
export type Kind = "products" | "orders" | "banners";
export type Data = Record<Kind, Row[]> & { email: string; isAdmin: boolean };
const money = (n: number) => "Rs. " + n.toLocaleString("en-US");
export async function request(form?: FormData, admin = false) {
  const response = await fetch(
    "/api/shop" + (form ? "" : admin ? "?orders&admin" : "?orders"),
    form
      ? { method: "POST", headers: { "x-shop": "1" }, body: form }
      : { cache: "no-store" },
  );
  const data = await response.json();
  if (!response.ok) throw Error(data.error);
  return data;
}
const button =
  "rounded-lg bg-[#1453d8] px-5 py-3 text-sm font-semibold text-white disabled:opacity-50";
const card = "rounded-2xl border border-slate-200 bg-white p-5 shadow-sm";
export default function Shop({ admin = false }: { admin?: boolean }) {
  const [data, set] = useState<Data>(),
    [signup, toggle] = useState(false),
    [busy, lock] = useState(false),
    [error, warn] = useState(""),
    [notice, notify] = useState("");
  const [initial, start] = useState<Choice[]>([]);
  const [basket, fromBasket] = useState(false);
  const kind = "orders";

  useEffect(() => {
    if (
      admin &&
      new URLSearchParams(location.search).get("product") === "saved"
    ) {
      notify("Product saved");
      history.replaceState(null, "", location.pathname + "#products");
    }
    const params = new URLSearchParams(location.search),
      id = params.get("product");
    if (params.has("cart")) {
      fromBasket(true);
      start(readCart());
    } else if (id)
      start([
        { id, qty: Math.min(99, Math.max(1, Number(params.get("qty")) || 1)) },
      ]);
    request(undefined, admin)
      .then(set)
      .catch((e) => warn(e.message));
  }, []);

  const allowed = data?.email && (!admin || data.isAdmin);
  async function run(action: string, form = new FormData()) {
    lock(true);
    warn("");
    notify("");
    form.set("action", action);
    form.set("kind", kind);
    try {
      const result = await request(form);
      if (action === "logout") {
        location.reload();
        return;
      }
      if (admin && action === "login" && !result.isAdmin) {
        warn("This account has no admin access.");
        return;
      }
      if (action === "save") {
        if (basket) clearOrdered(form);
        start([]);
        fromBasket(false);
        history.replaceState(null, "", location.pathname);
        notify(
          "Order #" +
            result.id.slice(0, 8).toUpperCase() +
            " received. We’ll call to confirm delivery.",
        );
      }
      set(await request(undefined, admin));
    } catch (e) {
      warn(e instanceof Error ? e.message : "Please retry");
    } finally {
      lock(false);
    }
  }
  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);

    if (allowed && !form.has("product")) {
      warn("Select at least one product.");
      return;
    }
    run(allowed ? "save" : signup ? "signup" : "login", form);
  }
  const options = data?.products || [];

  const message = (
    <div role="status">
      {error && <p className="my-3 text-red-700">{error}</p>}
      {notice && <p className="my-3 text-emerald-700">{notice}</p>}
    </div>
  );
  const editor = notice ? (
    <aside className={card + " space-y-4"}>
      <h2 className="font-bold text-xl">Order placed</h2>
      <a className="block text-blue-700" href="/">
        Continue shopping
      </a>
      <button className={button} onClick={() => notify("")}>
        New order
      </button>
    </aside>
  ) : (
    <form onSubmit={submit} className={card + " shop-form min-w-0 space-y-6"}>
      <h2 className="text-xl font-bold">Checkout</h2>
      <OrderItems products={options} initial={initial} />
      <DeliveryFields
        email={data?.email}
        previous={data?.isAdmin ? [] : data?.orders}
      />
      <p className="text-sm text-slate-500">
        We’ll call to confirm availability, delivery cost and payment.
      </p>
      {error && (
        <p role="alert" className="text-red-700">
          {error}
        </p>
      )}
      <button disabled={busy} className={button + " w-full"}>
        {busy ? "Placing order…" : "Place order"}
      </button>
    </form>
  );
  if (admin && allowed && data)
    return (
      <Dashboard
        data={data}
        refresh={() => request(undefined, true).then(set)}
        logout={() => run("logout")}
      />
    );
  return (
    <main className="min-h-screen bg-slate-50 text-slate-900">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 p-5">
          <a
            href="/"
            className="flex items-center gap-2 font-bold text-blue-700"
          >
            <ArrowLeft size={18} />
            <img
              src="/c15be5a51b8a9753.png"
              className="size-10 object-contain"
              alt=""
            />
            2 Brothers Importers
          </a>
          {data?.email && (
            <button
              disabled={busy}
              onClick={() => run("logout")}
              className="text-sm font-semibold"
            >
              Sign out
            </button>
          )}
        </div>
      </header>
      <div className="mx-auto max-w-6xl px-5 py-10">
        {!data ? (
          <div>
            {error || <Skeleton />}
            {error && (
              <button className={button} onClick={() => location.reload()}>
                Retry
              </button>
            )}
          </div>
        ) : !allowed ? (
          <form
            onSubmit={submit}
            className={
              card + " shop-form mx-auto mt-10 max-w-md space-y-5 sm:p-8"
            }
          >
            <p className="text-xs font-bold uppercase tracking-widest text-blue-700">
              {admin ? "Store administration" : "Customer account"}
            </p>
            <h1 className="text-3xl font-bold">
              {signup
                ? "Create account"
                : admin
                  ? "Admin login"
                  : "Welcome back"}
            </h1>
            <label>
              Email
              <input
                name="email"
                type="email"
                autoComplete="username"
                required
              />
            </label>
            <label>
              Password
              <input
                name="password"
                type="password"
                minLength={10}
                placeholder="At least 10 characters"
                autoComplete={signup ? "new-password" : "current-password"}
                required
              />
            </label>
            {message}
            <button disabled={busy} className={button + " w-full"}>
              {busy ? "Please wait…" : signup ? "Sign up" : "Log in"}
            </button>
            {!admin && (
              <button
                type="button"
                className="w-full text-sm text-blue-700"
                onClick={() => {
                  toggle(!signup);
                  warn("");
                }}
              >
                {signup
                  ? "Already registered? Log in"
                  : "New customer? Sign up"}
              </button>
            )}
          </form>
        ) : (
          <>
            <h1 className="text-3xl font-bold">
              {admin ? "Store dashboard" : "My orders"}
            </h1>
            <p className="mt-2 mb-6 break-all text-slate-500">{data.email}</p>
            {message}
            <div className="grid items-start gap-6 lg:grid-cols-[1.15fr_1fr]">
              {editor}
              <section className="grid min-w-0 gap-3">
                <h2 className="text-lg font-bold">Order history</h2>
                {!data[kind].length && <p className={card}>No {kind} yet.</p>}
                {data[kind].map((row) => (
                  <article
                    key={row.id}
                    className={
                      card + " flex flex-wrap items-center gap-4 break-words"
                    }
                  >
                    {row.img && (
                      <img
                        className="size-20 rounded-lg object-contain"
                        src={row.img}
                        alt={row.title}
                      />
                    )}
                    <div className="min-w-0 flex-1 basis-44 space-y-1 text-sm">
                      <strong className="text-base">
                        Order #{row.id.slice(0, 8).toUpperCase()}
                      </strong>
                      {row.status && (
                        <>
                          <p className="font-semibold text-blue-700">
                            {row.status} ·{" "}
                            {new Date(row.created).toLocaleDateString()}
                          </p>
                          <p>
                            {row.email} · {row.phone}
                          </p>
                          <p>{row.customer}</p>
                          <p>
                            {[row.address, row.city, row.district]
                              .filter(Boolean)
                              .join(", ")}
                          </p>
                          {row.notes && <p>{row.notes}</p>}
                        </>
                      )}
                      {(row.items || [row]).map((line) => (
                        <p key={line.product}>
                          {line.title} · {line.qty} × {money(line.price)}
                        </p>
                      ))}
                      <b>Total {money(row.total ?? row.qty * row.price)}</b>
                    </div>
                  </article>
                ))}
              </section>
            </div>
          </>
        )}
      </div>
    </main>
  );
}
