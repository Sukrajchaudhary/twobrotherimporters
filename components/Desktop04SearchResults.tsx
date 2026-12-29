import { V3HeaderDesktop } from "./V3HeaderDesktop";
import { V3Card4AirBudsProAnc } from "./cards4";
import { V3Card4StudioAncHeadphones } from "./cards4";
import { V3Card4PulseGoSpeaker } from "./cards4";
import { V3Card4ActiveProWatch } from "./cards4";
import { V3Card4UltraBook } from "./cards4";
import { V3Card4TabPlus } from "./cards4";
import { V3FooterDesktop } from "./V3FooterDesktop";
export default function Desktop04SearchResults() {
  return (
    <div
      className="bg-white flex flex-col items-start relative size-full"
      data-name="Desktop / 04 · Search results"
    >
      <V3HeaderDesktop className="h-[127px] relative shrink-0 w-[1440px]" />
      <div
        className="bg-white flex flex-col gap-[28px] items-start overflow-clip px-[36px] py-[28px] relative shrink-0 w-[1440px]"
        data-name="Main content"
      >
        <p className="font-medium leading-[1.32] relative shrink-0 text-[#667085] text-[13px] w-[1368px] whitespace-pre-wrap">{`Home  ›  Search results`}</p>
        <div
          className="flex gap-[24px] items-start overflow-clip relative shrink-0 w-[1368px]"
          data-name="Listing layout"
        >
          <div
            className="flex flex-col gap-[18px] items-start overflow-clip relative shrink-0 w-[260px]"
            data-name="Filters"
          >
            <div
              className="flex flex-col gap-[11px] items-start leading-[1.32] overflow-clip relative shrink-0 w-[260px]"
              data-name="BRAND"
            >
              <p className="font-bold relative shrink-0 text-[#667085] text-[12px] whitespace-nowrap">
                BRAND
              </p>
              <p className="font-normal relative shrink-0 text-[#101828] text-[13px] w-[260px] whitespace-pre-wrap">{`□   TBI`}</p>
              <p className="font-normal relative shrink-0 text-[#101828] text-[13px] w-[260px] whitespace-pre-wrap">{`□   Nova`}</p>
              <p className="font-normal relative shrink-0 text-[#101828] text-[13px] w-[260px] whitespace-pre-wrap">{`□   Pulse`}</p>
              <p className="font-normal relative shrink-0 text-[#101828] text-[13px] w-[260px] whitespace-pre-wrap">{`□   Active`}</p>
              <p className="font-normal relative shrink-0 text-[#101828] text-[13px] w-[260px] whitespace-pre-wrap">{`□   Studio`}</p>
              <p className="font-normal relative shrink-0 text-[#101828] text-[13px] w-[260px] whitespace-pre-wrap">{`□   UltraBook`}</p>
              <p className="font-normal relative shrink-0 text-[#101828] text-[13px] w-[260px] whitespace-pre-wrap">{`□   Urban`}</p>
            </div>
            <div
              className="bg-[#e5e7eb] h-px relative shrink-0 w-[260px]"
              data-name="Divider"
            />
            <div
              className="flex flex-col gap-[11px] items-start leading-[1.32] overflow-clip relative shrink-0 w-[260px]"
              data-name="PRICE"
            >
              <p className="font-bold relative shrink-0 text-[#667085] text-[12px] whitespace-nowrap">
                PRICE
              </p>
              <p className="font-normal relative shrink-0 text-[#101828] text-[13px] w-[260px] whitespace-pre-wrap">{`□   Under Rs 5,000`}</p>
              <p className="font-normal relative shrink-0 text-[#101828] text-[13px] w-[260px] whitespace-pre-wrap">{`□   Rs 5,000 – 15,000`}</p>
              <p className="font-normal relative shrink-0 text-[#101828] text-[13px] w-[260px] whitespace-pre-wrap">{`□   Rs 15,000 – 30,000`}</p>
              <p className="font-normal relative shrink-0 text-[#101828] text-[13px] w-[260px] whitespace-pre-wrap">{`□   Rs 30,000 – 50,000`}</p>
              <p className="font-normal relative shrink-0 text-[#101828] text-[13px] w-[260px] whitespace-pre-wrap">{`□   Above Rs 50,000`}</p>
            </div>
            <div
              className="bg-[#e5e7eb] h-px relative shrink-0 w-[260px]"
              data-name="Divider"
            />
            <div
              className="flex flex-col gap-[11px] items-start leading-[1.32] overflow-clip relative shrink-0 w-[260px]"
              data-name="AVAILABILITY"
            >
              <p className="font-bold relative shrink-0 text-[#667085] text-[12px] whitespace-nowrap">
                AVAILABILITY
              </p>
              <p className="font-normal relative shrink-0 text-[#101828] text-[13px] w-[260px] whitespace-pre-wrap">{`□   In stock`}</p>
              <p className="font-normal relative shrink-0 text-[#101828] text-[13px] w-[260px] whitespace-pre-wrap">{`□   On sale`}</p>
            </div>
            <div
              className="bg-[#e5e7eb] h-px relative shrink-0 w-[260px]"
              data-name="Divider"
            />
            <div
              className="flex flex-col gap-[6px] items-start overflow-clip relative shrink-0 w-[260px]"
              data-name="Field · Min price"
            >
              <p className="font-medium leading-[1.32] relative shrink-0 text-[#101828] text-[13px] whitespace-nowrap">
                Min price
              </p>
              <div
                className="bg-white border border-[#e5e7eb] border-solid flex items-center overflow-clip p-[13px] relative rounded-[8px] shrink-0 w-[260px]"
                data-name="Input"
              >
                <input className="w-full text-sm" placeholder="Rs 0" />
              </div>
            </div>
            <div
              className="flex flex-col gap-[6px] items-start overflow-clip relative shrink-0 w-[260px]"
              data-name="Field · Max price"
            >
              <p className="font-medium leading-[1.32] relative shrink-0 text-[#101828] text-[13px] whitespace-nowrap">
                Max price
              </p>
              <div
                className="bg-white border border-[#e5e7eb] border-solid flex items-center overflow-clip p-[13px] relative rounded-[8px] shrink-0 w-[260px]"
                data-name="Input"
              >
                <input className="w-full text-sm" placeholder="Rs 100,000" />
              </div>
            </div>
            <div
              className="bg-[#1453d8] flex h-[40px] items-center justify-center overflow-clip relative rounded-[8px] shrink-0 w-[260px]"
              data-name="Button · Apply filters"
            >
              <p className="font-semibold leading-[1.32] relative shrink-0 text-[13px] text-white whitespace-nowrap">
                Apply filters
              </p>
            </div>
          </div>
          <div
            className="flex flex-col gap-[16px] items-start overflow-clip relative shrink-0 w-[1084px]"
            data-name="Product results"
          >
            <p className="font-bold leading-[1.32] relative shrink-0 text-[#101828] text-[26px] w-[1084px]">
              Search results for “wireless”
            </p>
            <p className="font-normal leading-[1.32] relative shrink-0 text-[#667085] text-[13px] whitespace-nowrap">
              24 products listed · showing 1–12
            </p>
            <div
              className="flex gap-[10px] items-center overflow-clip relative shrink-0 w-[1084px]"
              data-name="Search and sort"
            >
              <div
                className="flex flex-col items-start overflow-clip relative shrink-0 w-[884px]"
                data-name="Field ·"
              >
                <div
                  className="bg-white border border-[#e5e7eb] border-solid flex items-center overflow-clip p-[13px] relative rounded-[8px] shrink-0 w-[884px]"
                  data-name="Input"
                >
                  <input
                    className="w-full text-sm"
                    placeholder="Search electronics"
                  />
                </div>
              </div>
              <div
                className="bg-white border border-[#e5e7eb] border-solid flex items-center justify-center overflow-clip p-[9px] relative rounded-[24px] shrink-0 w-[190px]"
                data-name="Pill · Latest  ⌄"
              >
                <p className="font-medium leading-[1.32] relative shrink-0 text-[#101828] text-[12px] whitespace-pre">{`Latest  ⌄`}</p>
              </div>
            </div>
            <div
              className="bg-[#e5e7eb] h-px relative shrink-0 w-[1084px]"
              data-name="Divider"
            />
            <div
              className="flex flex-col gap-[12px] items-start overflow-clip relative shrink-0 w-[1084px]"
              data-name="Product grid"
            >
              <div
                className="flex gap-[12px] items-start overflow-clip relative shrink-0 w-[1084px]"
                data-name="Product row"
              >
                <V3Card4AirBudsProAnc className="h-[408px] relative shrink-0 w-[262px]" />
                <V3Card4StudioAncHeadphones className="h-[408px] relative shrink-0 w-[262px]" />
                <V3Card4PulseGoSpeaker className="h-[408px] relative shrink-0 w-[262px]" />
                <V3Card4ActiveProWatch className="h-[408px] relative shrink-0 w-[262px]" />
              </div>
              <div
                className="flex gap-[12px] items-start overflow-clip relative shrink-0 w-[1084px]"
                data-name="Product row"
              >
                <V3Card4UltraBook className="h-[408px] relative shrink-0 w-[262px]" />
                <V3Card4TabPlus className="h-[408px] relative shrink-0 w-[262px]" />
              </div>
            </div>
            <div
              className="flex gap-[8px] items-center justify-center overflow-clip relative shrink-0 w-[1084px]"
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
          className="bg-[#f7f8fa] flex flex-col gap-[12px] items-start leading-[1.32] overflow-clip p-[18px] relative rounded-[12px] shrink-0 w-[1368px]"
          data-name="Category information"
        >
          <p className="font-bold relative shrink-0 text-[#101828] text-[25px] w-[1332px]">
            About Electronics
          </p>
          <p className="font-normal relative shrink-0 text-[#667085] text-[14px] w-[1332px]">
            Compare features, read product specifications and choose the best
            product for your budget. Contact our team for product information or
            bulk sourcing.
          </p>
          <p className="font-bold relative shrink-0 text-[#1453d8] text-[13px] whitespace-pre">{`Read more  ↓`}</p>
        </div>
      </div>
      <V3FooterDesktop className="h-[448px] relative shrink-0 w-[1440px]" />
    </div>
  );
}
