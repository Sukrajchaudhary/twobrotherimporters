import { CatalogImage } from "./LiveCatalog";
import { V3HeaderMobile } from "./V3HeaderMobile";
import { V3FooterMobile } from "./V3FooterMobile";
export default function Mobile02AllCategories() {
  return (
    <div
      className="bg-white flex flex-col items-start relative size-full"
      data-name="Mobile / 02 · All categories"
    >
      <V3HeaderMobile className="h-[155px] relative shrink-0 w-[390px]" />
      <div
        className="bg-white flex flex-col gap-[28px] items-start overflow-clip px-[16px] py-[20px] relative shrink-0 w-[390px]"
        data-name="Main content"
      >
        <p className="font-medium leading-[1.32] relative shrink-0 text-[#667085] text-[11px] w-[358px] whitespace-pre-wrap">{`Home  ›  Category`}</p>
        <p className="font-bold leading-[1.32] relative shrink-0 text-[#101828] text-[25px] whitespace-nowrap">
          Shop by Categories
        </p>
        <p className="font-normal leading-[1.32] relative shrink-0 text-[#667085] text-[14px] w-[358px]">
          Find the products you are looking for by category.
        </p>
        <div
          className="flex gap-[16px] items-center overflow-clip relative shrink-0 w-[358px]"
          data-name="Category row"
        >
          <div
            className="bg-white border border-[#e5e7eb] border-solid flex flex-col gap-[12px] items-start overflow-clip p-[12px] relative rounded-[14px] shrink-0 w-[171px]"
            data-name="Category card"
          >
            <div
              className="h-[126px] relative rounded-[10px] shrink-0 w-[147px]"
              data-name="Smartphones"
            >
              <CatalogImage
                alt=""
                className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[10px] size-full"
                productId="NovaXPro5G"
              />
            </div>
            <p className="font-semibold leading-[1.32] relative shrink-0 text-[#101828] text-[14px] w-[147px]">
              Smartphones
            </p>
            <p className="font-bold leading-[1.32] relative shrink-0 text-[#1453d8] text-[12px] whitespace-pre">{`Shop now  →`}</p>
          </div>
          <div
            className="bg-white border border-[#e5e7eb] border-solid flex flex-col gap-[12px] items-start overflow-clip p-[12px] relative rounded-[14px] shrink-0 w-[171px]"
            data-name="Category card"
          >
            <div
              className="h-[126px] relative rounded-[10px] shrink-0 w-[147px]"
              data-name="Tablets"
            >
              <CatalogImage
                alt=""
                className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[10px] size-full"
                productId="TabPlus"
              />
            </div>
            <p className="font-semibold leading-[1.32] relative shrink-0 text-[#101828] text-[14px] w-[147px]">
              Tablets
            </p>
            <p className="font-bold leading-[1.32] relative shrink-0 text-[#1453d8] text-[12px] whitespace-pre">{`Shop now  →`}</p>
          </div>
        </div>
        <div
          className="flex gap-[16px] items-center overflow-clip relative shrink-0 w-[358px]"
          data-name="Category row"
        >
          <div
            className="bg-white border border-[#e5e7eb] border-solid flex flex-col gap-[12px] items-start overflow-clip p-[12px] relative rounded-[14px] shrink-0 w-[171px]"
            data-name="Category card"
          >
            <div
              className="h-[126px] relative rounded-[10px] shrink-0 w-[147px]"
              data-name="Earbuds"
            >
              <CatalogImage
                alt=""
                className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[10px] size-full"
                productId="AirBudsProAnc"
              />
            </div>
            <p className="font-semibold leading-[1.32] relative shrink-0 text-[#101828] text-[14px] w-[147px]">
              Earbuds
            </p>
            <p className="font-bold leading-[1.32] relative shrink-0 text-[#1453d8] text-[12px] whitespace-pre">{`Shop now  →`}</p>
          </div>
          <div
            className="bg-white border border-[#e5e7eb] border-solid flex flex-col gap-[12px] items-start overflow-clip p-[12px] relative rounded-[14px] shrink-0 w-[171px]"
            data-name="Category card"
          >
            <div
              className="h-[126px] relative rounded-[10px] shrink-0 w-[147px]"
              data-name="Smartwatches"
            >
              <CatalogImage
                alt=""
                className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[10px] size-full"
                productId="ActiveProWatch"
              />
            </div>
            <p className="font-semibold leading-[1.32] relative shrink-0 text-[#101828] text-[14px] w-[147px]">
              Smartwatches
            </p>
            <p className="font-bold leading-[1.32] relative shrink-0 text-[#1453d8] text-[12px] whitespace-pre">{`Shop now  →`}</p>
          </div>
        </div>
        <div
          className="flex gap-[16px] items-center overflow-clip relative shrink-0 w-[358px]"
          data-name="Category row"
        >
          <div
            className="bg-white border border-[#e5e7eb] border-solid flex flex-col gap-[12px] items-start overflow-clip p-[12px] relative rounded-[14px] shrink-0 w-[171px]"
            data-name="Category card"
          >
            <div
              className="h-[126px] relative rounded-[10px] shrink-0 w-[147px]"
              data-name="Laptops"
            >
              <CatalogImage
                alt=""
                className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[10px] size-full"
                productId="UltraBook"
              />
            </div>
            <p className="font-semibold leading-[1.32] relative shrink-0 text-[#101828] text-[14px] w-[147px]">
              Laptops
            </p>
            <p className="font-bold leading-[1.32] relative shrink-0 text-[#1453d8] text-[12px] whitespace-pre">{`Shop now  →`}</p>
          </div>
          <div
            className="bg-white border border-[#e5e7eb] border-solid flex flex-col gap-[12px] items-start overflow-clip p-[12px] relative rounded-[14px] shrink-0 w-[171px]"
            data-name="Category card"
          >
            <div
              className="h-[126px] relative rounded-[10px] shrink-0 w-[147px]"
              data-name="Headphones"
            >
              <CatalogImage
                alt=""
                className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[10px] size-full"
                productId="StudioAncHeadphones"
              />
            </div>
            <p className="font-semibold leading-[1.32] relative shrink-0 text-[#101828] text-[14px] w-[147px]">
              Headphones
            </p>
            <p className="font-bold leading-[1.32] relative shrink-0 text-[#1453d8] text-[12px] whitespace-pre">{`Shop now  →`}</p>
          </div>
        </div>
        <div
          className="flex gap-[16px] items-center overflow-clip relative shrink-0 w-[358px]"
          data-name="Category row"
        >
          <div
            className="bg-white border border-[#e5e7eb] border-solid flex flex-col gap-[12px] items-start overflow-clip p-[12px] relative rounded-[14px] shrink-0 w-[171px]"
            data-name="Category card"
          >
            <div
              className="h-[126px] relative rounded-[10px] shrink-0 w-[147px]"
              data-name="Speakers"
            >
              <CatalogImage
                alt=""
                className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[10px] size-full"
                productId="PulseGoSpeaker"
              />
            </div>
            <p className="font-semibold leading-[1.32] relative shrink-0 text-[#101828] text-[14px] w-[147px]">
              Speakers
            </p>
            <p className="font-bold leading-[1.32] relative shrink-0 text-[#1453d8] text-[12px] whitespace-pre">{`Shop now  →`}</p>
          </div>
          <div
            className="bg-white border border-[#e5e7eb] border-solid flex flex-col gap-[12px] items-start overflow-clip p-[12px] relative rounded-[14px] shrink-0 w-[171px]"
            data-name="Category card"
          >
            <div
              className="h-[126px] relative rounded-[10px] shrink-0 w-[147px]"
              data-name="Power tools"
            >
              <CatalogImage
                alt=""
                className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[10px] size-full"
                productId="ProDriveCordlessDrill"
              />
            </div>
            <p className="font-semibold leading-[1.32] relative shrink-0 text-[#101828] text-[14px] w-[147px]">
              Power tools
            </p>
            <p className="font-bold leading-[1.32] relative shrink-0 text-[#1453d8] text-[12px] whitespace-pre">{`Shop now  →`}</p>
          </div>
        </div>
        <div
          className="flex gap-[16px] items-center overflow-clip relative shrink-0 w-[358px]"
          data-name="Category row"
        >
          <div
            className="bg-white border border-[#e5e7eb] border-solid flex flex-col gap-[12px] items-start overflow-clip p-[12px] relative rounded-[14px] shrink-0 w-[171px]"
            data-name="Category card"
          >
            <div
              className="h-[126px] relative rounded-[10px] shrink-0 w-[147px]"
              data-name="Home appliances"
            >
              <CatalogImage
                alt=""
                className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[10px] size-full"
                productId="SteelElectricKettle"
              />
            </div>
            <p className="font-semibold leading-[1.32] relative shrink-0 text-[#101828] text-[14px] w-[147px]">
              Home appliances
            </p>
            <p className="font-bold leading-[1.32] relative shrink-0 text-[#1453d8] text-[12px] whitespace-pre">{`Shop now  →`}</p>
          </div>
          <div
            className="bg-white border border-[#e5e7eb] border-solid flex flex-col gap-[12px] items-start overflow-clip p-[12px] relative rounded-[14px] shrink-0 w-[171px]"
            data-name="Category card"
          >
            <div
              className="h-[126px] relative rounded-[10px] shrink-0 w-[147px]"
              data-name="Lifestyle"
            >
              <CatalogImage
                alt=""
                className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[10px] size-full"
                productId="UrbanTravelBackpack"
              />
            </div>
            <p className="font-semibold leading-[1.32] relative shrink-0 text-[#101828] text-[14px] w-[147px]">
              Lifestyle
            </p>
            <p className="font-bold leading-[1.32] relative shrink-0 text-[#1453d8] text-[12px] whitespace-pre">{`Shop now  →`}</p>
          </div>
        </div>
      </div>
      <V3FooterMobile className="h-[702px] relative shrink-0 w-[390px]" />
    </div>
  );
}
