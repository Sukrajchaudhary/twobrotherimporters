import { CatalogImage } from "./LiveCatalog";
import { V3HeaderDesktop } from "./V3HeaderDesktop";
import { V3FooterDesktop } from "./V3FooterDesktop";
export default function Desktop31AllCategoriesMenu() {
  return (
    <div
      className="bg-white flex flex-col items-start relative size-full"
      data-name="Desktop / 31 · All categories menu"
    >
      <V3HeaderDesktop className="h-[127px] relative shrink-0 w-[1440px]" />
      <div
        className="bg-white flex flex-col items-start overflow-clip px-[36px] py-[28px] relative shrink-0 w-[1440px]"
        data-name="Main content"
      >
        <div
          className="bg-white border border-[#e5e7eb] border-solid flex gap-[30px] items-center overflow-clip p-[20px] relative rounded-[12px] shrink-0 w-[1368px]"
          data-name="Expanded category menu"
        >
          <div
            className="flex flex-col font-medium gap-[12px] items-start leading-[1.32] overflow-clip relative shrink-0 text-[#101828] text-[15px] w-[280px] whitespace-pre"
            data-name="Categories"
          >
            <p className="relative shrink-0">{`Smartphones  ›`}</p>
            <p className="relative shrink-0">{`Tablets  ›`}</p>
            <p className="relative shrink-0">{`Earbuds  ›`}</p>
            <p className="relative shrink-0">{`Smartwatches  ›`}</p>
            <p className="relative shrink-0">{`Laptops  ›`}</p>
            <p className="relative shrink-0">{`Headphones  ›`}</p>
            <p className="relative shrink-0">{`Speakers  ›`}</p>
            <p className="relative shrink-0">{`Power tools  ›`}</p>
            <p className="relative shrink-0">{`Home appliances  ›`}</p>
            <p className="relative shrink-0">{`Lifestyle  ›`}</p>
          </div>
          <div
            className="flex flex-col gap-[18px] items-start overflow-clip relative shrink-0 w-[1000px]"
            data-name="Category previews"
          >
            <p className="font-bold leading-[1.32] relative shrink-0 text-[#101828] text-[24px] whitespace-nowrap">
              Explore products
            </p>
            <div
              className="h-[280px] relative rounded-[12px] shrink-0 w-[1000px]"
              data-name="Category visual"
            >
              <img
                alt=""
                className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[12px] size-full"
                src="/api/shop?image=f8394ef8-55eb-478a-ae29-7476445f9c87"
              />
            </div>
            <div
              className="flex gap-[10px] items-center overflow-clip relative shrink-0 w-[1000px]"
              data-name="Quick category links"
            >
              <div
                className="flex flex-col gap-[7px] items-center overflow-clip relative shrink-0 w-[192px]"
                data-name="Category · Smartphones"
              >
                <div
                  className="relative rounded-[12px] shrink-0 size-[78px]"
                  data-name="Smartphones"
                >
                  <CatalogImage
                    alt=""
                    className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[12px] size-full"
                    productId="NovaXPro5G"
                  />
                </div>
                <p className="font-semibold leading-[1.32] relative shrink-0 text-[#101828] text-[13px] text-center w-[192px]">
                  Smartphones
                </p>
              </div>
              <div
                className="flex flex-col gap-[7px] items-center overflow-clip relative shrink-0 w-[192px]"
                data-name="Category · Tablets"
              >
                <div
                  className="relative rounded-[12px] shrink-0 size-[78px]"
                  data-name="Tablets"
                >
                  <CatalogImage
                    alt=""
                    className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[12px] size-full"
                    productId="TabPlus"
                  />
                </div>
                <p className="font-semibold leading-[1.32] relative shrink-0 text-[#101828] text-[13px] text-center w-[192px]">
                  Tablets
                </p>
              </div>
              <div
                className="flex flex-col gap-[7px] items-center overflow-clip relative shrink-0 w-[192px]"
                data-name="Category · Earbuds"
              >
                <div
                  className="relative rounded-[12px] shrink-0 size-[78px]"
                  data-name="Earbuds"
                >
                  <CatalogImage
                    alt=""
                    className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[12px] size-full"
                    productId="AirBudsProAnc"
                  />
                </div>
                <p className="font-semibold leading-[1.32] relative shrink-0 text-[#101828] text-[13px] text-center w-[192px]">
                  Earbuds
                </p>
              </div>
              <div
                className="flex flex-col gap-[7px] items-center overflow-clip relative shrink-0 w-[192px]"
                data-name="Category · Smartwatches"
              >
                <div
                  className="relative rounded-[12px] shrink-0 size-[78px]"
                  data-name="Smartwatches"
                >
                  <CatalogImage
                    alt=""
                    className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[12px] size-full"
                    productId="ActiveProWatch"
                  />
                </div>
                <p className="font-semibold leading-[1.32] relative shrink-0 text-[#101828] text-[13px] text-center w-[192px]">
                  Smartwatches
                </p>
              </div>
              <div
                className="flex flex-col gap-[7px] items-center overflow-clip relative shrink-0 w-[192px]"
                data-name="Category · Laptops"
              >
                <div
                  className="relative rounded-[12px] shrink-0 size-[78px]"
                  data-name="Laptops"
                >
                  <CatalogImage
                    alt=""
                    className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[12px] size-full"
                    productId="UltraBook"
                  />
                </div>
                <p className="font-semibold leading-[1.32] relative shrink-0 text-[#101828] text-[13px] text-center w-[192px]">
                  Laptops
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
      <V3FooterDesktop className="h-[448px] relative shrink-0 w-[1440px]" />
    </div>
  );
}
