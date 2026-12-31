import { Sheet, SheetContent, SheetTitle } from "./ui/sheet";
import { Button } from "./ui/button";
import { useCatalog, productLink } from "./LiveCatalog";

export type Items = Record<string, number>;
export function Basket({
  title,
  items,
  close,
  change,
  add,
}: {
  title: string;
  items: Items;
  close: () => void;
  change: (key: string, n: number) => void;
  add?: (key: string) => void;
}) {
  const { products } = useCatalog();
  const keys = Object.keys(items).filter((k) => Object.hasOwn(products, k));
  const total = keys.reduce((n, k) => n + items[k] * products[k].price, 0);
  const money = (n: number) => "Rs. " + n.toLocaleString("en-US");
  const message = [
    "Hello 2 Brothers Importers! I would like to order:",
    ...keys.map((k) => products[k].title + " × " + items[k]),
    "Total: " + money(total),
    "Please confirm availability, delivery and payment.",
  ].join("\n");
  return (
    <Sheet open onOpenChange={close}>
      <SheetContent>
        <SheetTitle className="text-2xl font-bold">
          {title} ({keys.reduce((a, k) => a + items[k], 0)})
        </SheetTitle>
        {!keys.length && (
          <p className="py-16 text-center text-slate-500">{title} is empty</p>
        )}
        {keys.map((k) => {
          const p = products[k];
          return (
            <article
              key={k}
              className="flex gap-4 border-b border-slate-200 py-6"
            >
              <a href={productLink(k, p)} onClick={close}>
                <img
                  className="size-24 rounded-xl object-contain"
                  src={p.img}
                  alt={p.title}
                />
              </a>
              <div className="min-w-0 flex-1 break-words">
                <strong>{p.title}</strong>
                <p className="my-2 font-bold text-[#1453d8]">
                  {money(p.price)}
                </p>
                <div className="flex items-center gap-2">
                  {add ? (
                    <Button onClick={() => add(k)}>Add to cart</Button>
                  ) : (
                    <>
                      <Button
                        variant="outline"
                        size="icon"
                        aria-label="Decrease"
                        onClick={() => change(k, items[k] - 1)}
                      >
                        −
                      </Button>
                      {items[k]}
                      <Button
                        variant="outline"
                        size="icon"
                        aria-label="Increase"
                        onClick={() => change(k, items[k] + 1)}
                      >
                        +
                      </Button>
                    </>
                  )}
                  <button
                    className="ml-auto text-xs text-slate-500"
                    onClick={() => change(k, 0)}
                  >
                    Remove
                  </button>
                </div>
              </div>
            </article>
          );
        })}
        {!add && total > 0 && (
          <>
            <div className="my-6 space-y-4 rounded-xl bg-[#f7f8fa] p-5 text-sm">
              <h3 className="text-lg font-bold">Cart summary</h3>
              <p>
                Subtotal <span className="float-right">{money(total)}</span>
              </p>
              <p>
                Delivery{" "}
                <span className="float-right">Confirmed separately</span>
              </p>
              <p className="font-bold">
                Item total <span className="float-right">{money(total)}</span>
              </p>
              <p className="leading-relaxed text-slate-500">
                Check out online or send your cart to our team on WhatsApp.
              </p>
            </div>
            <Button asChild className="mb-3 w-full bg-[#1453d8]">
              <a href="/checkout?cart=1">Checkout · {money(total)}</a>
            </Button>
            <Button asChild className="w-full bg-[#087b54]">
              <a
                href={
                  "https://wa.me/9779741660157?text=" +
                  encodeURIComponent(message)
                }
                target="_blank"
                rel="noopener noreferrer"
              >
                Order on WhatsApp →
              </a>
            </Button>
          </>
        )}
        <Button className="mt-3 w-full" variant="outline" onClick={close}>
          Continue shopping
        </Button>
      </SheetContent>
    </Sheet>
  );
}
