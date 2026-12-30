"use client";
import { useEffect, useState, type FormEvent } from "react";
import { ArrowLeft, Check, ExternalLink, Package } from "lucide-react";
import ImageUpload from "@/components/ImageUpload";
import Skeleton from "@/components/Skeleton";
type Fields = {
  title: string;
  brand: string;
  category: string;
  description: string;
};
type Model = Fields & { source: string };
type Reference = {
  models: Model[];
  categories: { id: string; name: string; path: string }[];
};
type Editor = {
  reference?: Reference;
  product?: Fields & { id: string; img: string; price: number };
};
const blank = { title: "", brand: "", category: "", description: "" };
const panel =
  "space-y-5 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6";
export default function Page() {
  const [data, set] = useState<Editor>(),
    [fields, update] = useState(blank),
    [error, warn] = useState(""),
    [saving, save] = useState(false),
    [processing, work] = useState(false),
    [source, link] = useState("");
  useEffect(() => {
    const controller = new AbortController();
    const id = new URLSearchParams(location.search).get("id") || "";
    fetch("/api/shop?editor=" + encodeURIComponent(id), {
      cache: "no-store",
      signal: controller.signal,
    })
      .then(async (response) => {
        if (response.status === 403) {
          location.replace("/admin/login");
          return;
        }
        const data = await response.json();
        if (!response.ok) throw Error(data.error);
        if (data.product) update({ ...blank, ...data.product });
        set(data);
      })
      .catch((e) => {
        if (!controller.signal.aborted) warn(e.message);
      });
    return () => controller.abort();
  }, []);
  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (processing || saving) return;
    const body = new FormData(e.currentTarget);
    body.set("action", "save");
    body.set("kind", "products");
    if (data?.product) body.set("id", data.product.id);
    save(true);
    warn("");
    try {
      const response = await fetch("/api/shop", {
        method: "POST",
        headers: { "x-shop": "1" },
        body,
      });
      if (!response.ok) throw Error((await response.json()).error);
      location.assign("/admin/login?product=saved");
    } catch (e) {
      warn(e instanceof Error ? e.message : "Save failed. Please retry.");
      save(false);
    }
  }
  if (!data)
    return error ? (
      <div role="alert" className="p-8">
        {error}{" "}
        <a className="text-blue-700" href="/admin/login">
          Return to dashboard
        </a>
      </div>
    ) : (
      <Skeleton />
    );
  const { product, reference } = data;
  function bind(name: keyof Fields) {
    return {
      name,
      value: fields[name] || "",
      onChange: (
        e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
      ) => update({ ...fields, [name]: e.target.value }),
    };
  }
  return (
    <main className="min-h-screen bg-[#f4f6fb] pb-12 text-slate-900">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-2 p-5">
          <a
            href="/admin/login"
            className="flex items-center gap-2 text-sm font-semibold text-blue-700"
          >
            <ArrowLeft size={17} />
            Products
          </a>
          <a href="/" className="flex items-center gap-2 text-sm font-bold">
            <img
              src="/c15be5a51b8a9753.png"
              className="size-10 object-contain"
              alt=""
            />
            2 Brothers Importers
          </a>
        </div>
      </header>
      <form
        className="shop-form mx-auto max-w-6xl space-y-6 px-4 py-7 sm:px-6"
        onSubmit={submit}
      >
        <div className="flex items-center gap-3">
          <span className="rounded-xl bg-blue-100 p-3 text-blue-700">
            <Package />
          </span>
          <div>
            <h1 className="text-2xl font-bold">
              {product ? "Edit product" : "Add product"}
            </h1>
            <p className="mt-1 text-sm text-slate-500">
              Changes appear in the storefront when you publish.
            </p>
          </div>
        </div>
        <div className="grid items-start gap-5 lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)]">
          <section className={panel}>
            <h2 className="text-lg font-bold">Product details</h2>
            {!product && reference && (
              <div className="space-y-2 rounded-xl bg-blue-50 p-4">
                <label>
                  Google model template{" "}
                  <span className="font-normal text-slate-500">(optional)</span>
                  <select
                    defaultValue=""
                    onChange={(e) => {
                      const model = reference.models.find(
                        (m) => m.title === e.target.value,
                      );
                      if (model) {
                        update(model);
                        link(model.source);
                      } else {
                        update(blank);
                        link("");
                      }
                    }}
                  >
                    <option value="">Start from scratch</option>
                    {reference.models.map((m) => (
                      <option key={m.title}>{m.title}</option>
                    ))}
                  </select>
                </label>
                <p className="text-xs leading-5 text-slate-600">
                  Selecting a template replaces the name, brand, category and
                  description. Check the model and specifications before
                  publishing.
                </p>
                {source && (
                  <a
                    className="inline-flex items-center gap-1 text-xs font-semibold text-blue-700"
                    href={source}
                    target="_blank"
                    rel="noreferrer"
                  >
                    Google specifications <ExternalLink size={13} />
                  </a>
                )}
              </div>
            )}
            <label>
              Product name
              <input
                {...bind("title")}
                required
                maxLength={120}
                placeholder="Enter product name"
              />
            </label>
            <div className="grid gap-4 sm:grid-cols-2">
              <label>
                Brand
                <input
                  {...bind("brand")}
                  maxLength={80}
                  placeholder="Manufacturer"
                />
              </label>
              <label>
                Category
                <input
                  {...bind("category")}
                  maxLength={80}
                  list="electronics"
                  placeholder="Search or enter a category"
                />
              </label>
            </div>
            <datalist id="electronics">
              {reference?.categories.map((c) => (
                <option key={c.id} value={c.name}>
                  {c.path}
                </option>
              ))}
            </datalist>
            <p className="text-xs text-slate-500">
              {reference
                ? reference.categories.length +
                  " Google electronics categories available."
                : "Google suggestions unavailable. You can still enter a category."}
            </p>
            <label>
              Description
              <textarea
                {...bind("description")}
                maxLength={1000}
                rows={5}
                placeholder="Features, specifications and included accessories"
              />
            </label>
            <label>
              Price in NPR
              <input
                name="price"
                type="number"
                min={1}
                max={1000000000}
                step={1}
                required
                defaultValue={product?.price}
                placeholder="0"
              />
            </label>
          </section>
          <div className="min-w-0 space-y-5">
            <section className={panel}>
              <h2 className="text-lg font-bold">Product photo</h2>
              <ImageUpload current={product?.img} onBusy={work} />
            </section>
            <section className={panel}>
              {error && (
                <p role="alert" className="text-sm text-red-700">
                  {error}
                </p>
              )}
              <button
                disabled={processing || saving}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-blue-700 px-4 py-3 font-semibold text-white disabled:opacity-50"
              >
                <Check size={18} />
                {processing
                  ? "Preparing image…"
                  : saving
                    ? "Saving…"
                    : product
                      ? "Save changes"
                      : "Publish product"}
              </button>
              <a
                className="block text-center text-sm font-semibold text-slate-600"
                href="/admin/login"
              >
                Cancel
              </a>
            </section>
          </div>
        </div>
      </form>
    </main>
  );
}
