import { MessageCircle, ShoppingCart, MapPin } from "lucide-react";
import { useCatalog, orderLink } from "./LiveCatalog";
import { address, mapsUrl } from "./StoreLocation";

type ProductProps = {
  productId: string;
  brand: string;
  variant: string;
  orderUrl: string;
};

export function ProductDetail({
  productId,
  brand,
  variant,
  orderUrl,
}: ProductProps) {
  const { products } = useCatalog();
  if (!products[productId]) return <p>This product is unavailable.</p>;
  orderUrl = orderLink(products[productId]);
  const { title, img, price } = products[productId];
  return (
    <section
      data-product={productId}
      className="product-layout cursor-auto break-words"
      aria-label={title}
    >
      <img
        className="aspect-square w-full rounded-lg object-contain"
        src={img}
        alt={title}
      />
      <div className="flex flex-col items-start gap-4">
        <span className="text-xs font-bold tracking-wider text-[#1453d8]">
          {brand}
        </span>
        <h1 className="text-[28px] leading-tight font-bold min-[900px]:text-4xl">
          {title}
        </h1>
        <p className="text-base text-slate-600">
          {products[productId].description || variant}
        </p>
        <p className="text-3xl font-extrabold text-[#1453d8]">
          Rs. {price.toLocaleString("en-US")}
        </p>
        <a
          href={orderUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="text-sm font-medium text-[#087b54] hover:underline"
        >
          ● Confirm stock on WhatsApp
        </a>
        <div className="w-full border-t border-slate-200 pt-5 text-sm">
          <p className="mb-2 font-semibold">2 Brothers Importers</p>
          <a
            className="flex items-start gap-2 leading-5 text-slate-600 hover:underline"
            href={mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            <MapPin size={17} className="shrink-0 text-[#1453d8]" />
            {address}
          </a>
        </div>
      </div>
      <aside
        data-name="Purchase options"
        className="flex flex-col gap-4 rounded-xl border border-slate-200 bg-slate-50 p-5"
      >
        <h2 className="text-lg font-bold">Order with 2 Brothers Importers</h2>
        <p className="text-sm leading-6 text-slate-600">
          Confirm availability, delivery and payment directly with our team. No
          account required.
        </p>
        <a
          href={orderUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex min-h-12 items-center justify-center gap-2 rounded-lg bg-[#087b54] text-sm font-semibold text-white"
        >
          <MessageCircle size={18} /> Buy now on WhatsApp
        </a>
        <a
          href={"/checkout?product=" + productId}
          className="rounded-lg bg-blue-700 py-3 text-center text-sm font-semibold text-white"
        >
          Guest checkout
        </a>
        <button
          type="button"
          data-name="Button · Add to cart"
          className="flex min-h-12 items-center justify-center gap-2 rounded-lg border border-[#1453d8] bg-white text-sm font-semibold text-[#1453d8]"
        >
          <ShoppingCart size={18} /> Add to cart
        </button>
      </aside>
    </section>
  );
}
