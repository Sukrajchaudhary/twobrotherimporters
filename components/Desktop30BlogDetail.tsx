import { CatalogImage } from "./LiveCatalog";
import { V3HeaderDesktop } from "./V3HeaderDesktop";
import { V3FooterDesktop } from "./V3FooterDesktop";
export default function Desktop30BlogDetail() {
  return (
    <div
      className="bg-white flex flex-col items-start relative size-full"
      data-name="Desktop / 30 · Blog detail"
    >
      <V3HeaderDesktop className="h-[127px] relative shrink-0 w-[1440px]" />
      <div
        className="bg-white flex flex-col gap-[24px] items-start overflow-clip px-[36px] py-[28px] relative shrink-0 w-[1440px]"
        data-name="Main content"
      >
        <p className="font-medium leading-[1.32] relative shrink-0 text-[#667085] text-[13px] w-[1368px] whitespace-pre-wrap">{`Home  ›  How to choose the right wireless headphones`}</p>
        <p className="font-bold leading-[1.32] relative shrink-0 text-[#101828] text-[34px] w-[1368px]">
          How to choose the right wireless headphones
        </p>
        <p className="font-normal leading-[1.32] relative shrink-0 text-[#667085] text-[14px] w-[1368px]">
          Buying guide · 5 min read
        </p>
        <div
          className="flex items-center justify-center overflow-clip relative shrink-0 w-[1368px]"
          data-name="Centered page content"
        >
          <div
            className="bg-white border border-[#e5e7eb] border-solid flex flex-col gap-[16px] items-start overflow-clip p-[20px] relative rounded-[12px] shrink-0 w-[880px]"
            data-name="Blog article"
          >
            <div
              className="h-[400px] relative rounded-[12px] shrink-0 w-[840px]"
              data-name="Headphone visual"
            >
              <CatalogImage
                alt=""
                className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[12px] size-full"
                productId="StudioAncHeadphones"
              />
            </div>
            <p className="font-bold leading-[1.32] relative shrink-0 text-[#101828] text-[22px] whitespace-nowrap">
              Find the right fit
            </p>
            <p className="font-normal leading-[1.32] relative shrink-0 text-[#667085] text-[15px] w-[840px]">
              When selecting wireless headphones, consider comfort, noise
              cancellation, battery life and connectivity. Choose a model that
              matches your everyday listening needs and budget.
            </p>
            <p className="font-bold leading-[1.32] relative shrink-0 text-[#101828] text-[22px] whitespace-nowrap">
              Compare features
            </p>
            <p className="font-normal leading-[1.32] relative shrink-0 text-[#667085] text-[15px] w-[840px]">
              Check specifications and supported features before making your
              decision.
            </p>
            <div
              className="bg-[#1453d8] flex h-[44px] items-center justify-center overflow-clip relative rounded-[8px] shrink-0 w-[840px]"
              data-name="Button · Browse headphones"
            >
              <p className="font-semibold leading-[1.32] relative shrink-0 text-[13px] text-white whitespace-nowrap">
                Browse headphones
              </p>
            </div>
          </div>
        </div>
      </div>
      <V3FooterDesktop className="h-[448px] relative shrink-0 w-[1440px]" />
    </div>
  );
}
