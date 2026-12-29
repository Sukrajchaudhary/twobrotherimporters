import { V3HeaderMobile } from "./V3HeaderMobile";
import { V3FooterMobile } from "./V3FooterMobile";
export default function Mobile23HelpFaQs() {
  return (
    <div
      className="bg-white flex flex-col items-start relative size-full"
      data-name="Mobile / 23 · Help & FAQs"
    >
      <V3HeaderMobile className="h-[155px] relative shrink-0 w-[390px]" />
      <div
        className="bg-white flex flex-col gap-[24px] items-start overflow-clip px-[16px] py-[20px] relative shrink-0 w-[390px]"
        data-name="Main content"
      >
        <p className="font-medium leading-[1.32] relative shrink-0 text-[#667085] text-[11px] w-[358px] whitespace-pre-wrap">{`Home  ›  Help and Support`}</p>
        <p className="font-bold leading-[1.32] relative shrink-0 text-[#101828] text-[25px] w-[358px]">
          Help and Support
        </p>
        <p className="font-normal leading-[1.32] relative shrink-0 text-[#667085] text-[14px] w-[358px]">
          Find answers to common questions about products, orders and delivery.
        </p>
        <div
          className="flex flex-col items-start overflow-clip relative shrink-0 w-[358px]"
          data-name="Field ·"
        >
          <div
            className="bg-white border border-[#e5e7eb] border-solid flex items-center overflow-clip p-[13px] relative rounded-[8px] shrink-0 w-[358px]"
            data-name="Input"
          >
            <input
              className="w-full text-sm"
              placeholder="Search help topics"
            />
          </div>
        </div>
        <div
          className="bg-white border border-[#e5e7eb] border-solid flex flex-col gap-[14px] items-start overflow-clip p-[22px] relative rounded-[12px] shrink-0 w-[358px]"
          data-name="Frequently asked questions"
        >
          <p className="font-semibold leading-[1.32] relative shrink-0 text-[#101828] text-[16px] w-[314px] whitespace-pre-wrap">{`How can I track my order?   −`}</p>
          <p className="font-normal leading-[1.32] relative shrink-0 text-[#667085] text-[14px] w-[314px]">
            Contact us on WhatsApp with your order reference. Our team can
            confirm your delivery status.
          </p>
          <div
            className="bg-[#e5e7eb] h-px relative shrink-0 w-[314px]"
            data-name="Divider"
          />
          <p className="font-semibold leading-[1.32] relative shrink-0 text-[#101828] text-[16px] w-[314px] whitespace-pre-wrap">{`What payment methods are available?   +`}</p>
          <div
            className="bg-[#e5e7eb] h-px relative shrink-0 w-[314px]"
            data-name="Divider"
          />
          <p className="font-semibold leading-[1.32] relative shrink-0 text-[#101828] text-[16px] w-[314px] whitespace-pre-wrap">{`How do I request a return?   +`}</p>
          <div
            className="bg-[#e5e7eb] h-px relative shrink-0 w-[314px]"
            data-name="Divider"
          />
          <p className="font-semibold leading-[1.32] relative shrink-0 text-[#101828] text-[16px] w-[314px] whitespace-pre-wrap">{`Can I purchase products in bulk?   +`}</p>
          <div
            className="bg-[#e5e7eb] h-px relative shrink-0 w-[314px]"
            data-name="Divider"
          />
          <p className="font-semibold leading-[1.32] relative shrink-0 text-[#101828] text-[16px] w-[314px] whitespace-pre-wrap">{`How do I contact the support team?   +`}</p>
          <div
            className="bg-[#e5e7eb] h-px relative shrink-0 w-[314px]"
            data-name="Divider"
          />
        </div>
        <div
          className="bg-[#1453d8] flex h-[44px] items-center justify-center overflow-clip relative rounded-[8px] shrink-0 w-[358px]"
          data-name="Button · Contact support"
        >
          <p className="font-semibold leading-[1.32] relative shrink-0 text-[13px] text-white whitespace-nowrap">
            Contact support
          </p>
        </div>
      </div>
      <V3FooterMobile className="h-[702px] relative shrink-0 w-[390px]" />
    </div>
  );
}
