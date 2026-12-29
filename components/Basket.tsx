import { Sheet, SheetContent, SheetTitle } from "./ui/sheet";
import { Button } from "./ui/button";
import { products, destinations } from "./pages";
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
  const keys = Object.keys(items);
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
          {title} ({Object.values(items).reduce((a, b) => a + b, 0)})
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
              <a href={"#" + destinations[p.detail]} onClick={close}>
                <img
                  className="size-24 rounded-xl object-contain"
                  src={p.img}
                  alt={p.title}
                />
              </a>
              <div className="flex-1">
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
                Delivery <span className="float-right">Confirm in chat</span>
              </p>
              <p className="font-bold">
                Item total <span className="float-right">{money(total)}</span>
              </p>
              <p className="leading-relaxed text-slate-500">
                Your cart details will open in WhatsApp. Confirm availability,
                delivery and payment directly with our team.
              </p>
            </div>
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
