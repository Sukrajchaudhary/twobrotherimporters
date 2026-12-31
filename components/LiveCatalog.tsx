"use client";
import { createContext, useContext, useState, useEffect } from "react";
import { Heart, ShoppingCart, ChevronLeft, ChevronRight } from "lucide-react";
import { legacy } from "./catalog";
import { destinations } from "./destinations";
type Item = {
  title: string;
  price: number;
  img: string;
  detail: string;
  description?: string;
  brand?: string;
  category?: string;
};
type Banner = { id: string; title: string; img: string; mobile?: string };
type Catalog = {
  cartCount?: number;
  products: Record<string, Item>;
  banners: Banner[];
};
export const CatalogContext = createContext<Catalog>({
  products: {},
  banners: [],
});
export function useCatalog() {
  return useContext(CatalogContext);
}
export type StoreData = {
  products: (Omit<Item, "detail"> & { id: string })[];
  banners: Banner[];
};
function normalize(json: StoreData): Catalog {
  return {
    banners: json.banners,
    products: Object.fromEntries(
      json.products.map((p) => [p.id, { ...p, detail: legacy[p.id] || "" }]),
    ),
  };
}
export function useLiveStore(initial: StoreData | null) {
  const [data, set] = useState<Catalog>(() =>
    initial ? normalize(initial) : { products: {}, banners: [] },
  );
  const [loading, load] = useState(!initial);
  const [failed, fail] = useState(false);
  useEffect(() => {
    let active = true;
    async function refresh() {
      try {
        const res = await fetch("/api/shop", { cache: "no-store" });
        if (!res.ok) throw Error();
        const json = await res.json();
        if (active) {
          set(normalize(json));
          fail(false);
        }
      } catch {
        if (active) fail(true);
      }
      if (active) load(false);
    }
    if (!initial) refresh();
    window.addEventListener("focus", refresh);
    return () => {
      active = false;
      window.removeEventListener("focus", refresh);
    };
  }, [initial]);
  return { data, failed, loading };
}
export function orderLink(p: Item) {
  return (
    "https://wa.me/9779741660157?text=" +
    encodeURIComponent(
      "Hello 2 Brothers Importers! I would like to order " +
        p.title +
        " for Rs. " +
        p.price.toLocaleString("en-US") +
        ". Please confirm availability and delivery.",
    )
  );
}
export function LiveCard({
  id,
  size,
  className,
}: {
  id: string;
  size: number;
  className?: string;
}) {
  const p = useCatalog().products[id];
  if (!p) return null;
  const small = size === 2;
  return (
    <article
      data-product={id}
      className={
        (className ||
          (small
            ? "h-[363px] w-[173px]"
            : size === 4
              ? "h-[408px] w-[262px]"
              : "h-[408px] w-[218px]")) +
        " relative flex shrink-0 flex-col overflow-hidden rounded-xl border border-slate-200 bg-white"
      }
    >
      <a className="flex min-h-0 flex-1 flex-col" href={productLink(id, p)}>
        <img
          src={p.img}
          loading="lazy"
          className="min-h-0 w-full flex-1 bg-slate-50 object-contain"
          alt={p.title}
        />
        <div className="space-y-1 p-3">
          <p
            className={
              "line-clamp-2 font-semibold " + (small ? "text-sm" : "text-base")
            }
          >
            {p.title}
          </p>
          {p.description && (
            <p className="truncate text-xs text-slate-500">{p.description}</p>
          )}
          <p className="text-lg font-bold text-blue-700">
            Rs. {p.price.toLocaleString("en-US")}
          </p>
        </div>
      </a>
      <button
        data-name="Wishlist circle"
        aria-label="Save to wishlist"
        className="absolute top-2 right-2 rounded-full bg-white p-2 shadow"
      >
        <Heart size={16} />
      </button>
      <div className="grid gap-2 px-3 pb-3 text-center text-xs font-semibold">
        <a
          href={orderLink(p)}
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-lg bg-[#087b54] py-3 text-white"
        >
          Buy on WhatsApp
        </a>
        <button
          data-name="Button · Add to cart"
          className="flex items-center justify-center gap-2 rounded-lg border border-blue-700 py-2 text-blue-700"
        >
          <ShoppingCart size={15} />
          Add to cart
        </button>
      </div>
    </article>
  );
}
export function Campaigns({ mobile = false }: { mobile?: boolean }) {
  const { banners, products } = useCatalog();
  const [index, go] = useState(0);
  const n = banners.length;
  useEffect(() => {
    if (n < 2) return;
    const timer = setInterval(() => go((i) => (i + 1) % n), 6500);
    return () => clearInterval(timer);
  }, [n]);
  const b = banners[index % n];
  const extra = Object.keys(products).filter((k) => !legacy[k]);
  const target: Record<string, string> = {
    campaign1: "#search/phones",
    campaign2: "#search/audio",
    campaign3: "#import-export-services",
  };
  return (
    <>
      {b && (
        <section
          aria-label="Store promotions"
          className={
            "relative isolate overflow-hidden rounded-lg bg-[#08182e] text-white " +
            (mobile ? "h-[285px] w-[390px]" : "h-[440px] w-[1440px]")
          }
        >
          <img
            className="absolute inset-0 -z-20 size-full object-cover"
            fetchPriority="high"
            src={(mobile && b.mobile) || b.img}
            alt={b.title}
          />
          {target[b.id] && (
            <>
              <div className="absolute inset-0 -z-10 bg-linear-to-r from-[#061833] to-transparent" />
              <div
                className={
                  mobile ? "w-[270px] px-5 pt-12" : "w-[740px] px-20 pt-24"
                }
              >
                <h2
                  className={
                    mobile
                      ? "line-clamp-4 text-2xl font-bold"
                      : "line-clamp-3 text-5xl font-bold leading-tight"
                  }
                >
                  {b.title}
                </h2>
                <a
                  href={target[b.id]}
                  className="mt-6 inline-block rounded-lg bg-amber-400 px-5 py-3 text-sm font-bold text-slate-950"
                >
                  {b.id === "campaign3" ? "Explore services" : "Shop now"}
                </a>
              </div>
            </>
          )}
          {n > 1 && (
            <div className="absolute right-5 bottom-4 flex items-center gap-3 rounded-full bg-black/50 p-1 text-xs">
              <button
                aria-label="Previous banner"
                className="p-2"
                onClick={() => go((index + n - 1) % n)}
              >
                <ChevronLeft size={18} />
              </button>
              {(index % n) + 1} / {n}
              <button
                aria-label="Next banner"
                className="p-2"
                onClick={() => go((index + 1) % n)}
              >
                <ChevronRight size={18} />
              </button>
            </div>
          )}
        </section>
      )}
      {!!extra.length && (
        <section className="w-full p-4">
          <h2 className="mb-3 text-xl font-bold">New arrivals</h2>
          <div className="flex gap-3 overflow-x-auto">
            {extra.map((id) => (
              <LiveCard key={id} id={id} size={mobile ? 2 : 6} />
            ))}
          </div>
        </section>
      )}
    </>
  );
}

export function productLink(id: string, p: Item) {
  return p.detail && destinations[p.detail]
    ? "#" + destinations[p.detail]
    : "#product/" + id;
}
export function CatalogImage({
  productId,
  ...props
}: { productId: string } & React.ImgHTMLAttributes<HTMLImageElement>) {
  const { products } = useCatalog();
  const p = products[productId];
  return p ? <img loading="lazy" {...props} src={p.img} /> : null;
}
