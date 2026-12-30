import { CatalogImage } from "./LiveCatalog";
import { V3HeaderMobile } from "./V3HeaderMobile";
import { V3FooterMobile } from "./V3FooterMobile";
export default function Mobile34LaptopBuyingGuide() {
  return (
    <div
      className="bg-white flex flex-col items-start relative size-full"
      data-name="Mobile / 34 · Laptop buying guide"
    >
      <V3HeaderMobile className="h-[155px] relative shrink-0 w-[390px]" />
      <div
        className="bg-white flex flex-col gap-[24px] items-start overflow-clip px-[16px] py-[20px] relative shrink-0 w-[390px]"
        data-name="Main content"
      >
        <p className="font-medium leading-[1.32] relative shrink-0 text-[#667085] text-[11px] w-[358px] whitespace-pre-wrap">{`Home  ›  Blogs  ›  Your guide to choosing a laptop`}</p>
        <p className="font-bold leading-[1.32] relative shrink-0 text-[#101828] text-[25px] w-[358px]">
          Your guide to choosing a laptop
        </p>
        <p className="font-normal leading-[1.32] relative shrink-0 text-[#667085] text-[14px] w-[358px]">
          Tech guide · 6 min read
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
            <p className="font-normal leading-[1.32] relative shrink-0 text-[#667085] text-[15px] w-[318px]">
              Consider how you will use your laptop: study, remote work,
              creative projects or travel. Compare processor, memory, storage
              and display quality based on your workload.
            </p>
            <p className="font-bold leading-[1.32] relative shrink-0 text-[#101828] text-[22px] whitespace-nowrap">
              Balance performance and portability
            </p>
            <p className="font-normal leading-[1.32] relative shrink-0 text-[#667085] text-[15px] w-[318px]">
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
              className="bg-[#1453d8] cursor-pointer flex h-[44px] items-center justify-center overflow-clip relative rounded-[8px] shrink-0 w-[318px]"
              data-route="22:2632"
              data-name="Button · Browse technology"
            >
              <p className="font-semibold leading-[1.32] relative shrink-0 text-[13px] text-left text-white whitespace-nowrap">
                Browse technology
              </p>
            </a>
          </div>
        </div>
      </div>
      <V3FooterMobile className="h-[702px] relative shrink-0 w-[390px]" />
    </div>
  );
}
