import { CircleUserRound, Heart, ShoppingCart } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa6";
import { support } from "./Footer";
import { useCatalog } from "./LiveCatalog";
export default function StoreActions({ mobile = false }: { mobile?: boolean }) {
  const { cartCount } = useCatalog();
  const icon =
    "relative grid size-11 shrink-0 place-items-center rounded-full text-[#0a1f42] hover:bg-blue-50 hover:text-blue-700 focus-visible:outline-blue-600";
  return (
    <nav
      aria-label="Shopping"
      className="flex shrink-0 items-center gap-0 min-[900px]:gap-1"
    >
      <a
        href={support}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="WhatsApp"
        className={
          "flex h-11 items-center justify-center gap-2 text-sm font-semibold text-[#087b54] " +
          (mobile ? "w-11" : "mr-3")
        }
      >
        <FaWhatsapp size={22} />
        {!mobile && "WhatsApp"}
      </a>
      <a
        className={icon}
        href="/checkout"
        aria-label="Guest checkout"
        title="Guest checkout"
      >
        <CircleUserRound size={23} />
      </a>
      <button
        type="button"
        className={icon}
        aria-label="Wishlist"
        title="Wishlist"
        data-route="23:2705"
      >
        <Heart size={22} />
      </button>
      <button
        type="button"
        className={icon}
        aria-label="Shopping cart"
        title="Shopping cart"
        data-route="23:2846"
      >
        <ShoppingCart size={22} />
        {!!cartCount && (
          <span className="absolute top-0 right-0 grid min-w-4 place-items-center rounded-full bg-blue-700 px-1 text-[10px] leading-4 font-bold text-white">
            {cartCount > 99 ? "99+" : cartCount}
          </span>
        )}
      </button>
    </nav>
  );
}
