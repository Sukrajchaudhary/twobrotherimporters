import { useCatalog, productLink } from "./LiveCatalog";
export function Deals({ mobile = false }: { mobile?: boolean }) {
  const { products } = useCatalog();
  const rows = Object.entries(products).slice(0, 6);
  if (!rows.length) return null;
  return (
    <section className="w-full rounded-2xl bg-[#0a1f42] p-4 text-white">
      <h2 className="mb-4 text-xl font-bold">Featured products</h2>
      <div className="flex gap-3 overflow-x-auto">
        {rows.map(([id, p]) => (
          <a
            key={id}
            href={productLink(id, p)}
            className={
              "shrink-0 rounded-xl bg-white p-2 text-sm text-slate-900 " +
              (mobile ? "w-[157px]" : "w-[212px]")
            }
          >
            <img
              src={p.img}
              alt=""
              loading="lazy"
              className="mb-2 aspect-[4/3] w-full rounded-lg object-contain"
            />
            <p className="truncate font-semibold">{p.title}</p>
            <p className="mt-1 font-bold text-blue-700">
              Rs. {p.price.toLocaleString("en-US")}
            </p>
          </a>
        ))}
      </div>
    </section>
  );
}
export function Spotlights({ mobile = false }: { mobile?: boolean }) {
  const { products } = useCatalog();
  const ids = ["UltraBook", "AirBudsProAnc"].filter((k) => products[k]);
  if (!ids.length) return null;
  return (
    <section className={"grid w-full gap-4 " + (mobile ? "" : "grid-cols-2")}>
      {ids.map((id) => {
        const p = products[id];
        return (
          <a
            href={productLink(id, p)}
            key={id}
            className="flex items-center justify-between gap-3 rounded-2xl bg-blue-50 p-5"
          >
            <div className="min-w-0 space-y-2">
              <p className="line-clamp-2 text-lg font-bold break-words">
                {p.title}
              </p>
              <p className="font-semibold text-blue-700">
                Rs. {p.price.toLocaleString("en-US")}
              </p>
              <p className="text-sm font-semibold">View product →</p>
            </div>
            <img
              className={
                "w-1/2 object-contain mix-blend-multiply " +
                (mobile ? "h-32" : "h-48")
              }
              src={p.img}
              alt=""
            />
          </a>
        );
      })}
    </section>
  );
}
