import { V3HeaderDesktop } from "./V3HeaderDesktop";
import { V3FooterDesktop } from "./V3FooterDesktop";
export default function Desktop33ImportInsightsArticle() {
  return (
    <div
      className="bg-white flex flex-col items-start relative size-full"
      data-name="Desktop / 33 · Import insights article"
    >
      <V3HeaderDesktop className="h-[127px] relative shrink-0 w-[1440px]" />
      <div
        className="bg-white flex flex-col gap-[24px] items-start overflow-clip px-[36px] py-[28px] relative shrink-0 w-[1440px]"
        data-name="Main content"
      >
        <p className="font-medium leading-[1.32] relative shrink-0 text-[#667085] text-[13px] w-[1368px] whitespace-pre-wrap">{`Home  ›  Blogs  ›  What to know before importing products`}</p>
        <p className="font-bold leading-[1.32] relative shrink-0 text-[#101828] text-[34px] w-[1368px]">
          What to know before importing products
        </p>
        <p className="font-normal leading-[1.32] relative shrink-0 text-[#667085] text-[14px] w-[1368px]">
          Import insights · 4 min read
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
              data-name="Article photograph"
            >
              <img
                alt=""
                className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[12px] size-full"
                src="/api/shop?image=53b791b2-7cb9-420f-9fd4-be6b0348d4e6"
              />
            </div>
            <p className="font-bold leading-[1.32] relative shrink-0 text-[#101828] text-[22px] whitespace-nowrap">
              Plan the sourcing process
            </p>
            <p className="font-normal leading-[1.32] relative shrink-0 text-[#667085] text-[15px] w-[840px]">
              Start with the product specification, supplier verification and
              expected order quantity. Ask for samples and a clear quotation
              before committing to a larger shipment.
            </p>
            <p className="font-bold leading-[1.32] relative shrink-0 text-[#101828] text-[22px] whitespace-nowrap">
              Understand the logistics
            </p>
            <p className="font-normal leading-[1.32] relative shrink-0 text-[#667085] text-[15px] w-[840px]">
              Discuss freight, documentation, estimated lead time and delivery
              terms with your sourcing partner. Confirm applicable requirements
              with a qualified customs professional.
            </p>
            <a
              tabIndex={0}
              role="link"
              onKeyDown={(e) => {
                if (e.key === "Enter" && e.currentTarget === e.target)
                  e.currentTarget.click();
              }}
              className="bg-[#1453d8] cursor-pointer flex h-[44px] items-center justify-center overflow-clip relative rounded-[8px] shrink-0 w-[840px]"
              data-route="24:3879"
              data-name="Button · Explore import services"
            >
              <p className="font-semibold leading-[1.32] relative shrink-0 text-[13px] text-left text-white whitespace-nowrap">
                Explore import services
              </p>
            </a>
          </div>
        </div>
      </div>
      <V3FooterDesktop className="h-[448px] relative shrink-0 w-[1440px]" />
    </div>
  );
}
