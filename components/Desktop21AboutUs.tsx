import { V3HeaderDesktop } from "./V3HeaderDesktop";
import { V3FooterDesktop } from "./V3FooterDesktop";
export default function Desktop21AboutUs() {
  return (
    <div
      className="bg-white flex flex-col items-start relative size-full"
      data-name="Desktop / 21 · About us"
    >
      <V3HeaderDesktop className="h-[127px] relative shrink-0 w-[1440px]" />
      <div
        className="bg-white flex flex-col gap-[24px] items-start overflow-clip px-[36px] py-[28px] relative shrink-0 w-[1440px]"
        data-name="Main content"
      >
        <p className="font-medium leading-[1.32] relative shrink-0 text-[#667085] text-[13px] w-[1368px] whitespace-pre-wrap">{`Home  ›  About Us`}</p>
        <p className="font-bold leading-[1.32] relative shrink-0 text-[#101828] text-[34px] w-[1368px]">
          About Us
        </p>
        <div
          className="bg-[#ebf2ff] flex gap-[20px] items-center overflow-clip p-[24px] relative rounded-[14px] shrink-0 w-[1368px]"
          data-name="2 Brothers Importers"
        >
          <div
            className="flex flex-col gap-[8px] items-start leading-[1.32] overflow-clip relative shrink-0 w-[848.16px]"
            data-name="Copy"
          >
            <p className="font-bold relative shrink-0 text-[#0a1f42] text-[35px] w-[848.16px]">
              2 Brothers Importers
            </p>
            <p className="font-normal relative shrink-0 text-[#667085] text-[15px] w-[848.16px]">
              Connecting Nepali customers and businesses with quality products
              and wholesale trade services.
            </p>
          </div>
          <div
            className="h-[150px] relative rounded-[12px] shrink-0 w-[410.4px]"
            data-name="Category visual"
          >
            <img
              alt=""
              className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[12px] size-full"
              src="/api/shop?image=53b791b2-7cb9-420f-9fd4-be6b0348d4e6"
            />
          </div>
        </div>
        <div
          className="bg-white border border-[#e5e7eb] border-solid flex flex-col gap-[16px] items-start leading-[1.32] overflow-clip p-[24px] relative rounded-[12px] shrink-0 w-[1368px]"
          data-name="Our company"
        >
          <p className="font-bold relative shrink-0 text-[#101828] text-[24px] whitespace-nowrap">
            Who we are
          </p>
          <p className="font-normal relative shrink-0 text-[#667085] text-[15px] w-[1320px]">
            2 Brothers Importers is a retail and international trade concept
            focused on helping customers discover quality products, compare
            options and source goods efficiently. Our online store connects
            everyday shopping with business procurement.
          </p>
          <p className="font-bold relative shrink-0 text-[#101828] text-[22px] whitespace-nowrap">
            Our mission
          </p>
          <p className="font-normal relative shrink-0 text-[#667085] text-[15px] w-[1320px]">
            Make product sourcing and online shopping accessible, transparent
            and convenient.
          </p>
          <p className="font-bold relative shrink-0 text-[#101828] text-[22px] whitespace-nowrap">
            Our values
          </p>
          <p className="font-semibold relative shrink-0 text-[#1453d8] text-[15px] w-[1320px] whitespace-pre-wrap">{`Trust  ·  Quality  ·  Customer support  ·  Reliable service`}</p>
        </div>
        <div
          className="bg-[#1453d8] flex h-[44px] items-center justify-center overflow-clip relative rounded-[8px] shrink-0 w-[220px]"
          data-name="Button · Contact us"
        >
          <p className="font-semibold leading-[1.32] relative shrink-0 text-[13px] text-white whitespace-nowrap">
            Contact us
          </p>
        </div>
      </div>
      <V3FooterDesktop className="h-[448px] relative shrink-0 w-[1440px]" />
    </div>
  );
}
