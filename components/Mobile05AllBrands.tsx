import { V3HeaderMobile } from "./V3HeaderMobile";
import { V3FooterMobile } from "./V3FooterMobile";
export default function Mobile05AllBrands() {
  return (
    <div
      className="bg-white flex flex-col items-start relative size-full"
      data-name="Mobile / 05 · All brands"
    >
      <V3HeaderMobile className="h-[155px] relative shrink-0 w-[390px]" />
      <div
        className="bg-white flex flex-col gap-[28px] items-start overflow-clip px-[16px] py-[20px] relative shrink-0 w-[390px]"
        data-name="Main content"
      >
        <p className="font-medium leading-[1.32] relative shrink-0 text-[#667085] text-[11px] w-[358px] whitespace-pre-wrap">{`Home  ›  Brands`}</p>
        <p className="font-bold leading-[1.32] relative shrink-0 text-[#101828] text-[25px] whitespace-nowrap">
          Shop by Brand
        </p>
        <div
          className="flex flex-col items-start overflow-clip relative shrink-0 w-[358px]"
          data-name="Field ·"
        >
          <div
            className="bg-white border border-[#e5e7eb] border-solid flex items-center overflow-clip p-[13px] relative rounded-[8px] shrink-0 w-[358px]"
            data-name="Input"
          >
            <input className="w-full text-sm" placeholder="Search brands" />
          </div>
        </div>
        <div
          className="cursor-pointer flex flex-col gap-[8px] items-start relative shrink-0 w-[358px]"
          data-name="Featured brand grid"
        >
          <div
            className="flex gap-[8px] items-start relative shrink-0 w-[358px]"
            data-name="Brand row"
          >
            <a
              tabIndex={0}
              role="link"
              onKeyDown={(e) => {
                if (e.key === "Enter" && e.currentTarget === e.target)
                  e.currentTarget.click();
              }}
              className="bg-white block border border-[#dde4ef] border-solid h-[158px] relative rounded-[12px] shrink-0 w-[175px]"
              data-route="36:7314"
              data-name="Brand · TBI"
            >
              <div
                className="absolute bg-[#f3f6fa] h-[113px] left-[6px] rounded-[8px] top-[6px] w-[161px]"
                data-name="Brand mark background"
              >
                <div
                  className="absolute h-[51px] left-[47.5px] top-[8px] w-[66px]"
                  data-name="TBI crest"
                >
                  <img
                    alt=""
                    className="absolute inset-0 max-w-none object-contain pointer-events-none size-full"
                    src="/c15be5a51b8a9753.png"
                  />
                </div>
              </div>
              <p className="-translate-x-1/2 absolute font-medium leading-[normal] left-[86.5px] text-[#667085] text-[11px] text-center top-[129px] w-[163px]">
                Imported essentials
              </p>
            </a>
            <a
              tabIndex={0}
              role="link"
              onKeyDown={(e) => {
                if (e.key === "Enter" && e.currentTarget === e.target)
                  e.currentTarget.click();
              }}
              className="bg-white block border border-[#dde4ef] border-solid h-[158px] relative rounded-[12px] shrink-0 w-[175px]"
              data-route="36:7564"
              data-name="Brand · NOVA"
            >
              <div
                className="absolute bg-[#f3f6fa] h-[113px] left-[6px] rounded-[8px] top-[6px] w-[161px]"
                data-name="Brand mark background"
              >
                <p className="-translate-x-1/2 absolute font-extrabold leading-[normal] left-[80.5px] text-[#1754cc] text-[17px] text-center top-[46px] w-[153px]">
                  NOVA
                </p>
              </div>
              <p className="-translate-x-1/2 absolute font-medium leading-[normal] left-[86.5px] text-[#667085] text-[11px] text-center top-[129px] w-[163px]">
                Mobile
              </p>
            </a>
          </div>
          <div
            className="flex gap-[8px] items-start relative shrink-0 w-[358px]"
            data-name="Brand row"
          >
            <a
              tabIndex={0}
              role="link"
              onKeyDown={(e) => {
                if (e.key === "Enter" && e.currentTarget === e.target)
                  e.currentTarget.click();
              }}
              className="bg-white block border border-[#dde4ef] border-solid h-[158px] relative rounded-[12px] shrink-0 w-[175px]"
              data-route="36:7657"
              data-name="Brand · PULSE"
            >
              <div
                className="absolute bg-[#f3f6fa] h-[113px] left-[6px] rounded-[8px] top-[6px] w-[161px]"
                data-name="Brand mark background"
              >
                <p className="-translate-x-1/2 absolute font-extrabold leading-[normal] left-[80.5px] text-[#087b75] text-[17px] text-center top-[46px] w-[153px]">
                  PULSE
                </p>
              </div>
              <p className="-translate-x-1/2 absolute font-medium leading-[normal] left-[86.5px] text-[#667085] text-[11px] text-center top-[129px] w-[163px]">
                Audio
              </p>
            </a>
            <a
              tabIndex={0}
              role="link"
              onKeyDown={(e) => {
                if (e.key === "Enter" && e.currentTarget === e.target)
                  e.currentTarget.click();
              }}
              className="bg-white block border border-[#dde4ef] border-solid h-[158px] relative rounded-[12px] shrink-0 w-[175px]"
              data-route="36:7750"
              data-name="Brand · ACTIVE"
            >
              <div
                className="absolute bg-[#f3f6fa] h-[113px] left-[6px] rounded-[8px] top-[6px] w-[161px]"
                data-name="Brand mark background"
              >
                <p className="-translate-x-1/2 absolute font-extrabold leading-[normal] left-[80.5px] text-[#273b62] text-[17px] text-center top-[46px] w-[153px]">
                  ACTIVE
                </p>
              </div>
              <p className="-translate-x-1/2 absolute font-medium leading-[normal] left-[86.5px] text-[#667085] text-[11px] text-center top-[129px] w-[163px]">
                Wearables
              </p>
            </a>
          </div>
          <div
            className="flex gap-[8px] items-start relative shrink-0 w-[358px]"
            data-name="Brand row"
          >
            <a
              tabIndex={0}
              role="link"
              onKeyDown={(e) => {
                if (e.key === "Enter" && e.currentTarget === e.target)
                  e.currentTarget.click();
              }}
              className="bg-white block border border-[#dde4ef] border-solid h-[158px] relative rounded-[12px] shrink-0 w-[175px]"
              data-route="36:7843"
              data-name="Brand · STUDIO"
            >
              <div
                className="absolute bg-[#f3f6fa] h-[113px] left-[6px] rounded-[8px] top-[6px] w-[161px]"
                data-name="Brand mark background"
              >
                <p className="-translate-x-1/2 absolute font-extrabold leading-[normal] left-[80.5px] text-[#452d72] text-[17px] text-center top-[46px] w-[153px]">
                  STUDIO
                </p>
              </div>
              <p className="-translate-x-1/2 absolute font-medium leading-[normal] left-[86.5px] text-[#667085] text-[11px] text-center top-[129px] w-[163px]">
                Audio
              </p>
            </a>
            <a
              tabIndex={0}
              role="link"
              onKeyDown={(e) => {
                if (e.key === "Enter" && e.currentTarget === e.target)
                  e.currentTarget.click();
              }}
              className="bg-white block border border-[#dde4ef] border-solid h-[158px] relative rounded-[12px] shrink-0 w-[175px]"
              data-route="36:7936"
              data-name="Brand · PRODRIVE"
            >
              <div
                className="absolute bg-[#f3f6fa] h-[113px] left-[6px] rounded-[8px] top-[6px] w-[161px]"
                data-name="Brand mark background"
              >
                <p className="-translate-x-1/2 absolute font-extrabold leading-[normal] left-[80.5px] text-[#b16a09] text-[14px] text-center top-[48px] w-[153px]">
                  PRODRIVE
                </p>
              </div>
              <p className="-translate-x-1/2 absolute font-medium leading-[normal] left-[86.5px] text-[#667085] text-[11px] text-center top-[129px] w-[163px]">
                Tools
              </p>
            </a>
          </div>
          <div
            className="flex gap-[8px] items-start relative shrink-0 w-[358px]"
            data-name="Brand row"
          >
            <a
              tabIndex={0}
              role="link"
              onKeyDown={(e) => {
                if (e.key === "Enter" && e.currentTarget === e.target)
                  e.currentTarget.click();
              }}
              className="bg-white block border border-[#dde4ef] border-solid h-[158px] relative rounded-[12px] shrink-0 w-[175px]"
              data-route="36:8029"
              data-name="Brand · ULTRA"
            >
              <div
                className="absolute bg-[#f3f6fa] h-[113px] left-[6px] rounded-[8px] top-[6px] w-[161px]"
                data-name="Brand mark background"
              >
                <p className="-translate-x-1/2 absolute font-extrabold leading-[normal] left-[80.5px] text-[#192d52] text-[17px] text-center top-[46px] w-[153px]">
                  ULTRA
                </p>
              </div>
              <p className="-translate-x-1/2 absolute font-medium leading-[normal] left-[86.5px] text-[#667085] text-[11px] text-center top-[129px] w-[163px]">
                Computing
              </p>
            </a>
            <a
              tabIndex={0}
              role="link"
              onKeyDown={(e) => {
                if (e.key === "Enter" && e.currentTarget === e.target)
                  e.currentTarget.click();
              }}
              className="bg-white block border border-[#dde4ef] border-solid h-[158px] relative rounded-[12px] shrink-0 w-[175px]"
              data-route="36:8122"
              data-name="Brand · URBAN"
            >
              <div
                className="absolute bg-[#f3f6fa] h-[113px] left-[6px] rounded-[8px] top-[6px] w-[161px]"
                data-name="Brand mark background"
              >
                <p className="-translate-x-1/2 absolute font-extrabold leading-[normal] left-[80.5px] text-[#8c5e32] text-[17px] text-center top-[46px] w-[153px]">
                  URBAN
                </p>
              </div>
              <p className="-translate-x-1/2 absolute font-medium leading-[normal] left-[86.5px] text-[#667085] text-[11px] text-center top-[129px] w-[163px]">
                Lifestyle
              </p>
            </a>
          </div>
          <div
            className="flex gap-[8px] items-start relative shrink-0 w-[358px]"
            data-name="Brand row"
          >
            <a
              tabIndex={0}
              role="link"
              onKeyDown={(e) => {
                if (e.key === "Enter" && e.currentTarget === e.target)
                  e.currentTarget.click();
              }}
              className="bg-white block border border-[#dde4ef] border-solid h-[158px] relative rounded-[12px] shrink-0 w-[175px]"
              data-route="36:8215"
              data-name="Brand · TAB PLUS"
            >
              <div
                className="absolute bg-[#f3f6fa] h-[113px] left-[6px] rounded-[8px] top-[6px] w-[161px]"
                data-name="Brand mark background"
              >
                <p className="-translate-x-1/2 absolute font-extrabold leading-[normal] left-[80.5px] text-[#3453a2] text-[14px] text-center top-[48px] w-[153px]">
                  TAB PLUS
                </p>
              </div>
              <p className="-translate-x-1/2 absolute font-medium leading-[normal] left-[86.5px] text-[#667085] text-[11px] text-center top-[129px] w-[163px]">
                Tablets
              </p>
            </a>
            <a
              tabIndex={0}
              role="link"
              onKeyDown={(e) => {
                if (e.key === "Enter" && e.currentTarget === e.target)
                  e.currentTarget.click();
              }}
              className="bg-white block border border-[#dde4ef] border-solid h-[158px] relative rounded-[12px] shrink-0 w-[175px]"
              data-route="36:8307"
              data-name="Brand · STEEL"
            >
              <div
                className="absolute bg-[#f3f6fa] h-[113px] left-[6px] rounded-[8px] top-[6px] w-[161px]"
                data-name="Brand mark background"
              >
                <p className="-translate-x-1/2 absolute font-extrabold leading-[normal] left-[80.5px] text-[#526d79] text-[17px] text-center top-[46px] w-[153px]">
                  STEEL
                </p>
              </div>
              <p className="-translate-x-1/2 absolute font-medium leading-[normal] left-[86.5px] text-[#667085] text-[11px] text-center top-[129px] w-[163px]">
                Home
              </p>
            </a>
          </div>
        </div>
      </div>
      <V3FooterMobile className="h-[702px] relative shrink-0 w-[390px]" />
    </div>
  );
}
