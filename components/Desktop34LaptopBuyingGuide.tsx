import { CatalogImage } from "./LiveCatalog";
import { V3HeaderDesktop } from "./V3HeaderDesktop";
import { V3FooterDesktop } from "./V3FooterDesktop";
export default function Desktop34LaptopBuyingGuide() {
  return (
    <div
      className="bg-white flex flex-col items-start relative size-full"
      data-name="Desktop / 34 · Laptop buying guide"
    >
      <V3HeaderDesktop className="h-[127px] relative shrink-0 w-[1440px]" />
      <div
        className="bg-white flex flex-col gap-[24px] items-start overflow-clip px-[36px] py-[28px] relative shrink-0 w-[1440px]"
        data-name="Main content"
      >
        <p className="font-medium leading-[1.32] relative shrink-0 text-[#667085] text-[13px] w-[1368px] whitespace-pre-wrap">{`Home  ›  Blogs  ›  Your guide to choosing a laptop`}</p>
        <p className="font-bold leading-[1.32] relative shrink-0 text-[#101828] text-[34px] w-[1368px]">
          Your guide to choosing a laptop
        </p>
        <p className="font-normal leading-[1.32] relative shrink-0 text-[#667085] text-[14px] w-[1368px]">
          Tech guide · 6 min read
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
              <CatalogImage
                alt=""
                className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[12px] size-full"
                productId="UltraBook"
              />
            </div>
            <p className="font-bold leading-[1.32] relative shrink-0 text-[#101828] text-[22px] whitespace-nowrap">
              Choose for your everyday needs
            </p>
            <p className="font-normal leading-[1.32] relative shrink-0 text-[#667085] text-[15px] w-[840px]">
              Consider how you will use your laptop: study, remote work,
              creative projects or travel. Compare processor, memory, storage
              and display quality based on your workload.
            </p>
            <p className="font-bold leading-[1.32] relative shrink-0 text-[#101828] text-[22px] whitespace-nowrap">
              Balance performance and portability
            </p>
            <p className="font-normal leading-[1.32] relative shrink-0 text-[#667085] text-[15px] w-[840px]">
              Look at battery life, weight, ports and after-sales support. Check
              the complete specification and compare options within your budget.
            </p>
            <a
              tabIndex={0}
              role="link"
              onKeyDown={(e) => {
                if (e.key === "Enter" && e.currentTarget === e.target)
                  e.currentTarget.click();
              }}
              className="bg-[#1453d8] cursor-pointer flex h-[44px] items-center justify-center overflow-clip relative rounded-[8px] shrink-0 w-[840px]"
              data-route="22:1336"
              data-name="Button · Browse technology"
            >
              <p className="font-semibold leading-[1.32] relative shrink-0 text-[13px] text-left text-white whitespace-nowrap">
                Browse technology
              </p>
            </a>
          </div>
        </div>
      </div>
      <V3FooterDesktop className="h-[448px] relative shrink-0 w-[1440px]" />
    </div>
  );
}
