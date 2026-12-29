import * as Small from "./cards2";
import * as Large from "./cards6";
import { V3HeaderMobile } from "./V3HeaderMobile";
import { V3HeaderDesktop } from "./V3HeaderDesktop";
import { V3FooterDesktop } from "./V3FooterDesktop";
import { V3FooterMobile } from "./V3FooterMobile";
import { products } from "./pages";
import { useState } from "react";
const cards: Record<string, React.ComponentType[]> = {
  StudioAncHeadphones: [
    Small.V3Card2StudioAncHeadphones,
    Large.V3Card6StudioAncHeadphones,
  ],
  UltraBook: [Small.V3Card2UltraBook, Large.V3Card6UltraBook],
  ActiveProWatch: [Small.V3Card2ActiveProWatch, Large.V3Card6ActiveProWatch],
  PulseGoSpeaker: [Small.V3Card2PulseGoSpeaker, Large.V3Card6PulseGoSpeaker],
  AirBudsProAnc: [Small.V3Card2AirBudsProAnc, Large.V3Card6AirBudsProAnc],
  NovaXPro5G: [Small.V3Card2NovaXPro5G, Large.V3Card6NovaXPro5G],
  TabPlus: [Small.V3Card2TabPlus, Large.V3Card6TabPlus],
  UrbanTravelBackpack: [
    Small.V3Card2UrbanTravelBackpack,
    Large.V3Card6UrbanTravelBackpack,
  ],
  SteelElectricKettle: [
    Small.V3Card2SteelElectricKettle,
    Large.V3Card6SteelElectricKettle,
  ],
  ProDriveCordlessDrill: [
    Small.V3Card2ProDriveCordlessDrill,
    Large.V3Card6ProDriveCordlessDrill,
  ],
};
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
          (b) => b === "TBI" || title.toLowerCase().includes(b.toLowerCase()),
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
  const list = Object.keys(cards).filter(
    (k) =>
      matches(k) &&
      query
        .toLowerCase()
        .split(/\s+/)
        .every((q) =>
          (products[k].title + " " + tags[k] + " tbi")
            .toLowerCase()
            .includes(q),
        ) &&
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
            const Card = cards[k][mobile ? 0 : 1];
            return <Card key={k} />;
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
