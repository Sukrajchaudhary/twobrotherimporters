import { CatalogImage } from "./LiveCatalog";
import { V3HeaderMobile } from "./V3HeaderMobile";
import { V3FooterMobile } from "./V3FooterMobile";
export default function Mobile30BlogDetail() {
  return (
    <div
      className="bg-white flex flex-col items-start relative size-full"
      data-name="Mobile / 30 · Blog detail"
    >
      <V3HeaderMobile className="h-[155px] relative shrink-0 w-[390px]" />
      <div
        className="bg-white flex flex-col gap-[24px] items-start overflow-clip px-[16px] py-[20px] relative shrink-0 w-[390px]"
        data-name="Main content"
      >
        <p className="font-medium leading-[1.32] relative shrink-0 text-[#667085] text-[11px] w-[358px] whitespace-pre-wrap">{`Home  ›  How to choose the right wireless headphones`}</p>
        <p className="font-bold leading-[1.32] relative shrink-0 text-[#101828] text-[25px] w-[358px]">
          How to choose the right wireless headphones
        </p>
        <p className="font-normal leading-[1.32] relative shrink-0 text-[#667085] text-[14px] w-[358px]">
          Buying guide · 5 min read
        </p>
        <div
          className="flex items-center justify-center overflow-clip relative shrink-0 w-[358px]"
          data-name="Centered page content"
        >
          <div
            className="bg-white border border-[#e5e7eb] border-solid flex flex-col gap-[16px] items-start overflow-clip p-[20px] relative rounded-[12px] shrink-0 w-[358px]"
            data-name="Blog article"
          >
            <div
              className="h-[220px] relative rounded-[12px] shrink-0 w-[318px]"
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
            <p className="font-normal leading-[1.32] relative shrink-0 text-[#667085] text-[15px] w-[318px]">
              When selecting wireless headphones, consider comfort, noise
              cancellation, battery life and connectivity. Choose a model that
              matches your everyday listening needs and budget.
            </p>
            <p className="font-bold leading-[1.32] relative shrink-0 text-[#101828] text-[22px] whitespace-nowrap">
              Compare features
            </p>
            <p className="font-normal leading-[1.32] relative shrink-0 text-[#667085] text-[15px] w-[318px]">
              Check specifications and supported features before making your
              decision.
            </p>
            <div
              className="bg-[#1453d8] flex h-[44px] items-center justify-center overflow-clip relative rounded-[8px] shrink-0 w-[318px]"
              data-name="Button · Browse headphones"
            >
              <p className="font-semibold leading-[1.32] relative shrink-0 text-[13px] text-white whitespace-nowrap">
                Browse headphones
              </p>
            </div>
          </div>
        </div>
      </div>
      <V3FooterMobile className="h-[702px] relative shrink-0 w-[390px]" />
    </div>
  );
}
