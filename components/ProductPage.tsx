import { useCatalog, LiveCard } from "./LiveCatalog";
import { ProductDetail } from "./ProductDetail";
import { V3HeaderMobile } from "./V3HeaderMobile";
import { V3HeaderDesktop } from "./V3HeaderDesktop";
import { V3FooterMobile } from "./V3FooterMobile";
import { V3FooterDesktop } from "./V3FooterDesktop";

export default function ProductPage({
  id,
  mobile,
}: {
  id: string;
  mobile: boolean;
}) {
  const { products } = useCatalog();
  const product = Object.hasOwn(products, id) ? products[id] : undefined;
  const related = Object.keys(products)
    .filter((k) => k !== id)
    .sort(
      (a, b) =>
        Number(products[b].category === product?.category) -
        Number(products[a].category === product?.category),
    )
    .slice(0, 6);
  return (
    <>
      {mobile ? <V3HeaderMobile /> : <V3HeaderDesktop />}
      <main className="mx-auto max-w-[1440px] space-y-6 p-4 min-[900px]:p-9">
        <nav className="flex gap-2 text-sm text-slate-500">
          <a href="#home">Home</a> / <a href="#search/">Products</a>
        </nav>
        {product ? (
          <ProductDetail
            productId={id}
            brand={product.brand || "2 Brothers Importers"}
            variant={product.category || ""}
            orderUrl=""
          />
        ) : (
          <p className="py-12">
            This product is unavailable.{" "}
            <a href="#search/" className="text-blue-700">
              Browse products
            </a>
          </p>
        )}
        {!!related.length && (
          <section>
            <h2 className="mb-4 text-xl font-bold">More products</h2>
            <div className="grid grid-cols-2 gap-3 min-[640px]:grid-cols-3 min-[900px]:grid-cols-6">
              {related.map((k) => (
                <LiveCard
                  key={k}
                  id={k}
                  size={mobile ? 2 : 6}
                  className="h-[365px] min-w-0"
                />
              ))}
            </div>
          </section>
        )}
      </main>
      {mobile ? <V3FooterMobile /> : <V3FooterDesktop />}
    </>
  );
}
