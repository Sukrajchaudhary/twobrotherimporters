import { LiveCard, useCatalog } from "./LiveCatalog";
import { V3HeaderMobile } from "./V3HeaderMobile";
import { V3HeaderDesktop } from "./V3HeaderDesktop";
import { V3FooterDesktop } from "./V3FooterDesktop";
import { V3FooterMobile } from "./V3FooterMobile";

import { useState } from "react";
const tags: Record<string, string> = {
  NovaXPro5G: "smartphones mobiles phones",
  PulseGoSpeaker: "speakers audio",
  AirBudsProAnc: "earbuds audio",
  StudioAncHeadphones: "headphones audio",
  ActiveProWatch: "smartwatches",
  UltraBook: "laptops computers",
  TabPlus: "tablets",
  ProDriveCordlessDrill: "power tools",
  SteelElectricKettle: "home appliances",
  UrbanTravelBackpack: "lifestyle bags",
};
export default function Results({
  mobile,
  query,
  filters,
}: {
  filters: URLSearchParams;
  mobile: boolean;
  query: string;
}) {
  const { products } = useCatalog();
  const [sort, setSort] = useState("");
  const [max, setMax] = useState(filters.get("max") || "");
  const filtersList = (filters.get("options") || "").split("|").filter(Boolean);
  const brands = filtersList.filter((v) =>
    /^(Nova|Active|TBI|Studio|Pulse|UltraBook|Urban)$/i.test(v),
  );
  const ranges = filtersList.filter((v) => v.includes("Rs"));
  function matches(key: string) {
    const { title, price } = products[key];
    return (
      price >= Number(filters.get("min")) &&
      (!brands.length ||
        brands.some(
          (b) =>
            b === "TBI" ||
            (title + " " + (products[key].brand || ""))
              .toLowerCase()
              .includes(b.toLowerCase()),
        )) &&
      (!ranges.length ||
        ranges.some((r) => {
          const [a, b] = r.replaceAll(",", "").match(/\d+/g)!.map(Number);
          return r.startsWith("Under")
            ? price < a
            : r.startsWith("Above")
              ? price > a
              : price >= a && price <= b;
        }))
    );
  }
  const field = filters.get("field");
  const list = Object.keys(products).filter(
    (k) =>
      matches(k) &&
      (field === "brand" || field === "category"
        ? products[k][field]?.toLowerCase() === query.toLowerCase()
        : query
            .toLowerCase()
            .split(/\s+/)
            .every((q) =>
              (
                products[k].title +
                " " +
                [
                  tags[k],
                  products[k].description,
                  products[k].brand,
                  products[k].category,
                ].join(" ") +
                " tbi"
              )
                .toLowerCase()
                .includes(q),
            )) &&
      (!max || products[k].price <= +max),
  );
  if (sort)
    list.sort(
      (a, b) =>
        (products[a].price - products[b].price) * (sort === "low" ? 1 : -1),
    );
  return (
    <>
      {mobile ? <V3HeaderMobile /> : <V3HeaderDesktop />}
      <section className={mobile ? "p-4" : "p-9"}>
        <a href="#home" className="text-sm text-slate-500">
          Home › Search results
        </a>
        <h1 className="my-6 text-2xl font-bold">
          {query || "All products"} ({list.length})
        </h1>
        <div className="mb-6 flex gap-3 text-sm">
          <input
            className="w-36 rounded-lg border border-gray-200 p-3"
            type="number"
            placeholder="Max price (Rs)"
            value={max}
            onChange={(e) => setMax(e.target.value)}
          />
          <select
            className="rounded-lg border border-gray-200 p-3"
            onChange={(e) => setSort(e.target.value)}
          >
            <option value="">Latest</option>
            <option value="low">Price: low to high</option>
            <option value="high">Price: high to low</option>
          </select>
        </div>
        <div className="flex min-h-72 flex-wrap gap-3">
          {list.map((k) => {
            return <LiveCard key={k} id={k} size={mobile ? 2 : 6} />;
          })}
          {!list.length && (
            <div className="flex w-full flex-col items-center justify-center gap-4 rounded-xl bg-slate-50 p-6 text-center">
              <p className="font-semibold">No products match your selection.</p>
              {query && (
                <a
                  className="rounded-lg bg-[#087b54] px-4 py-3 text-sm font-semibold text-white"
                  href={
                    "https://wa.me/9779741660157?text=" +
                    encodeURIComponent(
                      `Hello 2 Brothers Importers! Could you confirm availability for ${query}?`,
                    )
                  }
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Ask about availability on WhatsApp
                </a>
              )}
              <a
                className="text-sm font-semibold text-blue-700"
                href="#search/"
              >
                See all products
              </a>
            </div>
          )}
        </div>
      </section>
      {mobile ? <V3FooterMobile /> : <V3FooterDesktop />}
    </>
  );
}
