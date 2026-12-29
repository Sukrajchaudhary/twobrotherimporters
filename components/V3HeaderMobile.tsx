import { CategoryNav, MobileCategories } from "./CategoryNav";
import { cn } from "@/lib/utils";

export function V3HeaderMobile({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        "h-[155px] relative w-[390px]",
        className,
        "sticky top-0 z-30 bg-white",
      )}
      data-name="V3 / HeaderMobile"
    >
      <div
        className="absolute bg-white flex flex-col items-start left-0 overflow-clip top-0 w-[390px]"
        data-name="Header"
      >
        <div
          className="flex items-center justify-between overflow-clip px-[16px] py-[10px] relative shrink-0 w-[390px]"
          data-name="Mobile top"
        >
          <MobileCategories iconOnly />
          <div
            tabIndex={0}
            role="link"
            onKeyDown={(e) => {
              if (e.key === "Enter" && e.currentTarget === e.target)
                e.currentTarget.click();
            }}
            className="flex gap-[8px] items-center overflow-clip relative shrink-0 w-[145px]"
            data-route="21:1197"
            data-name="Brand"
          >
            <div
              className="relative shrink-0 size-[43px]"
              data-name="Original TBI logo"
            >
              <img
                alt=""
                className="absolute inset-0 max-w-none object-contain pointer-events-none size-full"
                src="/c15be5a51b8a9753.png"
              />
            </div>
            <div
              className="flex flex-col gap-px items-start leading-[1.32] overflow-clip relative shrink-0 w-[96px] whitespace-nowrap"
              data-name="Wordmark"
            >
              <p className="font-extrabold relative shrink-0 text-[#0a1f42] text-[12px]">
                2 BROTHERS
              </p>
              <p className="font-bold relative shrink-0 text-[#1453d8] text-[10px]">
                IMPORTERS
              </p>
            </div>
          </div>
          <a
            className="block cursor-pointer relative shrink-0 size-[44px]"
            href="https://wa.me/9779741660157?text=Hello%202%20Brothers%20Importers!%20I%20would%20like%20help%20with%20a%20product%20or%20order."
            target="_blank"
            data-name="Chat · 44px touch target"
          >
            <p className="absolute font-bold leading-[1.32] left-[7.5px] text-[#087b54] text-[12px] text-left top-[14px] whitespace-nowrap">
              Chat
            </p>
          </a>
          <a
            tabIndex={0}
            role="link"
            onKeyDown={(e) => {
              if (e.key === "Enter" && e.currentTarget === e.target)
                e.currentTarget.click();
            }}
            className="block cursor-pointer relative shrink-0 size-[44px]"
            data-route="23:3562"
            data-name="Wishlist · 44px touch target"
          >
            <p className="absolute font-normal leading-[1.32] left-[10px] text-[#101828] text-[23px] text-left top-[7px] whitespace-nowrap">
              ♡
            </p>
          </a>
          <a
            tabIndex={0}
            role="link"
            onKeyDown={(e) => {
              if (e.key === "Enter" && e.currentTarget === e.target)
                e.currentTarget.click();
            }}
            className="block cursor-pointer relative shrink-0 size-[44px]"
            data-route="23:3695"
            data-name="Cart · 44px touch target"
          >
            <img
              alt=""
              className="absolute block inset-0 max-w-none size-full"
              src="/8da58055ce0e6ab2.svg"
            />
          </a>
        </div>
        <div
          className="flex flex-col items-start overflow-clip pb-[10px] px-[16px] relative shrink-0 w-[390px]"
          data-name="Mobile search"
        >
          <form
            className="bg-white border border-[#e5e7eb] border-solid cursor-pointer flex gap-[12px] items-center overflow-clip p-[6px] relative rounded-[28px] shrink-0 w-[358px]"
            data-name="Search bar"
          >
            <button
              aria-label="Search"
              className="rounded-full bg-[#1453d8] text-white size-[30px]"
            >
              ⌕
            </button>
            <input
              name="query"
              aria-label="Search products"
              placeholder="Search for mobile, laptop, accessories & more"
              className="min-w-0 flex-1 text-[13px] text-slate-800 outline-none"
            />
          </form>
        </div>
        <div
          className="bg-[#e5e7eb] h-px relative shrink-0 w-[390px]"
          data-name="Divider"
        />
        <CategoryNav mobile />
        <div
          className="bg-[#e5e7eb] h-px relative shrink-0 w-[390px]"
          data-name="Divider"
        />
      </div>
    </div>
  );
}
