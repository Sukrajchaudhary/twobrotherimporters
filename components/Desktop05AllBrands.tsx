import { V3HeaderDesktop } from "./V3HeaderDesktop";
import { V3FooterDesktop } from "./V3FooterDesktop";
export default function Desktop05AllBrands() {
  return (
    <div
      className="bg-white flex flex-col items-start relative size-full"
      data-name="Desktop / 05 · All brands"
    >
      <V3HeaderDesktop className="h-[127px] relative shrink-0 w-[1440px]" />
      <div
        className="bg-white flex flex-col gap-[28px] items-start overflow-clip px-[36px] py-[28px] relative shrink-0 w-[1440px]"
        data-name="Main content"
      >
        <p className="font-medium leading-[1.32] relative shrink-0 text-[#667085] text-[13px] w-[1368px] whitespace-pre-wrap">{`Home  ›  Brands`}</p>
        <p className="font-bold leading-[1.32] relative shrink-0 text-[#101828] text-[34px] whitespace-nowrap">
          Shop by Brand
        </p>
        <div
          className="flex flex-col items-start overflow-clip relative shrink-0 w-[1368px]"
          data-name="Field ·"
        >
          <div
            className="bg-white border border-[#e5e7eb] border-solid flex items-center overflow-clip p-[13px] relative rounded-[8px] shrink-0 w-[1368px]"
            data-name="Input"
          >
            <input className="w-full text-sm" placeholder="Search brands" />
          </div>
        </div>
        <div
          className="cursor-pointer flex flex-col gap-[12px] items-start relative shrink-0 w-[1368px]"
          data-name="Featured brand grid"
        >
          <div
            className="flex gap-[12px] items-start relative shrink-0 w-[1368px]"
            data-name="Brand row"
          >
            <a
              tabIndex={0}
              role="link"
              onKeyDown={(e) => {
                if (e.key === "Enter" && e.currentTarget === e.target)
                  e.currentTarget.click();
              }}
              className="bg-white block border border-[#dde4ef] border-solid h-[158px] relative rounded-[12px] shrink-0 w-[264px]"
              data-route="36:6182"
              data-name="Brand · TBI"
            >
              <div
                className="absolute bg-[#f3f6fa] h-[113px] left-[6px] rounded-[8px] top-[6px] w-[250px]"
                data-name="Brand mark background"
              >
                <div
                  className="absolute h-[51px] left-[92px] top-[8px] w-[66px]"
                  data-name="TBI crest"
                >
                  <img
                    alt=""
                    className="absolute inset-0 max-w-none object-contain pointer-events-none size-full"
                    src="/c15be5a51b8a9753.png"
                  />
                </div>
              </div>
              <p className="-translate-x-1/2 absolute font-medium leading-[normal] left-[131px] text-[#667085] text-[13px] text-center top-[129px] w-[252px]">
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
              className="bg-white block border border-[#dde4ef] border-solid h-[158px] relative rounded-[12px] shrink-0 w-[264px]"
              data-route="36:6434"
              data-name="Brand · NOVA"
            >
              <div
                className="absolute bg-[#f3f6fa] h-[113px] left-[6px] rounded-[8px] top-[6px] w-[250px]"
                data-name="Brand mark background"
              >
                <p className="-translate-x-1/2 absolute font-extrabold leading-[normal] left-[125px] text-[#1754cc] text-[26px] text-center top-[41px] w-[242px]">
                  NOVA
                </p>
              </div>
              <p className="-translate-x-1/2 absolute font-medium leading-[normal] left-[131px] text-[#667085] text-[13px] text-center top-[129px] w-[252px]">
                Mobile
              </p>
            </a>
            <a
              tabIndex={0}
              role="link"
              onKeyDown={(e) => {
                if (e.key === "Enter" && e.currentTarget === e.target)
                  e.currentTarget.click();
              }}
              className="bg-white block border border-[#dde4ef] border-solid h-[158px] relative rounded-[12px] shrink-0 w-[264px]"
              data-route="36:6532"
              data-name="Brand · PULSE"
            >
              <div
                className="absolute bg-[#f3f6fa] h-[113px] left-[6px] rounded-[8px] top-[6px] w-[250px]"
                data-name="Brand mark background"
              >
                <p className="-translate-x-1/2 absolute font-extrabold leading-[normal] left-[125px] text-[#087b75] text-[26px] text-center top-[41px] w-[242px]">
                  PULSE
                </p>
              </div>
              <p className="-translate-x-1/2 absolute font-medium leading-[normal] left-[131px] text-[#667085] text-[13px] text-center top-[129px] w-[252px]">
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
              className="bg-white block border border-[#dde4ef] border-solid h-[158px] relative rounded-[12px] shrink-0 w-[264px]"
              data-route="36:6630"
              data-name="Brand · ACTIVE"
            >
              <div
                className="absolute bg-[#f3f6fa] h-[113px] left-[6px] rounded-[8px] top-[6px] w-[250px]"
                data-name="Brand mark background"
              >
                <p className="-translate-x-1/2 absolute font-extrabold leading-[normal] left-[125px] text-[#273b62] text-[26px] text-center top-[41px] w-[242px]">
                  ACTIVE
                </p>
              </div>
              <p className="-translate-x-1/2 absolute font-medium leading-[normal] left-[131px] text-[#667085] text-[13px] text-center top-[129px] w-[252px]">
                Wearables
              </p>
            </a>
            <a
              tabIndex={0}
              role="link"
              onKeyDown={(e) => {
                if (e.key === "Enter" && e.currentTarget === e.target)
                  e.currentTarget.click();
              }}
              className="bg-white block border border-[#dde4ef] border-solid h-[158px] relative rounded-[12px] shrink-0 w-[264px]"
              data-route="36:6728"
              data-name="Brand · STUDIO"
            >
              <div
                className="absolute bg-[#f3f6fa] h-[113px] left-[6px] rounded-[8px] top-[6px] w-[250px]"
                data-name="Brand mark background"
              >
                <p className="-translate-x-1/2 absolute font-extrabold leading-[normal] left-[125px] text-[#452d72] text-[26px] text-center top-[41px] w-[242px]">
                  STUDIO
                </p>
              </div>
              <p className="-translate-x-1/2 absolute font-medium leading-[normal] left-[131px] text-[#667085] text-[13px] text-center top-[129px] w-[252px]">
                Audio
              </p>
            </a>
          </div>
          <div
            className="flex gap-[12px] items-start relative shrink-0 w-[1368px]"
            data-name="Brand row"
          >
            <a
              tabIndex={0}
              role="link"
              onKeyDown={(e) => {
                if (e.key === "Enter" && e.currentTarget === e.target)
                  e.currentTarget.click();
              }}
              className="bg-white block border border-[#dde4ef] border-solid h-[158px] relative rounded-[12px] shrink-0 w-[264px]"
              data-route="36:6826"
              data-name="Brand · PRODRIVE"
            >
              <div
                className="absolute bg-[#f3f6fa] h-[113px] left-[6px] rounded-[8px] top-[6px] w-[250px]"
                data-name="Brand mark background"
              >
                <p className="-translate-x-1/2 absolute font-extrabold leading-[normal] left-[125px] text-[#b16a09] text-[26px] text-center top-[41px] w-[242px]">
                  PRODRIVE
                </p>
              </div>
              <p className="-translate-x-1/2 absolute font-medium leading-[normal] left-[131px] text-[#667085] text-[13px] text-center top-[129px] w-[252px]">
                Tools
              </p>
            </a>
            <a
              tabIndex={0}
              role="link"
              onKeyDown={(e) => {
                if (e.key === "Enter" && e.currentTarget === e.target)
                  e.currentTarget.click();
              }}
              className="bg-white block border border-[#dde4ef] border-solid h-[158px] relative rounded-[12px] shrink-0 w-[264px]"
              data-route="36:6924"
              data-name="Brand · ULTRA"
            >
              <div
                className="absolute bg-[#f3f6fa] h-[113px] left-[6px] rounded-[8px] top-[6px] w-[250px]"
                data-name="Brand mark background"
              >
                <p className="-translate-x-1/2 absolute font-extrabold leading-[normal] left-[125px] text-[#192d52] text-[26px] text-center top-[41px] w-[242px]">
                  ULTRA
                </p>
              </div>
              <p className="-translate-x-1/2 absolute font-medium leading-[normal] left-[131px] text-[#667085] text-[13px] text-center top-[129px] w-[252px]">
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
              className="bg-white block border border-[#dde4ef] border-solid h-[158px] relative rounded-[12px] shrink-0 w-[264px]"
              data-route="36:7022"
              data-name="Brand · URBAN"
            >
              <div
                className="absolute bg-[#f3f6fa] h-[113px] left-[6px] rounded-[8px] top-[6px] w-[250px]"
                data-name="Brand mark background"
              >
                <p className="-translate-x-1/2 absolute font-extrabold leading-[normal] left-[125px] text-[#8c5e32] text-[26px] text-center top-[41px] w-[242px]">
                  URBAN
                </p>
              </div>
              <p className="-translate-x-1/2 absolute font-medium leading-[normal] left-[131px] text-[#667085] text-[13px] text-center top-[129px] w-[252px]">
                Lifestyle
              </p>
            </a>
            <a
              tabIndex={0}
              role="link"
              onKeyDown={(e) => {
                if (e.key === "Enter" && e.currentTarget === e.target)
                  e.currentTarget.click();
              }}
              className="bg-white block border border-[#dde4ef] border-solid h-[158px] relative rounded-[12px] shrink-0 w-[264px]"
              data-route="36:7120"
              data-name="Brand · TAB PLUS"
            >
              <div
                className="absolute bg-[#f3f6fa] h-[113px] left-[6px] rounded-[8px] top-[6px] w-[250px]"
                data-name="Brand mark background"
              >
                <p className="-translate-x-1/2 absolute font-extrabold leading-[normal] left-[125px] text-[#3453a2] text-[26px] text-center top-[41px] w-[242px]">
                  TAB PLUS
                </p>
              </div>
              <p className="-translate-x-1/2 absolute font-medium leading-[normal] left-[131px] text-[#667085] text-[13px] text-center top-[129px] w-[252px]">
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
              className="bg-white block border border-[#dde4ef] border-solid h-[158px] relative rounded-[12px] shrink-0 w-[264px]"
              data-route="36:7217"
              data-name="Brand · STEEL"
            >
              <div
                className="absolute bg-[#f3f6fa] h-[113px] left-[6px] rounded-[8px] top-[6px] w-[250px]"
                data-name="Brand mark background"
              >
                <p className="-translate-x-1/2 absolute font-extrabold leading-[normal] left-[125px] text-[#526d79] text-[26px] text-center top-[41px] w-[242px]">
                  STEEL
                </p>
              </div>
              <p className="-translate-x-1/2 absolute font-medium leading-[normal] left-[131px] text-[#667085] text-[13px] text-center top-[129px] w-[252px]">
                Home
              </p>
            </a>
          </div>
        </div>
      </div>
      <V3FooterDesktop className="h-[448px] relative shrink-0 w-[1440px]" />
    </div>
  );
}
