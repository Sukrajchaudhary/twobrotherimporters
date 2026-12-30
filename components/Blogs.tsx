import { CatalogImage } from "./LiveCatalog";
export default function Blogs() {
  return (
    <div
      className="flex flex-col gap-[16px] items-start relative w-full h-[436px]"
      data-name="Blogs"
    >
      <div
        className="flex items-center justify-between overflow-clip relative shrink-0 w-[1368px]"
        data-name="Section heading"
      >
        <div
          className="flex flex-col items-start overflow-clip relative shrink-0 w-[1148px]"
          data-name="Heading"
        >
          <p className="font-bold leading-[1.32] relative shrink-0 text-[#101828] text-[23px] w-[1148px]">
            Blogs
          </p>
        </div>
        <a
          tabIndex={0}
          role="link"
          onKeyDown={(e) => {
            if (e.key === "Enter" && e.currentTarget === e.target)
              e.currentTarget.click();
          }}
          className="block cursor-pointer font-bold leading-[0] relative shrink-0 text-[#1453d8] text-[12px] whitespace-nowrap"
          data-route="24:4783"
        >
          <p className="leading-[1.32] whitespace-pre">{`View all  ›`}</p>
        </a>
      </div>
      <div
        className="cursor-pointer flex gap-[18px] items-start relative shrink-0 w-[1368px]"
        data-name="Article grid"
      >
        <a
          tabIndex={0}
          role="link"
          onKeyDown={(e) => {
            if (e.key === "Enter" && e.currentTarget === e.target)
              e.currentTarget.click();
          }}
          className="bg-white border border-[#dfe5ef] border-solid flex flex-col items-start overflow-clip relative rounded-[12px] shrink-0 w-[444px]"
          data-route="24:4873"
          data-name="Article · How to choose the right wireless headphones"
        >
          <div
            className="h-[200px] relative shrink-0 w-[444px]"
            data-name="Article image"
          >
            <CatalogImage
              alt=""
              className="absolute inset-0 max-w-none object-cover pointer-events-none size-full"
              productId="StudioAncHeadphones"
            />
          </div>
          <div
            className="flex flex-col gap-[12px] items-start leading-[normal] p-[16px] relative shrink-0 w-[444px]"
            data-name="Article content"
          >
            <div
              className="flex items-start justify-between relative shrink-0 text-[11px] w-[412px]"
              data-name="Article metadata"
            >
              <p className="font-bold relative shrink-0 text-[#1453d8] text-left w-[140px]">
                BUYING GUIDE
              </p>
              <p className="font-normal relative shrink-0 text-[#667085] text-right w-[75px]">
                5 min read
              </p>
            </div>
            <p className="font-bold h-[54px] relative shrink-0 text-[#101828] text-[22px] text-left w-[412px]">
              How to choose the right wireless headphones
            </p>
            <p className="font-normal h-[36px] relative shrink-0 text-[#667085] text-[14px] text-left w-[412px]">
              Find the right fit, sound quality and battery life for your
              day-to-day listening.
            </p>
            <p className="font-semibold relative shrink-0 text-[#1453d8] text-[14px] text-left w-[412px] whitespace-pre-wrap">{`Read article  ↗`}</p>
          </div>
        </a>
        <a
          tabIndex={0}
          role="link"
          onKeyDown={(e) => {
            if (e.key === "Enter" && e.currentTarget === e.target)
              e.currentTarget.click();
          }}
          className="bg-white border border-[#dfe5ef] border-solid flex flex-col items-start overflow-clip relative rounded-[12px] shrink-0 w-[444px]"
          data-route="35:5787"
          data-name="Article · What to know before importing products"
        >
          <div
            className="h-[200px] relative shrink-0 w-[444px]"
            data-name="Article image"
          >
            <img
              alt=""
              className="absolute inset-0 max-w-none object-cover pointer-events-none size-full"
              src="/api/shop?image=53b791b2-7cb9-420f-9fd4-be6b0348d4e6"
            />
          </div>
          <div
            className="flex flex-col gap-[12px] items-start leading-[normal] p-[16px] relative shrink-0 w-[444px]"
            data-name="Article content"
          >
            <div
              className="flex items-start justify-between relative shrink-0 text-[11px] w-[412px]"
              data-name="Article metadata"
            >
              <p className="font-bold relative shrink-0 text-[#1453d8] text-left w-[140px]">
                IMPORT INSIGHTS
              </p>
              <p className="font-normal relative shrink-0 text-[#667085] text-right w-[75px]">
                4 min read
              </p>
            </div>
            <p className="font-bold h-[54px] relative shrink-0 text-[#101828] text-[22px] text-left w-[412px]">
              What to know before importing products
            </p>
            <p className="font-normal h-[36px] relative shrink-0 text-[#667085] text-[14px] text-left w-[412px]">
              Learn how sourcing, shipping and documentation fit together.
            </p>
            <p className="font-semibold relative shrink-0 text-[#1453d8] text-[14px] text-left w-[412px] whitespace-pre-wrap">{`Read article  ↗`}</p>
          </div>
        </a>
        <a
          tabIndex={0}
          role="link"
          onKeyDown={(e) => {
            if (e.key === "Enter" && e.currentTarget === e.target)
              e.currentTarget.click();
          }}
          className="bg-white border border-[#dfe5ef] border-solid flex flex-col items-start overflow-clip relative rounded-[12px] shrink-0 w-[444px]"
          data-route="35:5870"
          data-name="Article · Your guide to choosing a laptop"
        >
          <div
            className="h-[200px] relative shrink-0 w-[444px]"
            data-name="Article image"
          >
            <CatalogImage
              alt=""
              className="absolute inset-0 max-w-none object-cover pointer-events-none size-full"
              productId="UltraBook"
            />
          </div>
          <div
            className="flex flex-col gap-[12px] items-start leading-[normal] p-[16px] relative shrink-0 w-[444px]"
            data-name="Article content"
          >
            <div
              className="flex items-start justify-between relative shrink-0 text-[11px] w-[412px]"
              data-name="Article metadata"
            >
              <p className="font-bold relative shrink-0 text-[#1453d8] text-left w-[140px]">
                TECH GUIDE
              </p>
              <p className="font-normal relative shrink-0 text-[#667085] text-right w-[75px]">
                6 min read
              </p>
            </div>
            <p className="font-bold h-[54px] relative shrink-0 text-[#101828] text-[22px] text-left w-[412px]">
              Your guide to choosing a laptop
            </p>
            <p className="font-normal h-[36px] relative shrink-0 text-[#667085] text-[14px] text-left w-[412px]">
              Compare performance, portability and features before you buy.
            </p>
            <p className="font-semibold relative shrink-0 text-[#1453d8] text-[14px] text-left w-[412px] whitespace-pre-wrap">{`Read article  ↗`}</p>
          </div>
        </a>
      </div>
    </div>
  );
}
