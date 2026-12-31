"use client";
import { Directory } from "../components/Collections";
import Skeleton from "../components/Skeleton";
import ProductPage from "../components/ProductPage";
import { legacy } from "../components/catalog";

import {
  CatalogContext,
  useLiveStore,
  type StoreData,
} from "../components/LiveCatalog";
import { useEffect, useState } from "react";
import { pages, destinations } from "../components/pages";
import { Basket, type Items } from "../components/Basket";
import Results from "../components/Results";
import { FaWhatsapp } from "react-icons/fa6";
import { support } from "../components/Footer";
function useItems(name: string) {
  const [items, set] = useState<Items>({});
  useEffect(() => {
    try {
      set(JSON.parse(localStorage.getItem(name) || "{}"));
    } catch {}
  }, [name]);
  function change(key: string, count: number) {
    const next = { ...items };
    if (count > 0) next[key] = count;
    else delete next[key];
    set(next);
    try {
      localStorage.setItem(name, JSON.stringify(next));
    } catch {}
  }
  return { items, change };
}
export default function Store({
  initial,
  initialMobile,
}: {
  initial: StoreData | null;
  initialMobile: boolean;
}) {
  const { data, failed, loading } = useLiveStore(initial);
  const { products } = data;
  const [route, setRoute] = useState("home"),
    [mobile, setMobile] = useState(initialMobile),
    [panel, show] = useState("");
  const cart = useItems("tbi-cart"),
    saved = useItems("tbi-saved");
  useEffect(() => {
    function resize() {
      const w = document.documentElement.clientWidth;
      setMobile(w < 900);
      document.documentElement.style.setProperty(
        "--scale",
        String(Math.min(w < 900 ? 1.35 : 1, w / (w < 900 ? 390 : 1440))),
      );
    }
    function navigate() {
      setRoute(location.hash.slice(1) || "home");
      show("");
      window.scrollTo(0, 0);
    }
    navigate();
    resize();
    window.addEventListener("resize", resize);
    window.addEventListener("hashchange", navigate);
    return () => {
      window.removeEventListener("resize", resize);
      window.removeEventListener("hashchange", navigate);
    };
  }, []);
  const detailId = route.startsWith("product/")
    ? route.slice(8)
    : Object.keys(legacy).find((k) => destinations[legacy[k]] === route);
  const view = Object.hasOwn(pages, route) ? pages[route] : pages.home;
  const Screen =
    (mobile ? view.mobile : view.desktop) || view.mobile || view.desktop!;
  function add(k: string) {
    cart.change(k, (cart.items[k] || 0) + 1);
    show("cart");
  }
  function search(q: string) {
    location.hash = "search/" + encodeURIComponent(q.trim());
  }
  function click(event: React.MouseEvent) {
    const el = event.target as HTMLElement;
    if (
      el.closest(
        "a[href],form,input,select,[data-slot='dropdown-menu-trigger'],[aria-haspopup='dialog']",
      )
    )
      return;
    const text = el.textContent?.trim() || "";
    const dest = el.closest<HTMLElement>("[data-route]")?.dataset.route || "";
    const key =
      el.closest<HTMLElement>("[data-product]")?.dataset.product ||
      Object.keys(products).find(
        (k) => destinations[products[k].detail] === route,
      );
    if (key && el.closest('[data-name="Button · Add to cart"]'))
      return add(key);
    if (
      key &&
      (text === "♡" ||
        el.closest('[data-name="Pill · ♡"],[data-name="Wishlist circle"]'))
    ) {
      saved.change(key, saved.items[key] ? 0 : 1);
      show("saved");
      return;
    }
    if (["23:2846", "23:3695", "23:3744", "23:2938"].includes(dest))
      return show("cart");
    if (["23:2705", "23:3562"].includes(dest)) return show("saved");
    if (el.closest('[data-name="Colour swatch"]')) {
      el.tabIndex = 0;
      el.focus();
      return;
    }
    if (/^(Submit quotation request|Send message|Write a review)/i.test(text)) {
      const fields = Array.from(
        document.querySelectorAll<HTMLInputElement>(
          '[data-name="Input"] input',
        ),
      )
        .filter((i) => i.value)
        .map((i) => i.placeholder + ": " + i.value);
      window.open(
        "https://wa.me/9779741660157?text=" +
          encodeURIComponent([text, ...fields].join("\n")),
        "_blank",
        "noopener",
      );
      return;
    }

    const row = el.closest<HTMLElement>(
      '[data-name="Category menu row"],[data-name="Category card"]',
    );
    const label = row?.querySelector<HTMLElement>("[data-name]")?.dataset.name;
    if (label) return search(label);
    if (
      el.closest('[data-name="Categories"],[data-name="POPULAR SEARCHES"]') &&
      !dest
    )
      return search(text.split("›")[0]);
    if (text.startsWith("Import / Export")) {
      location.hash = "import-export-services";
      return;
    }
    if (text.startsWith("Help & Support")) {
      location.hash = "help-fa-qs";
      return;
    }
    if (text.startsWith("Blogs")) {
      location.hash = "blogs";
      return;
    }
    if (
      text.startsWith("Contact support") ||
      text.startsWith("WhatsApp support")
    ) {
      window.open("https://wa.me/9779741660157", "_blank", "noopener");
      return;
    }
    if (text.startsWith("Filters")) {
      location.hash = "filter-panel";
      return;
    }
    if (text.startsWith("□") || text.startsWith("☑")) {
      el.textContent = (text.startsWith("□") ? "☑" : "□") + text.slice(1);
      el.dataset.checked = text.startsWith("□") ? "yes" : "no";
      return;
    }
    if (text === "Clear all") {
      document
        .querySelectorAll<HTMLElement>('[data-checked="yes"]')
        .forEach((e) => e.click());
      document
        .querySelectorAll<HTMLInputElement>('[data-name="Input"] input')
        .forEach((i) => (i.value = ""));
      return;
    }
    if (text.startsWith("Apply filters") || text.startsWith("Show 24")) {
      const options = Array.from(
        document.querySelectorAll<HTMLElement>('[data-checked="yes"]'),
      ).map((e) => e.innerText.slice(1).trim());
      const amount = (key: string) =>
        document.querySelector<HTMLInputElement>(
          '[data-name="Field · ' + key + ' price"] input',
        )?.value || "";
      const filters = new URLSearchParams({
        min: amount("Min"),
        max: amount("Max"),
        options: options.join("|"),
      });
      location.hash = "search/?" + filters;
      return;
    }
    if (el.closest('[data-name="Shop by brand carousel"]')) {
      location.hash =
        text === "All" ? "all-brands" : "brand-products-" + text.toLowerCase();
      return;
    }
    if (text.startsWith("ALL BRANDS")) {
      location.hash = "all-brands";
      return;
    }
    if (
      text.startsWith("VIEW ALL") &&
      el.closest('[data-name="Shop by Categories"]')
    ) {
      location.hash = "all-categories";
      return;
    }

    const category = el.closest<HTMLElement>('[data-name^="Category ·"]')
      ?.dataset.name;
    if (category) return search(category.slice(11));
    if (/^VIEW ALL/i.test(text)) return search("");
    if (destinations[dest]) {
      location.hash = destinations[dest];
      window.scrollTo(0, 0);
      return;
    }
    if (key && el.closest("[data-product]"))
      location.hash = destinations[products[key].detail] || "product/" + key;
    if (text === "×") location.hash = "home";
  }
  return (
    <CatalogContext.Provider
      value={{
        ...data,
        cartCount: Object.entries(cart.items).reduce(
          (n, [id, qty]) => (products[id] ? n + qty : n),
          0,
        ),
      }}
    >
      {failed && (
        <div role="alert" className="py-3 text-center text-amber-800">
          Catalog unavailable.{" "}
          <button className="underline" onClick={() => location.reload()}>
            Retry
          </button>
        </div>
      )}
      <div
        className="store"
        onClick={click}
        onSubmit={(e) => {
          e.preventDefault();
          search(
            String(
              new FormData(e.target as HTMLFormElement).get("query") || "",
            ),
          );
        }}
        onKeyDown={(e) => {
          if (
            e.key === "Enter" &&
            e.target instanceof HTMLInputElement &&
            !e.target.form &&
            e.target.placeholder.startsWith("Search")
          )
            search(e.target.value);
        }}
      >
        {loading ? (
          <Skeleton store />
        ) : route === "all-categories" || route === "all-brands" ? (
          <Directory brands={route === "all-brands"} mobile={mobile} />
        ) : detailId ? (
          <ProductPage id={detailId} mobile={mobile} />
        ) : route.startsWith("search/") ||
          route === "search-results" ||
          route.startsWith("brand-products-") ? (
          <Results
            mobile={mobile}
            key={route}
            filters={new URLSearchParams(route.split("?")[1])}
            query={
              route.startsWith("brand-products-")
                ? route.slice(15).replaceAll("-", " ")
                : route === "search-results"
                  ? ""
                  : decodeURIComponent(route.slice(7).split("?")[0])
            }
          />
        ) : (
          <Screen />
        )}
      </div>
      <a
        href={support}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        className="fixed bottom-[calc(1rem+env(safe-area-inset-bottom))] right-4 z-30 grid size-12 place-items-center rounded-full bg-[#25D366] text-white shadow-lg ring-2 ring-white transition-transform hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-4 sm:bottom-6 sm:right-6 sm:size-14"
      >
        <FaWhatsapp size={30} aria-hidden />
      </a>
      {panel && (
        <Basket
          title={panel === "cart" ? "Your cart" : "Your wishlist"}
          {...(panel === "cart" ? cart : saved)}
          close={() => show("")}
          add={panel === "saved" ? add : undefined}
        />
      )}
    </CatalogContext.Provider>
  );
}
