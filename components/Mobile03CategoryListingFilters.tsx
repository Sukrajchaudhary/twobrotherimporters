import { CatalogImage } from "./LiveCatalog";
import { V3HeaderMobile } from "./V3HeaderMobile";
import { V3Card2NovaXPro5G } from "./cards2";
import { V3Card2AirBudsProAnc } from "./cards2";
import { V3Card2TabPlus } from "./cards2";
import { V3Card2PulseGoSpeaker } from "./cards2";
import { V3Card2ActiveProWatch } from "./cards2";
import { V3Card2UltraBook } from "./cards2";
import { V3FooterMobile } from "./V3FooterMobile";
export default function Mobile03CategoryListingFilters() {
  return (
    <div
      className="bg-white flex flex-col items-start relative size-full"
      data-name="Mobile / 03 · Category listing & filters"
    >
      <V3HeaderMobile className="h-[155px] relative shrink-0 w-[390px]" />
      <div
        className="bg-white flex flex-col gap-[28px] items-start overflow-clip px-[16px] py-[20px] relative shrink-0 w-[390px]"
        data-name="Main content"
      >
        <p className="font-medium leading-[1.32] relative shrink-0 text-[#667085] text-[11px] w-[358px] whitespace-pre-wrap">{`Home  ›  Electronics`}</p>
        <div
          className="bg-[#ebf2ff] flex flex-col gap-[20px] items-start overflow-clip p-[24px] relative rounded-[14px] shrink-0 w-[358px]"
          data-name="Electronics | Buy Online"
        >
          <div
            className="flex flex-col gap-[8px] items-start leading-[1.32] overflow-clip relative shrink-0 w-[310px]"
            data-name="Copy"
          >
            <p className="font-bold relative shrink-0 text-[#0a1f42] text-[23px] w-[310px]">
              Electronics | Buy Online
            </p>
            <p className="font-normal relative shrink-0 text-[#667085] text-[13px] w-[310px]">
              Explore imported products, compare specifications and find the
              right choice from 2 Brothers Importers.
            </p>
          </div>
          <div
            className="h-[140px] relative rounded-[12px] shrink-0 w-[310px]"
            data-name="Category visual"
          >
            <CatalogImage
              alt=""
              className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[12px] size-full"
              productId="NovaXPro5G"
            />
          </div>
        </div>
        <div
          className="flex items-center justify-between leading-[1.32] overflow-clip relative shrink-0 w-[358px]"
          data-name="Section heading"
        >
          <div
            className="flex flex-col gap-[4px] items-start overflow-clip relative shrink-0 w-[251px]"
            data-name="Heading"
          >
            <p className="font-bold relative shrink-0 text-[#101828] text-[17px] w-[251px]">
              Shop by Brand
            </p>
            <p className="font-normal relative shrink-0 text-[#667085] text-[12px] w-[251px]">
              Filter products by brand.
            </p>
          </div>
          <p className="font-bold relative shrink-0 text-[#1453d8] text-[10px] whitespace-pre">{`ALL BRANDS  ›`}</p>
        </div>
        <div
          className="flex gap-[10px] items-center overflow-clip relative shrink-0 w-[358px]"
          data-name="Shop by brand carousel"
        >
          <div
            className="bg-[#ebf2ff] border border-[#1453d8] border-solid flex items-center justify-center overflow-clip p-[9px] relative rounded-[24px] shrink-0 w-[86px]"
            data-name="Pill · All"
          >
            <p className="font-medium leading-[1.32] relative shrink-0 text-[#1453d8] text-[12px] whitespace-nowrap">
              All
            </p>
          </div>
          <div
            className="bg-white border border-[#e5e7eb] border-solid flex items-center justify-center overflow-clip p-[9px] relative rounded-[24px] shrink-0 w-[86px]"
            data-name="Pill · TBI"
          >
            <p className="font-medium leading-[1.32] relative shrink-0 text-[#101828] text-[12px] whitespace-nowrap">
              TBI
            </p>
          </div>
          <div
            className="bg-white border border-[#e5e7eb] border-solid flex items-center justify-center overflow-clip p-[9px] relative rounded-[24px] shrink-0 w-[86px]"
            data-name="Pill · NOVA"
          >
            <p className="font-medium leading-[1.32] relative shrink-0 text-[#101828] text-[12px] whitespace-nowrap">
              NOVA
            </p>
          </div>
          <div
            className="bg-white border border-[#e5e7eb] border-solid flex items-center justify-center overflow-clip p-[9px] relative rounded-[24px] shrink-0 w-[86px]"
            data-name="Pill · PULSE"
          >
            <p className="font-medium leading-[1.32] relative shrink-0 text-[#101828] text-[12px] whitespace-nowrap">
              PULSE
            </p>
          </div>
          <div
            className="bg-white border border-[#e5e7eb] border-solid flex items-center justify-center overflow-clip p-[9px] relative rounded-[24px] shrink-0 w-[86px]"
            data-name="Pill · ACTIVE"
          >
            <p className="font-medium leading-[1.32] relative shrink-0 text-[#101828] text-[12px] whitespace-nowrap">
              ACTIVE
            </p>
          </div>
          <div
            className="bg-white border border-[#e5e7eb] border-solid flex items-center justify-center overflow-clip p-[9px] relative rounded-[24px] shrink-0 w-[86px]"
            data-name="Pill · STUDIO"
          >
            <p className="font-medium leading-[1.32] relative shrink-0 text-[#101828] text-[12px] whitespace-nowrap">
              STUDIO
            </p>
          </div>
          <div
            className="bg-white border border-[#e5e7eb] border-solid flex items-center justify-center overflow-clip p-[9px] relative rounded-[24px] shrink-0 w-[86px]"
            data-name="Pill · ULTRA"
          >
            <p className="font-medium leading-[1.32] relative shrink-0 text-[#101828] text-[12px] whitespace-nowrap">
              ULTRA
            </p>
          </div>
          <div
            className="bg-white border border-[#e5e7eb] border-solid flex items-center justify-center overflow-clip p-[9px] relative rounded-[24px] shrink-0 w-[86px]"
            data-name="Pill · URBAN"
          >
            <p className="font-medium leading-[1.32] relative shrink-0 text-[#101828] text-[12px] whitespace-nowrap">
              URBAN
            </p>
          </div>
        </div>
        <div
          className="flex items-start overflow-clip relative shrink-0 w-[358px]"
          data-name="Listing layout"
        >
          <div
            className="flex flex-col gap-[16px] items-start overflow-clip relative shrink-0 w-[358px]"
            data-name="Product results"
          >
            <p className="font-bold leading-[1.32] relative shrink-0 text-[#101828] text-[22px] w-[358px]">
              Electronics
            </p>
            <p className="font-normal leading-[1.32] relative shrink-0 text-[#667085] text-[13px] whitespace-nowrap">
              24 products listed · showing 1–12
            </p>
            <div
              className="flex gap-[10px] items-center overflow-clip relative shrink-0 w-[358px]"
              data-name="Search and sort"
            >
              <div
                className="flex flex-col items-start overflow-clip relative shrink-0 w-[244px]"
                data-name="Field ·"
              >
                <div
                  className="bg-white border border-[#e5e7eb] border-solid flex items-center overflow-clip p-[13px] relative rounded-[8px] shrink-0 w-[244px]"
                  data-name="Input"
                >
                  <input
                    className="w-full text-sm"
                    placeholder="Search products"
                  />
                </div>
              </div>
              <a
                tabIndex={0}
                role="link"
                onKeyDown={(e) => {
                  if (e.key === "Enter" && e.currentTarget === e.target)
                    e.currentTarget.click();
                }}
                className="bg-white border border-[#e5e7eb] border-solid cursor-pointer flex items-center justify-center overflow-clip p-[9px] relative rounded-[24px] shrink-0 w-[104px]"
                data-route="25:5457"
                data-name="Pill · Filters  ≡"
              >
                <p className="font-medium leading-[1.32] relative shrink-0 text-[#101828] text-[12px] text-left whitespace-pre">{`Filters  ≡`}</p>
              </a>
            </div>
            <div
              className="bg-[#e5e7eb] h-px relative shrink-0 w-[358px]"
              data-name="Divider"
            />
            <div
              className="flex flex-col gap-[12px] items-start overflow-clip relative shrink-0 w-[358px]"
              data-name="Product grid"
            >
              <div
                className="flex gap-[12px] items-start overflow-clip relative shrink-0 w-[358px]"
                data-name="Product row"
              >
                <V3Card2NovaXPro5G className="h-[363px] relative shrink-0 w-[173px]" />
                <V3Card2AirBudsProAnc className="h-[363px] relative shrink-0 w-[173px]" />
              </div>
              <div
                className="flex gap-[12px] items-start overflow-clip relative shrink-0 w-[358px]"
                data-name="Product row"
              >
                <V3Card2TabPlus className="h-[363px] relative shrink-0 w-[173px]" />
                <V3Card2PulseGoSpeaker className="h-[363px] relative shrink-0 w-[173px]" />
              </div>
              <div
                className="flex gap-[12px] items-start overflow-clip relative shrink-0 w-[358px]"
                data-name="Product row"
              >
                <V3Card2ActiveProWatch className="h-[363px] relative shrink-0 w-[173px]" />
                <V3Card2UltraBook className="h-[363px] relative shrink-0 w-[173px]" />
              </div>
            </div>
            <div
              className="flex gap-[8px] items-center justify-center overflow-clip relative shrink-0 w-[358px]"
              data-name="Pagination"
            >
              <div
                className="bg-[#ebf2ff] border border-[#1453d8] border-solid flex items-center justify-center overflow-clip p-[9px] relative rounded-[24px] shrink-0 w-[40px]"
                data-name="Pill · 1"
              >
                <p className="font-medium leading-[1.32] relative shrink-0 text-[#1453d8] text-[12px] whitespace-nowrap">
                  1
                </p>
              </div>
              <div
                className="bg-white border border-[#e5e7eb] border-solid flex items-center justify-center overflow-clip p-[9px] relative rounded-[24px] shrink-0 w-[40px]"
                data-name="Pill · 2"
              >
                <p className="font-medium leading-[1.32] relative shrink-0 text-[#101828] text-[12px] whitespace-nowrap">
                  2
                </p>
              </div>
              <div
                className="bg-white border border-[#e5e7eb] border-solid flex items-center justify-center overflow-clip p-[9px] relative rounded-[24px] shrink-0 w-[40px]"
                data-name="Pill · 3"
              >
                <p className="font-medium leading-[1.32] relative shrink-0 text-[#101828] text-[12px] whitespace-nowrap">
                  3
                </p>
              </div>
              <div
                className="bg-white border border-[#e5e7eb] border-solid flex items-center justify-center overflow-clip p-[9px] relative rounded-[24px] shrink-0 w-[88px]"
                data-name="Pill · Next  ›"
              >
                <p className="font-medium leading-[1.32] relative shrink-0 text-[#101828] text-[12px] whitespace-pre">{`Next  ›`}</p>
              </div>
            </div>
          </div>
        </div>
        <div
          className="bg-[#f7f8fa] flex flex-col gap-[12px] items-start leading-[1.32] overflow-clip p-[18px] relative rounded-[12px] shrink-0 w-[358px]"
          data-name="Category information"
        >
          <p className="font-bold relative shrink-0 text-[#101828] text-[19px] w-[322px]">
            About Electronics
          </p>
          <p className="font-normal relative shrink-0 text-[#667085] text-[14px] w-[322px]">
            Compare features, read product specifications and choose the best
            product for your budget. Contact our team for product information or
            bulk sourcing.
          </p>
          <p className="font-bold relative shrink-0 text-[#1453d8] text-[13px] whitespace-pre">{`Read more  ↓`}</p>
        </div>
      </div>
      <V3FooterMobile className="h-[702px] relative shrink-0 w-[390px]" />
    </div>
  );
}
