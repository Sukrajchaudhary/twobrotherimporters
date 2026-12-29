import { V3HeaderMobile } from "./V3HeaderMobile";
import { V3FooterMobile } from "./V3FooterMobile";
export default function Mobile26PrivacyPolicy() {
  return (
    <div
      className="bg-white flex flex-col items-start relative size-full"
      data-name="Mobile / 26 · Privacy Policy"
    >
      <V3HeaderMobile className="h-[155px] relative shrink-0 w-[390px]" />
      <div
        className="bg-white flex flex-col gap-[24px] items-start overflow-clip px-[16px] py-[20px] relative shrink-0 w-[390px]"
        data-name="Main content"
      >
        <p className="font-medium leading-[1.32] relative shrink-0 text-[#667085] text-[11px] w-[358px] whitespace-pre-wrap">{`Home  ›  Privacy Policy`}</p>
        <p className="font-bold leading-[1.32] relative shrink-0 text-[#101828] text-[25px] w-[358px]">
          Privacy Policy
        </p>
        <div
          className="flex items-center justify-center overflow-clip relative shrink-0 w-[358px]"
          data-name="Centered page content"
        >
          <div
            className="bg-white border border-[#e5e7eb] border-solid flex flex-col gap-[18px] items-start overflow-clip p-[28px] relative rounded-[12px] shrink-0 w-[358px]"
            data-name="Policy article"
          >
            <p className="font-bold leading-[1.32] relative shrink-0 text-[#101828] text-[22px] whitespace-nowrap">
              Policy information
            </p>
            <p className="font-normal leading-[1.32] relative shrink-0 text-[#667085] text-[14px] w-[302px]">
              Draft layout for the business policy. Final wording, eligibility
              and terms must be supplied and approved by 2 Brothers Importers
              before publication.
            </p>
            <div
              className="bg-[#e5e7eb] h-px relative shrink-0 w-[302px]"
              data-name="Divider"
            />
            <p className="font-bold leading-[1.32] relative shrink-0 text-[#101828] text-[18px] whitespace-nowrap">
              Information we collect
            </p>
            <p className="font-normal leading-[1.32] relative shrink-0 text-[#667085] text-[14px] w-[302px]">
              Policy details to be confirmed by the business.
            </p>
            <div
              className="bg-[#e5e7eb] h-px relative shrink-0 w-[302px]"
              data-name="Divider"
            />
            <p className="font-bold leading-[1.32] relative shrink-0 text-[#101828] text-[18px] whitespace-nowrap">
              How we use information
            </p>
            <p className="font-normal leading-[1.32] relative shrink-0 text-[#667085] text-[14px] w-[302px]">
              Policy details to be confirmed by the business.
            </p>
            <div
              className="bg-[#e5e7eb] h-px relative shrink-0 w-[302px]"
              data-name="Divider"
            />
            <p className="font-bold leading-[1.32] relative shrink-0 text-[#101828] text-[18px] whitespace-nowrap">
              Your privacy choices
            </p>
            <p className="font-normal leading-[1.32] relative shrink-0 text-[#667085] text-[14px] w-[302px]">
              Policy details to be confirmed by the business.
            </p>
          </div>
        </div>
      </div>
      <V3FooterMobile className="h-[702px] relative shrink-0 w-[390px]" />
    </div>
  );
}
