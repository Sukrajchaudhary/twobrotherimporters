import { V3HeaderDesktop } from "./V3HeaderDesktop";
import { V3FooterDesktop } from "./V3FooterDesktop";
export default function Desktop28ServiceCentres() {
  return (
    <div
      className="bg-white flex flex-col items-start relative size-full"
      data-name="Desktop / 28 · Service centres"
    >
      <V3HeaderDesktop className="h-[127px] relative shrink-0 w-[1440px]" />
      <div
        className="bg-white flex flex-col gap-[24px] items-start overflow-clip px-[36px] py-[28px] relative shrink-0 w-[1440px]"
        data-name="Main content"
      >
        <p className="font-medium leading-[1.32] relative shrink-0 text-[#667085] text-[13px] w-[1368px] whitespace-pre-wrap">{`Home  ›  Service Centers`}</p>
        <p className="font-bold leading-[1.32] relative shrink-0 text-[#101828] text-[34px] w-[1368px]">
          Service Centers
        </p>
        <p className="font-normal leading-[1.32] relative shrink-0 text-[#667085] text-[14px] w-[1368px]">
          Find support for your purchased products.
        </p>
        <div
          className="flex flex-col gap-[6px] items-start overflow-clip relative shrink-0 w-[1368px]"
          data-name="Field · Brand"
        >
          <p className="font-medium leading-[1.32] relative shrink-0 text-[#101828] text-[13px] whitespace-nowrap">
            Brand
          </p>
          <div
            className="bg-white border border-[#e5e7eb] border-solid flex items-center overflow-clip p-[13px] relative rounded-[8px] shrink-0 w-[1368px]"
            data-name="Input"
          >
            <input className="w-full text-sm" placeholder="Select brand  ⌄" />
          </div>
        </div>
        <div
          className="flex flex-col gap-[6px] items-start overflow-clip relative shrink-0 w-[1368px]"
          data-name="Field · Location"
        >
          <p className="font-medium leading-[1.32] relative shrink-0 text-[#101828] text-[13px] whitespace-nowrap">
            Location
          </p>
          <div
            className="bg-white border border-[#e5e7eb] border-solid flex items-center overflow-clip p-[13px] relative rounded-[8px] shrink-0 w-[1368px]"
            data-name="Input"
          >
            <input
              className="w-full text-sm"
              placeholder="Select district  ⌄"
            />
          </div>
        </div>
        <div
          className="bg-white border border-[#e5e7eb] border-solid flex flex-col gap-[16px] items-start overflow-clip p-[24px] relative rounded-[12px] shrink-0 w-[1368px]"
          data-name="Service centre information"
        >
          <p className="font-bold leading-[1.32] relative shrink-0 text-[#101828] text-[22px] whitespace-nowrap">
            Service centre directory
          </p>
          <p className="font-normal leading-[1.32] relative shrink-0 text-[#667085] text-[14px] w-[1320px]">
            Verified centre addresses and contact details will be provided by 2
            Brothers Importers.
          </p>
          <div
            className="bg-[#1453d8] flex h-[46px] items-center justify-center overflow-clip relative rounded-[8px] shrink-0 w-[250px]"
            data-name="Button · Contact customer support"
          >
            <p className="font-semibold leading-[1.32] relative shrink-0 text-[13px] text-white whitespace-nowrap">
              Contact customer support
            </p>
          </div>
        </div>
      </div>
      <V3FooterDesktop className="h-[448px] relative shrink-0 w-[1440px]" />
    </div>
  );
}
