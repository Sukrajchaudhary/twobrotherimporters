import { V3HeaderDesktop } from "./V3HeaderDesktop";
import { V3FooterDesktop } from "./V3FooterDesktop";
export default function Desktop23HelpFaQs() {
  return (
    <div
      className="bg-white flex flex-col items-start relative size-full"
      data-name="Desktop / 23 · Help & FAQs"
    >
      <V3HeaderDesktop className="h-[127px] relative shrink-0 w-[1440px]" />
      <div
        className="bg-white flex flex-col gap-[24px] items-start overflow-clip px-[36px] py-[28px] relative shrink-0 w-[1440px]"
        data-name="Main content"
      >
        <p className="font-medium leading-[1.32] relative shrink-0 text-[#667085] text-[13px] w-[1368px] whitespace-pre-wrap">{`Home  ›  Help and Support`}</p>
        <p className="font-bold leading-[1.32] relative shrink-0 text-[#101828] text-[34px] w-[1368px]">
          Help and Support
        </p>
        <p className="font-normal leading-[1.32] relative shrink-0 text-[#667085] text-[14px] w-[1368px]">
          Find answers to common questions about products, orders and delivery.
        </p>
        <div
          className="flex flex-col items-start overflow-clip relative shrink-0 w-[1368px]"
          data-name="Field ·"
        >
          <div
            className="bg-white border border-[#e5e7eb] border-solid flex items-center overflow-clip p-[13px] relative rounded-[8px] shrink-0 w-[1368px]"
            data-name="Input"
          >
            <input
              className="w-full text-sm"
              placeholder="Search help topics"
            />
          </div>
        </div>
        <div
          className="bg-white border border-[#e5e7eb] border-solid flex flex-col gap-[14px] items-start overflow-clip p-[22px] relative rounded-[12px] shrink-0 w-[1368px]"
          data-name="Frequently asked questions"
        >
          <p className="font-semibold leading-[1.32] relative shrink-0 text-[#101828] text-[16px] w-[1324px] whitespace-pre-wrap">{`How can I track my order?   −`}</p>
          <p className="font-normal leading-[1.32] relative shrink-0 text-[#667085] text-[14px] w-[1324px]">
            Contact us on WhatsApp with your order reference. Our team can
            confirm your delivery status.
          </p>
          <div
            className="bg-[#e5e7eb] h-px relative shrink-0 w-[1324px]"
            data-name="Divider"
          />
          <p className="font-semibold leading-[1.32] relative shrink-0 text-[#101828] text-[16px] w-[1324px] whitespace-pre-wrap">{`What payment methods are available?   +`}</p>
          <div
            className="bg-[#e5e7eb] h-px relative shrink-0 w-[1324px]"
            data-name="Divider"
          />
          <p className="font-semibold leading-[1.32] relative shrink-0 text-[#101828] text-[16px] w-[1324px] whitespace-pre-wrap">{`How do I request a return?   +`}</p>
          <div
            className="bg-[#e5e7eb] h-px relative shrink-0 w-[1324px]"
            data-name="Divider"
          />
          <p className="font-semibold leading-[1.32] relative shrink-0 text-[#101828] text-[16px] w-[1324px] whitespace-pre-wrap">{`Can I purchase products in bulk?   +`}</p>
          <div
            className="bg-[#e5e7eb] h-px relative shrink-0 w-[1324px]"
            data-name="Divider"
          />
          <p className="font-semibold leading-[1.32] relative shrink-0 text-[#101828] text-[16px] w-[1324px] whitespace-pre-wrap">{`How do I contact the support team?   +`}</p>
          <div
            className="bg-[#e5e7eb] h-px relative shrink-0 w-[1324px]"
            data-name="Divider"
          />
        </div>
        <div
          className="bg-[#1453d8] flex h-[44px] items-center justify-center overflow-clip relative rounded-[8px] shrink-0 w-[220px]"
          data-name="Button · Contact support"
        >
          <p className="font-semibold leading-[1.32] relative shrink-0 text-[13px] text-white whitespace-nowrap">
            Contact support
          </p>
        </div>
      </div>
      <V3FooterDesktop className="h-[448px] relative shrink-0 w-[1440px]" />
    </div>
  );
}
