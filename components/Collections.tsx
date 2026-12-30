import { useCatalog } from "./LiveCatalog";
import { V3HeaderMobile } from "./V3HeaderMobile";
import { V3HeaderDesktop } from "./V3HeaderDesktop";
import { V3FooterMobile } from "./V3FooterMobile";
import { V3FooterDesktop } from "./V3FooterDesktop";

export function Collections({
  brands = false,
  mobile = false,
  full = false,
}: {
  brands?: boolean;
  mobile?: boolean;
  full?: boolean;
}) {
  const { products } = useCatalog();
  const field = brands ? "brand" : "category";
  const groups = new Map<
    string,
    { name: string; image: string; count: number }
  >();
  for (const p of Object.values(products)) {
    const name = p[field]?.trim();
    if (!name) continue;
    const key = name.toLowerCase();
    const group = groups.get(key);
    if (group) group.count++;
    else groups.set(key, { name, image: p.img, count: 1 });
  }
  const title = brands ? "Brands" : "Categories";
  const rows = Array.from(groups.values()).sort((a, b) =>
    a.name.localeCompare(b.name),
  );
  if (!rows.length && !full) return null;
  return (
    <section className="w-full min-w-0">
      <div className="mb-4 flex items-center justify-between">
        <h2 className={"font-bold " + (mobile ? "text-xl" : "text-2xl")}>
          {full ? "All " : "Shop by "}
          {title}
        </h2>
        {!full && (
          <a
            className="text-xs font-bold text-blue-700"
            href={brands ? "#all-brands" : "#all-categories"}
          >
            VIEW ALL ›
          </a>
        )}
      </div>
      <div
        className={
          full
            ? "grid gap-4 " + (mobile ? "grid-cols-2" : "grid-cols-5")
            : "flex gap-3 overflow-x-auto pb-2"
        }
      >
        {rows.map(({ name, image, count }) => (
          <a
            key={name}
            href={"#search/" + encodeURIComponent(name) + "?field=" + field}
            className={
              "flex shrink-0 flex-col items-center gap-2 text-center " +
              (full
                ? "rounded-xl border border-slate-200 p-4"
                : mobile
                  ? "w-[90px]"
                  : "w-[126px]")
            }
          >
            <img
              src={image}
              alt=""
              loading="lazy"
              className={
                "rounded-xl bg-slate-50 object-contain " +
                (full ? "size-32" : mobile ? "size-16" : "size-20")
              }
            />
            <span className="w-full truncate text-sm font-semibold">
              {name}
            </span>
            {full && (
              <span className="text-xs text-slate-500">
                {count} {count === 1 ? "product" : "products"}
              </span>
            )}
          </a>
        ))}
        {!rows.length && <p>No {title.toLowerCase()} yet.</p>}
      </div>
    </section>
  );
}
export function Directory({
  mobile,
  brands,
}: {
  mobile: boolean;
  brands: boolean;
}) {
  return (
    <>
      {mobile ? <V3HeaderMobile /> : <V3HeaderDesktop />}
      <main className={mobile ? "p-4" : "p-9"}>
        <a className="mb-5 block text-sm text-slate-500" href="#home">
          ← Home
        </a>
        <Collections full mobile={mobile} brands={brands} />
      </main>
      {mobile ? <V3FooterMobile /> : <V3FooterDesktop />}
    </>
  );
}
