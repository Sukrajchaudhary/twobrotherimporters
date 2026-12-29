import { V3HeaderDesktop } from "./V3HeaderDesktop";
import { V3Card4NovaXPro5G } from "./cards4";
import { V3Card4AirBudsProAnc } from "./cards4";
import { V3Card4TabPlus } from "./cards4";
import { V3Card4PulseGoSpeaker } from "./cards4";
import { V3Card4ActiveProWatch } from "./cards4";
import { V3Card4UltraBook } from "./cards4";
import { V3Card4StudioAncHeadphones } from "./cards4";
import { V3Card4ProDriveCordlessDrill } from "./cards4";
import { V3Card4SteelElectricKettle } from "./cards4";
import { V3Card4UrbanTravelBackpack } from "./cards4";
import { V3FooterDesktop } from "./V3FooterDesktop";
export default function DesktopBrandProductsTbi() {
  return (
    <div
      className="bg-white flex flex-col items-start relative size-full"
      data-name="Desktop / Brand products · TBI"
    >
      <V3HeaderDesktop className="h-[127px] relative shrink-0 w-[1440px]" />
      <div
        className="bg-white flex flex-col gap-[26px] items-start p-[36px] relative shrink-0 w-[1440px]"
        data-name="Main content"
      >
        <a
          tabIndex={0}
          role="link"
          onKeyDown={(e) => {
            if (e.key === "Enter" && e.currentTarget === e.target)
              e.currentTarget.click();
          }}
          className="block cursor-pointer font-normal leading-[0] relative shrink-0 text-[#667085] text-[13px] w-[1368px]"
          data-route="22:1861"
        >
          <p className="leading-[normal] whitespace-pre-wrap">{`Home  ›  Brands  ›  TBI`}</p>
        </a>
        <div
          className="bg-[#0a1f42] h-[200px] relative rounded-[12px] shrink-0 w-[1368px]"
          data-name="Brand collection banner"
        >
          <div
            className="absolute h-[180px] left-[1008px] rounded-[8px] top-[10px] w-[350px]"
            data-name="Brand collection image"
          >
            <img
              alt=""
              className="absolute inset-0 max-w-none object-contain pointer-events-none rounded-[8px] size-full"
              src="/c15be5a51b8a9753.png"
            />
          </div>
          <p className="absolute font-extrabold leading-[normal] left-[28px] text-[44px] text-white top-[38px] w-[740px]">
            TBI
          </p>
          <p className="absolute font-semibold leading-[normal] left-[28px] text-[#f6bb23] text-[20px] top-[104px] w-[740px]">
            Imported essentials
          </p>
        </div>
        <p className="font-bold leading-[normal] relative shrink-0 text-[#101828] text-[26px] w-[1368px]">
          10 products
        </p>
        <div
          className="flex gap-[14px] items-start relative shrink-0 w-[1368px]"
          data-name="Product row"
        >
          <V3Card4NovaXPro5G className="h-[408px] relative shrink-0 w-[262px]" />
          <V3Card4AirBudsProAnc className="h-[408px] relative shrink-0 w-[262px]" />
          <V3Card4TabPlus className="h-[408px] relative shrink-0 w-[262px]" />
          <V3Card4PulseGoSpeaker className="h-[408px] relative shrink-0 w-[262px]" />
          <V3Card4ActiveProWatch className="h-[408px] relative shrink-0 w-[262px]" />
        </div>
        <div
          className="flex gap-[14px] items-start relative shrink-0 w-[1368px]"
          data-name="Product row"
        >
          <V3Card4UltraBook className="h-[408px] relative shrink-0 w-[262px]" />
          <V3Card4StudioAncHeadphones className="h-[408px] relative shrink-0 w-[262px]" />
          <V3Card4ProDriveCordlessDrill className="h-[408px] relative shrink-0 w-[262px]" />
          <V3Card4SteelElectricKettle className="h-[408px] relative shrink-0 w-[262px]" />
          <V3Card4UrbanTravelBackpack className="h-[408px] relative shrink-0 w-[262px]" />
        </div>
        <a
          tabIndex={0}
          role="link"
          onKeyDown={(e) => {
            if (e.key === "Enter" && e.currentTarget === e.target)
              e.currentTarget.click();
          }}
          className="bg-white block border border-[#e5e7eb] border-solid cursor-pointer h-[44px] relative rounded-[8px] shrink-0 w-[180px]"
          data-route="22:1861"
          data-name="Back to all brands"
        >
          <p className="-translate-x-1/2 absolute font-semibold leading-[normal] left-[89px] text-[#1453d8] text-[14px] text-center top-[12.5px] w-[172px] whitespace-pre-wrap">{`‹  All brands`}</p>
        </a>
      </div>
      <V3FooterDesktop className="h-[448px] relative shrink-0 w-[1440px]" />
    </div>
  );
}
