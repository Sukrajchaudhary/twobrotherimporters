import { ProductDetail } from "./ProductDetail";
import { V3HeaderDesktop } from "./V3HeaderDesktop";
import { V3Card6NovaXPro5G } from "./cards6";
import { V3Card6AirBudsProAnc } from "./cards6";
import { V3Card6TabPlus } from "./cards6";
import { V3Card6ActiveProWatch } from "./cards6";
import { V3Card6UltraBook } from "./cards6";
import { V3Card6StudioAncHeadphones } from "./cards6";
import { V3FooterDesktop } from "./V3FooterDesktop";
export default function DesktopProductDetailPulseGoSpeaker() {
  return (
    <div
      className="bg-white flex flex-col items-start relative size-full"
      data-name="Desktop / Product detail · PulseGo Speaker"
    >
      <V3HeaderDesktop className="h-[127px] relative shrink-0 w-[1440px]" />
      <div
        className="bg-white flex flex-col gap-[28px] items-start p-[36px] relative shrink-0 w-[1440px]"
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
          data-route="22:1336"
        >
          <p className="leading-[normal] whitespace-pre-wrap">{`Home  ›  Products  ›  PulseGo Speaker`}</p>
        </a>
        <ProductDetail
          productId="PulseGoSpeaker"
          brand="TBI AUDIO"
          variant="Bluetooth speaker"
          orderUrl="https://wa.me/9779741660157?text=Hello%202%20Brothers%20Importers!%20I%20would%20like%20to%20order%3A%0APulseGo%20Speaker%20(Bluetooth%20speaker)%0AQuantity%3A%201%0APrice%3A%20Rs.%205%2C999%0APlease%20confirm%20availability%20and%20delivery."
        />
        <div
          className="bg-[#f7f8fa] flex flex-col gap-[10px] items-start leading-[normal] p-[18px] relative rounded-[12px] shrink-0 w-[1368px]"
          data-name="Product overview"
        >
          <p className="font-bold relative shrink-0 text-[#101828] text-[23px] w-[1332px]">
            Product details
          </p>
          <p className="font-medium relative shrink-0 text-[#101828] text-[16px] w-[1332px]">
            PulseGo Speaker
          </p>
          <p className="font-normal relative shrink-0 text-[#667085] text-[14px] w-[1332px]">
            Bluetooth speaker. Contact our team to confirm the full
            specifications, warranty and availability before ordering.
          </p>
        </div>
        <p className="font-bold leading-[normal] relative shrink-0 text-[#101828] text-[26px] w-[1368px]">
          Related products
        </p>
        <div
          className="flex gap-[12px] items-start relative shrink-0 w-[1368px]"
          data-name="Related products"
        >
          <V3Card6NovaXPro5G className="h-[408px] relative shrink-0 w-[218px]" />
          <V3Card6AirBudsProAnc className="h-[408px] relative shrink-0 w-[218px]" />
          <V3Card6TabPlus className="h-[408px] relative shrink-0 w-[218px]" />
          <V3Card6ActiveProWatch className="h-[408px] relative shrink-0 w-[218px]" />
          <V3Card6UltraBook className="h-[408px] relative shrink-0 w-[218px]" />
          <V3Card6StudioAncHeadphones className="h-[408px] relative shrink-0 w-[218px]" />
        </div>
      </div>
      <V3FooterDesktop className="h-[448px] relative shrink-0 w-[1440px]" />
    </div>
  );
}
