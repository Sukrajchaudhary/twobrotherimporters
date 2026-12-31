"use client";
import { useState, useEffect, type FormEvent } from "react";
import { Eye, EyeOff } from "lucide-react";
import Dashboard from "./Dashboard";
import Skeleton from "./Skeleton";
export type Line = {
  product: string;
  qty: number;
  price: number;
  title: string;
  taken?: number;
};
export type Row = {
  sku?: string;
  stock?: number | null;
  stocked?: boolean;
  visibility?: string;
  customer?: string;
  source?: string;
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
export async function request(form?: FormData) {
  const response = await fetch(
    "/api/shop" + (form ? "" : "?orders&admin"),
    form
      ? { method: "POST", headers: { "x-shop": "1" }, body: form }
      : { cache: "no-store" },
  );
  const data = await response.json();
  if (!response.ok) throw Error(data.error);
  return data;
}
export default function Shop() {
  const [data, set] = useState<Data>(),
    [busy, lock] = useState(false),
    [error, warn] = useState(""),
    [visible, reveal] = useState(false);
  function refresh() {
    return request().then(set);
  }
  useEffect(() => {
    refresh().catch((e) => warn(e.message));
  }, []);
  async function run(form: FormData) {
    lock(true);
    warn("");
    try {
      await request(form);
      if (form.get("action") === "logout") {
        location.replace("/admin/login");
        return;
      }
      await refresh();
    } catch (e) {
      warn(e instanceof Error ? e.message : "Please retry");
    } finally {
      lock(false);
    }
  }
  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    f.set("action", "login");
    run(f);
  }
  if (data?.isAdmin)
    return (
      <Dashboard
        data={data}
        refresh={refresh}
        logout={() => {
          const f = new FormData();
          f.set("action", "logout");
          run(f);
        }}
      />
    );
  if (!data && !error) return <Skeleton />;
  return (
    <main className="grid min-h-dvh place-items-center bg-slate-50 p-4">
      <form
        onSubmit={submit}
        className="shop-form w-full max-w-md space-y-5 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-9"
      >
        <a
          href="/"
          className="flex items-center gap-3 text-sm font-bold text-blue-800"
        >
          <img
            src="/c15be5a51b8a9753.png"
            className="size-12 object-contain"
            alt=""
          />
          2 Brothers Importers
        </a>
        <h1 className="text-3xl font-bold">Admin login</h1>
        <label>
          Email
          <input name="email" type="email" autoComplete="username" required />
        </label>
        <label>
          Password
          <span className="relative block">
            <input
              name="password"
              type={visible ? "text" : "password"}
              autoComplete="current-password"
              className="!pr-12"
              required
            />
            <button
              type="button"
              aria-label={visible ? "Hide password" : "Show password"}
              onClick={() => reveal(!visible)}
              className="absolute right-0 bottom-0 grid size-11 place-items-center text-slate-500 hover:text-blue-700"
            >
              {visible ? <EyeOff size={20} /> : <Eye size={20} />}
            </button>
          </span>
        </label>
        {error && (
          <p role="alert" className="text-red-700">
            {error}
          </p>
        )}
        <button
          disabled={busy}
          className="w-full rounded-lg bg-blue-700 py-3 font-semibold text-white disabled:opacity-60"
        >
          {busy ? "Please wait…" : "Log in"}
        </button>
      </form>
    </main>
  );
}
