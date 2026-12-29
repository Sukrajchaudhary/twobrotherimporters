import { ProductDetail } from "./ProductDetail";
import { V3HeaderMobile } from "./V3HeaderMobile";
import { V3Card2NovaXPro5G } from "./cards2";
import { V3Card2AirBudsProAnc } from "./cards2";
import { V3FooterMobile } from "./V3FooterMobile";
export default function MobileProductDetailStudioAncHeadphones() {
  return (
    <div
      className="bg-white flex flex-col items-start relative size-full"
      data-name="Mobile / Product detail · Studio ANC Headphones"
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
          data-route="22:2632"
        >
          <p className="leading-[normal] whitespace-pre-wrap">{`Home  ›  Products  ›  Studio ANC Headphones`}</p>
        </a>
        <ProductDetail
          productId="StudioAncHeadphones"
          brand="TBI AUDIO"
          variant="Wireless headphones"
          orderUrl="https://wa.me/9779741660157?text=Hello%202%20Brothers%20Importers!%20I%20would%20like%20to%20order%3A%0AStudio%20ANC%20Headphones%20(Wireless%20headphones)%0AQuantity%3A%201%0APrice%3A%20Rs.%208%2C999%0APlease%20confirm%20availability%20and%20delivery."
        />
        <div
          className="bg-[#f7f8fa] flex flex-col gap-[10px] items-start leading-[normal] p-[18px] relative rounded-[12px] shrink-0 w-[358px]"
          data-name="Product overview"
        >
          <p className="font-bold relative shrink-0 text-[#101828] text-[20px] w-[322px]">
            Product details
          </p>
          <p className="font-medium relative shrink-0 text-[#101828] text-[16px] w-[322px]">
            Studio ANC Headphones
          </p>
          <p className="font-normal relative shrink-0 text-[#667085] text-[14px] w-[322px]">
            Wireless headphones. Contact our team to confirm the full
            specifications, warranty and availability before ordering.
          </p>
        </div>
        <p className="font-bold leading-[normal] relative shrink-0 text-[#101828] text-[22px] w-[358px]">
          Related products
        </p>
        <div
          className="flex gap-[12px] items-start relative shrink-0 w-[358px]"
          data-name="Related products"
        >
          <V3Card2NovaXPro5G className="h-[363px] relative shrink-0 w-[173px]" />
          <V3Card2AirBudsProAnc className="h-[363px] relative shrink-0 w-[173px]" />
        </div>
      </div>
      <V3FooterMobile className="h-[702px] relative shrink-0 w-[390px]" />
    </div>
  );
}
