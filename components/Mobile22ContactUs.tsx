import { StoreLocation } from "./StoreLocation";
import { V3HeaderMobile } from "./V3HeaderMobile";
import { V3FooterMobile } from "./V3FooterMobile";
export default function Mobile22ContactUs() {
  return (
    <div
      className="bg-white flex flex-col items-start relative size-full"
      data-name="Mobile / 22 · Contact us"
    >
      <V3HeaderMobile className="h-[155px] relative shrink-0 w-[390px]" />
      <div
        className="bg-white flex flex-col gap-[24px] items-start overflow-clip px-[16px] py-[20px] relative shrink-0 w-[390px]"
        data-name="Main content"
      >
        <p className="font-medium leading-[1.32] relative shrink-0 text-[#667085] text-[11px] w-[358px] whitespace-pre-wrap">{`Home  ›  Contact Us`}</p>
        <p className="font-bold leading-[1.32] relative shrink-0 text-[#101828] text-[25px] w-[358px]">
          Contact Us
        </p>
        <p className="font-normal leading-[1.32] relative shrink-0 text-[#667085] text-[14px] w-[358px]">
          Have a question about an order, product or trade service?
        </p>
        <div
          className="flex flex-col gap-[20px] items-start overflow-clip relative shrink-0 w-[358px]"
          data-name="Contact layout"
        >
          <div
            className="bg-white border border-[#e5e7eb] border-solid flex flex-col gap-[16px] items-start overflow-clip p-[24px] relative rounded-[12px] shrink-0 w-[358px]"
            data-name="Contact information"
          >
            <p className="font-bold leading-[1.32] relative shrink-0 text-[#101828] text-[24px] whitespace-nowrap">
              Get in touch
            </p>
            <p className="font-bold leading-[1.32] relative shrink-0 text-[#101828] text-[14px] whitespace-nowrap">
              Store location
            </p>
            <StoreLocation />
            <p className="font-bold leading-[1.32] relative shrink-0 text-[#101828] text-[14px] whitespace-nowrap">
              Customer service
            </p>
            <a
              className="block cursor-pointer font-normal leading-[0] relative shrink-0 text-[#087b54] text-[14px] w-[310px]"
              href="https://wa.me/9779741660157?text=Hello%202%20Brothers%20Importers!%20I%20would%20like%20assistance."
              target="_blank"
            >
              <p className="leading-[1.32]">WhatsApp: +977 9741660157</p>
            </a>
            <p className="font-bold leading-[1.32] relative shrink-0 text-[#101828] text-[14px] whitespace-nowrap">
              Business inquiries
            </p>
            <p className="font-normal leading-[1.32] relative shrink-0 text-[#667085] text-[14px] w-[310px]">
              Import/export, wholesale and product sourcing.
            </p>
          </div>
          <div
            className="bg-white border border-[#e5e7eb] border-solid flex flex-col gap-[16px] items-start overflow-clip p-[24px] relative rounded-[12px] shrink-0 w-[358px]"
            data-name="Contact form"
          >
            <div
              className="flex flex-col gap-[6px] items-start overflow-clip relative shrink-0 w-[310px]"
              data-name="Field · Full name"
            >
              <p className="font-medium leading-[1.32] relative shrink-0 text-[#101828] text-[13px] whitespace-nowrap">
                Full name
              </p>
              <div
                className="bg-white border border-[#e5e7eb] border-solid flex items-center overflow-clip p-[13px] relative rounded-[8px] shrink-0 w-[310px]"
                data-name="Input"
              >
                <input className="w-full text-sm" placeholder="Your name" />
              </div>
            </div>
            <div
              className="flex flex-col gap-[6px] items-start overflow-clip relative shrink-0 w-[310px]"
              data-name="Field · Email address"
            >
              <p className="font-medium leading-[1.32] relative shrink-0 text-[#101828] text-[13px] whitespace-nowrap">
                Email address
              </p>
              <div
                className="bg-white border border-[#e5e7eb] border-solid flex items-center overflow-clip p-[13px] relative rounded-[8px] shrink-0 w-[310px]"
                data-name="Input"
              >
                <input className="w-full text-sm" placeholder="Email" />
              </div>
            </div>
            <div
              className="flex flex-col gap-[6px] items-start overflow-clip relative shrink-0 w-[310px]"
              data-name="Field · Phone number"
            >
              <p className="font-medium leading-[1.32] relative shrink-0 text-[#101828] text-[13px] whitespace-nowrap">
                Phone number
              </p>
              <div
                className="bg-white border border-[#e5e7eb] border-solid flex items-center overflow-clip p-[13px] relative rounded-[8px] shrink-0 w-[310px]"
                data-name="Input"
              >
                <input className="w-full text-sm" placeholder="Phone" />
              </div>
            </div>
            <div
              className="flex flex-col gap-[6px] items-start overflow-clip relative shrink-0 w-[310px]"
              data-name="Field · Subject"
            >
              <p className="font-medium leading-[1.32] relative shrink-0 text-[#101828] text-[13px] whitespace-nowrap">
                Subject
              </p>
              <div
                className="bg-white border border-[#e5e7eb] border-solid flex items-center overflow-clip p-[13px] relative rounded-[8px] shrink-0 w-[310px]"
                data-name="Input"
              >
                <input
                  className="w-full text-sm"
                  placeholder="How can we help?"
                />
              </div>
            </div>
            <div
              className="flex flex-col gap-[6px] items-start overflow-clip relative shrink-0 w-[310px]"
              data-name="Field · Message"
            >
              <p className="font-medium leading-[1.32] relative shrink-0 text-[#101828] text-[13px] whitespace-nowrap">
                Message
              </p>
              <div
                className="bg-white border border-[#e5e7eb] border-solid flex items-center overflow-clip p-[13px] relative rounded-[8px] shrink-0 w-[310px]"
                data-name="Input"
              >
                <input
                  className="w-full text-sm"
                  placeholder="Write your message"
                />
              </div>
            </div>
            <div
              className="bg-[#1453d8] flex h-[46px] items-center justify-center overflow-clip relative rounded-[8px] shrink-0 w-[310px]"
              data-name="Button · Send message"
            >
              <p className="font-semibold leading-[1.32] relative shrink-0 text-[13px] text-white whitespace-nowrap">
                Send message
              </p>
            </div>
          </div>
        </div>
      </div>
      <V3FooterMobile className="h-[702px] relative shrink-0 w-[390px]" />
    </div>
  );
}
