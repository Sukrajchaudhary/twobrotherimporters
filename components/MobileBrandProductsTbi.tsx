import { V3HeaderMobile } from "./V3HeaderMobile";
import { V3Card2NovaXPro5G } from "./cards2";
import { V3Card2AirBudsProAnc } from "./cards2";
import { V3Card2TabPlus } from "./cards2";
import { V3Card2PulseGoSpeaker } from "./cards2";
import { V3Card2ActiveProWatch } from "./cards2";
import { V3Card2UltraBook } from "./cards2";
import { V3Card2StudioAncHeadphones } from "./cards2";
import { V3Card2ProDriveCordlessDrill } from "./cards2";
import { V3Card2SteelElectricKettle } from "./cards2";
import { V3Card2UrbanTravelBackpack } from "./cards2";
import { V3FooterMobile } from "./V3FooterMobile";
export default function MobileBrandProductsTbi() {
  return (
    <div
      className="bg-white flex flex-col items-start relative size-full"
      data-name="Mobile / Brand products · TBI"
    >
      <V3HeaderMobile className="h-[155px] relative shrink-0 w-[390px]" />
      <div
        className="bg-white flex flex-col gap-[20px] items-start p-[16px] relative shrink-0 w-[390px]"
        data-name="Main content"
      >
        <a
          tabIndex={0}
          role="link"
          onKeyDown={(e) => {
            if (e.key === "Enter" && e.currentTarget === e.target)
              e.currentTarget.click();
          }}
          className="block cursor-pointer font-normal leading-[0] relative shrink-0 text-[#667085] text-[13px] w-[358px]"
          data-route="22:3039"
        >
          <p className="leading-[normal] whitespace-pre-wrap">{`Home  ›  Brands  ›  TBI`}</p>
        </a>
        <div
          className="bg-[#0a1f42] h-[144px] relative rounded-[12px] shrink-0 w-[358px]"
          data-name="Brand collection banner"
        >
          <div
            className="absolute h-[124px] left-[222px] rounded-[8px] top-[10px] w-[126px]"
            data-name="Brand collection image"
          >
            <img
              alt=""
              className="absolute inset-0 max-w-none object-contain pointer-events-none rounded-[8px] size-full"
              src="/c15be5a51b8a9753.png"
            />
          </div>
          <p className="absolute font-extrabold leading-[normal] left-[16px] text-[31px] text-white top-[27px] w-[197px]">
            TBI
          </p>
          <p className="absolute font-semibold leading-[normal] left-[16px] text-[#f6bb23] text-[14px] top-[76px] w-[197px]">
            Imported essentials
          </p>
        </div>
        <p className="font-bold leading-[normal] relative shrink-0 text-[#101828] text-[21px] w-[358px]">
          10 products
        </p>
        <div
          className="flex gap-[12px] items-start relative shrink-0 w-[358px]"
          data-name="Product row"
        >
          <V3Card2NovaXPro5G className="h-[363px] relative shrink-0 w-[173px]" />
          <V3Card2AirBudsProAnc className="h-[363px] relative shrink-0 w-[173px]" />
        </div>
        <div
          className="flex gap-[12px] items-start relative shrink-0 w-[358px]"
          data-name="Product row"
        >
          <V3Card2TabPlus className="h-[363px] relative shrink-0 w-[173px]" />
          <V3Card2PulseGoSpeaker className="h-[363px] relative shrink-0 w-[173px]" />
        </div>
        <div
          className="flex gap-[12px] items-start relative shrink-0 w-[358px]"
          data-name="Product row"
        >
          <V3Card2ActiveProWatch className="h-[363px] relative shrink-0 w-[173px]" />
          <V3Card2UltraBook className="h-[363px] relative shrink-0 w-[173px]" />
        </div>
        <div
          className="flex gap-[12px] items-start relative shrink-0 w-[358px]"
          data-name="Product row"
        >
          <V3Card2StudioAncHeadphones className="h-[363px] relative shrink-0 w-[173px]" />
          <V3Card2ProDriveCordlessDrill className="h-[363px] relative shrink-0 w-[173px]" />
        </div>
        <div
          className="flex gap-[12px] items-start relative shrink-0 w-[358px]"
          data-name="Product row"
        >
          <V3Card2SteelElectricKettle className="h-[363px] relative shrink-0 w-[173px]" />
          <V3Card2UrbanTravelBackpack className="h-[363px] relative shrink-0 w-[173px]" />
        </div>
        <a
          tabIndex={0}
          role="link"
          onKeyDown={(e) => {
            if (e.key === "Enter" && e.currentTarget === e.target)
              e.currentTarget.click();
          }}
          className="bg-white block border border-[#e5e7eb] border-solid cursor-pointer h-[44px] relative rounded-[8px] shrink-0 w-[358px]"
          data-route="22:3039"
          data-name="Back to all brands"
        >
          <p className="-translate-x-1/2 absolute font-semibold leading-[normal] left-[178px] text-[#1453d8] text-[14px] text-center top-[12.5px] w-[350px] whitespace-pre-wrap">{`‹  All brands`}</p>
        </a>
      </div>
      <V3FooterMobile className="h-[702px] relative shrink-0 w-[390px]" />
    </div>
  );
}
