import StoreActions from "./StoreActions";
import { CategoryNav } from "./CategoryNav";
import { cn } from "@/lib/utils";
import { StoreLocation } from "./StoreLocation";

export function V3HeaderDesktop({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        "h-[127px] relative w-[1440px]",
        className,
        "sticky top-0 z-30 bg-white",
      )}
      data-name="V3 / HeaderDesktop"
    >
      <div
        className="absolute bg-white flex flex-col items-start left-0 overflow-clip top-0 w-[1440px]"
        data-name="Header"
      >
        <div
          className="bg-white flex gap-[20px] items-center overflow-clip px-[36px] py-[10px] relative shrink-0 w-[1440px]"
          data-name="Header main"
        >
          <div
            tabIndex={0}
            role="link"
            onKeyDown={(e) => {
              if (e.key === "Enter" && e.currentTarget === e.target)
                e.currentTarget.click();
            }}
            className="flex gap-[8px] items-center overflow-clip relative shrink-0 w-[188px]"
            data-route="21:182"
            data-name="Brand"
          >
            <div
              className="relative shrink-0 size-[58px]"
              data-name="Original TBI logo"
            >
              <img
                alt=""
                className="absolute inset-0 max-w-none object-contain pointer-events-none size-full"
                src="/c15be5a51b8a9753.png"
              />
            </div>
            <div
              className="flex flex-col gap-px items-start leading-[1.32] overflow-clip relative shrink-0 w-[120px] whitespace-nowrap"
              data-name="Wordmark"
            >
              <p className="font-extrabold relative shrink-0 text-[#0a1f42] text-[15px]">
                2 BROTHERS
              </p>
              <p className="font-bold relative shrink-0 text-[#1453d8] text-[12px]">
                IMPORTERS
              </p>
            </div>
          </div>
          <StoreLocation header />
          <form
            className="bg-white border border-[#e5e7eb] border-solid cursor-pointer flex gap-[12px] items-center overflow-clip p-[6px] relative rounded-[28px] min-w-0 flex-1"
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
          <StoreActions />
        </div>
        <div
          className="bg-[#e5e7eb] h-px relative shrink-0 w-[1440px]"
          data-name="Divider"
        />
        <CategoryNav />
        <div
          className="bg-[#e5e7eb] h-px relative shrink-0 w-[1440px]"
          data-name="Divider"
        />
      </div>
    </div>
  );
}
