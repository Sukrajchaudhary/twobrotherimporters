import { Collections } from "./Collections";
import { CatalogImage } from "./LiveCatalog";
import { Deals, Spotlights } from "./Showcase";
import { V3HeaderMobile } from "./V3HeaderMobile";
import HeroCarouselMobileFullBleed from "./HeroCarouselMobileFullBleed";
import { V3Card2NovaXPro5G } from "./cards2";
import { V3Card2AirBudsProAnc } from "./cards2";
import { V3Card2StudioAncHeadphones } from "./cards2";
import { V3Card2ProDriveCordlessDrill } from "./cards2";
import { V3Card2SteelElectricKettle } from "./cards2";
import { V3Card2UltraBook } from "./cards2";
import { V3Card2TabPlus } from "./cards2";
import { V3FooterMobile } from "./V3FooterMobile";
export default function Mobile01HomepageWhatsAppStorefront() {
  return (
    <div
      className="bg-white flex flex-col items-start relative size-full"
      data-name="Mobile / 01 · Homepage · WhatsApp storefront"
    >
      <V3HeaderMobile className="h-[155px] relative shrink-0 w-[390px]" />
      <HeroCarouselMobileFullBleed />
      <div
        className="bg-white flex flex-col gap-[25px] items-start overflow-clip px-[16px] py-[20px] relative shrink-0 w-[390px]"
        data-name="Main content"
      >
        <Collections mobile />
        <div
          className="bg-[#0b1d42] h-[190px] overflow-clip relative rounded-[16px] shrink-0 w-[358px]"
          data-name="Promotional image carousel"
        >
          <div
            className="absolute h-[190px] left-[183px] top-0 w-[175px]"
            data-name="Campaign image"
          >
            <img
              alt=""
              className="absolute inset-0 max-w-none object-cover pointer-events-none size-full"
              src="/api/shop?image=53b791b2-7cb9-420f-9fd4-be6b0348d4e6"
            />
          </div>
          <div
            className="absolute flex flex-col gap-[6.65px] items-start left-[13px] overflow-clip top-[12px] w-[168px]"
            data-name="Campaign message"
          >
            <p className="font-bold leading-[1.32] relative shrink-0 text-[#f6bb23] text-[9px] whitespace-nowrap">
              TRADE SERVICES
            </p>
            <p className="font-extrabold leading-[1.32] relative shrink-0 text-[23px] text-white w-[168px]">{`Import & Export`}</p>
            <p className="font-medium leading-[1.32] relative shrink-0 text-[#d6e3ff] text-[11px] w-[168px]">
              Source globally. Trade confidently.
            </p>
            <p className="font-bold leading-[1.32] relative shrink-0 text-[14px] text-white whitespace-nowrap">{`Wholesale & sourcing`}</p>
            <a
              tabIndex={0}
              role="link"
              onKeyDown={(e) => {
                if (e.key === "Enter" && e.currentTarget === e.target)
                  e.currentTarget.click();
              }}
              className="bg-white border border-[#e5e7eb] border-solid cursor-pointer flex h-[30px] items-center justify-center overflow-clip relative rounded-[8px] shrink-0 w-[92px]"
              data-route="24:5194"
              data-name="Button · Shop now  →"
            >
              <p className="font-semibold leading-[1.32] relative shrink-0 text-[#101828] text-[11px] text-left whitespace-nowrap">
                Get a quote
              </p>
            </a>
          </div>
        </div>
        <Deals mobile />
        <div
          className="flex flex-col gap-[14px] items-start overflow-clip relative shrink-0 w-[358px]"
          data-name="Trending Products For You"
        >
          <div
            className="flex items-center justify-between leading-[1.32] overflow-clip relative shrink-0 w-[358px]"
            data-name="Section heading"
          >
            <div
              className="flex flex-col gap-[4px] items-start overflow-clip relative shrink-0 w-[251px]"
              data-name="Heading"
            >
              <p className="font-bold relative shrink-0 text-[#101828] text-[17px] w-[251px]">
                Trending Products For You
              </p>
              <p className="font-normal relative shrink-0 text-[#667085] text-[12px] w-[251px]">
                Welcome to TBI Store
              </p>
            </div>
            <button
              type="button"
              className="font-bold relative shrink-0 text-[#1453d8] text-[10px] whitespace-pre"
            >{`VIEW ALL  ›`}</button>
          </div>
          <div
            className="flex flex-col items-start overflow-clip relative shrink-0 w-[358px]"
            data-name="Product grid"
          >
            <div
              className="flex gap-[12px] items-start overflow-clip relative shrink-0 w-[358px]"
              data-name="Product row"
            >
              <V3Card2NovaXPro5G className="h-[363px] relative shrink-0 w-[173px]" />
              <V3Card2AirBudsProAnc className="h-[363px] relative shrink-0 w-[173px]" />
            </div>
          </div>
        </div>
        <Spotlights mobile />
        <div
          className="flex flex-col gap-[14px] items-start overflow-clip relative shrink-0 w-[358px]"
          data-name="TBI's Bestseller"
        >
          <div
            className="flex items-center justify-between overflow-clip relative shrink-0 w-[358px]"
            data-name="Section heading"
          >
            <div
              className="flex flex-col items-start overflow-clip relative shrink-0 w-[251px]"
              data-name="Heading"
            >
              <p className="font-bold leading-[1.32] relative shrink-0 text-[#101828] text-[17px] w-[251px]">{`TBI's Bestseller`}</p>
            </div>
            <button
              type="button"
              className="font-bold leading-[1.32] relative shrink-0 text-[#1453d8] text-[10px] whitespace-pre"
            >{`VIEW ALL  ›`}</button>
          </div>
          <div
            className="flex flex-col items-start overflow-clip relative shrink-0 w-[358px]"
            data-name="Product grid"
          >
            <div
              className="flex gap-[12px] items-start overflow-clip relative shrink-0 w-[358px]"
              data-name="Product row"
            >
              <V3Card2StudioAncHeadphones className="h-[363px] relative shrink-0 w-[173px]" />
              <V3Card2AirBudsProAnc className="h-[363px] relative shrink-0 w-[173px]" />
            </div>
          </div>
        </div>
        <div
          className="flex flex-col gap-[14px] items-start overflow-clip relative shrink-0 w-[358px]"
          data-name="Stock Clearance"
        >
          <div
            className="flex items-center justify-between overflow-clip relative shrink-0 w-[358px]"
            data-name="Section heading"
          >
            <div
              className="flex flex-col items-start overflow-clip relative shrink-0 w-[251px]"
              data-name="Heading"
            >
              <p className="font-bold leading-[1.32] relative shrink-0 text-[#101828] text-[17px] w-[251px]">
                Stock Clearance
              </p>
            </div>
            <button
              type="button"
              className="font-bold leading-[1.32] relative shrink-0 text-[#1453d8] text-[10px] whitespace-pre"
            >{`VIEW ALL  ›`}</button>
          </div>
          <div
            className="flex flex-col items-start overflow-clip relative shrink-0 w-[358px]"
            data-name="Product grid"
          >
            <div
              className="flex gap-[12px] items-start overflow-clip relative shrink-0 w-[358px]"
              data-name="Product row"
            >
              <V3Card2ProDriveCordlessDrill className="h-[363px] relative shrink-0 w-[173px]" />
              <V3Card2SteelElectricKettle className="h-[363px] relative shrink-0 w-[173px]" />
            </div>
          </div>
        </div>
        <div
          className="flex flex-col gap-[14px] items-start overflow-clip relative shrink-0 w-[358px]"
          data-name="New Arrivals"
        >
          <div
            className="flex items-center justify-between overflow-clip relative shrink-0 w-[358px]"
            data-name="Section heading"
          >
            <div
              className="flex flex-col items-start overflow-clip relative shrink-0 w-[251px]"
              data-name="Heading"
            >
              <p className="font-bold leading-[1.32] relative shrink-0 text-[#101828] text-[17px] w-[251px]">
                New Arrivals
              </p>
            </div>
            <button
              type="button"
              className="font-bold leading-[1.32] relative shrink-0 text-[#1453d8] text-[10px] whitespace-pre"
            >{`VIEW ALL  ›`}</button>
          </div>
          <div
            className="flex flex-col items-start overflow-clip relative shrink-0 w-[358px]"
            data-name="Product grid"
          >
            <div
              className="flex gap-[12px] items-start overflow-clip relative shrink-0 w-[358px]"
              data-name="Product row"
            >
              <V3Card2UltraBook className="h-[363px] relative shrink-0 w-[173px]" />
              <V3Card2TabPlus className="h-[363px] relative shrink-0 w-[173px]" />
            </div>
          </div>
        </div>
        <div
          className="flex flex-col gap-[14px] items-start overflow-clip relative shrink-0 w-[358px]"
          data-name="Top Deals on Electronics"
        >
          <div
            className="flex items-center justify-between overflow-clip relative shrink-0 w-[358px]"
            data-name="Section heading"
          >
            <div
              className="flex flex-col items-start overflow-clip relative shrink-0 w-[251px]"
              data-name="Heading"
            >
              <p className="font-bold leading-[1.32] relative shrink-0 text-[#101828] text-[17px] w-[251px]">
                Top Deals on Electronics
              </p>
            </div>
            <button
              type="button"
              className="font-bold leading-[1.32] relative shrink-0 text-[#1453d8] text-[10px] whitespace-pre"
            >{`VIEW ALL  ›`}</button>
          </div>
          <div
            className="flex flex-col items-start overflow-clip relative shrink-0 w-[358px]"
            data-name="Product grid"
          >
            <div
              className="flex gap-[12px] items-start overflow-clip relative shrink-0 w-[358px]"
              data-name="Product row"
            >
              <V3Card2NovaXPro5G className="h-[363px] relative shrink-0 w-[173px]" />
              <V3Card2TabPlus className="h-[363px] relative shrink-0 w-[173px]" />
            </div>
          </div>
        </div>
        <div
          className="flex flex-col gap-[14px] items-start overflow-clip relative shrink-0 w-[358px]"
          data-name="Top Deals on Earbuds & Headphones"
        >
          <div
            className="flex items-center justify-between overflow-clip relative shrink-0 w-[358px]"
            data-name="Section heading"
          >
            <div
              className="flex flex-col items-start overflow-clip relative shrink-0 w-[251px]"
              data-name="Heading"
            >
              <p className="font-bold leading-[1.32] relative shrink-0 text-[#101828] text-[17px] w-[251px]">{`Top Deals on Earbuds & Headphones`}</p>
            </div>
            <button
              type="button"
              className="font-bold leading-[1.32] relative shrink-0 text-[#1453d8] text-[10px] whitespace-pre"
            >{`VIEW ALL  ›`}</button>
          </div>
          <div
            className="flex flex-col items-start overflow-clip relative shrink-0 w-[358px]"
            data-name="Product grid"
          >
            <div
              className="flex gap-[12px] items-start overflow-clip relative shrink-0 w-[358px]"
              data-name="Product row"
            >
              <V3Card2AirBudsProAnc className="h-[363px] relative shrink-0 w-[173px]" />
              <V3Card2StudioAncHeadphones className="h-[363px] relative shrink-0 w-[173px]" />
            </div>
          </div>
        </div>
        <div
          className="flex flex-col gap-[14px] items-start overflow-clip relative shrink-0 w-[358px]"
          data-name="Top Deals on Home & Lifestyle"
        >
          <div
            className="flex items-center justify-between overflow-clip relative shrink-0 w-[358px]"
            data-name="Section heading"
          >
            <div
              className="flex flex-col items-start overflow-clip relative shrink-0 w-[251px]"
              data-name="Heading"
            >
              <p className="font-bold leading-[1.32] relative shrink-0 text-[#101828] text-[17px] w-[251px]">{`Top Deals on Home & Lifestyle`}</p>
            </div>
            <button
              type="button"
              className="font-bold leading-[1.32] relative shrink-0 text-[#1453d8] text-[10px] whitespace-pre"
            >{`VIEW ALL  ›`}</button>
          </div>
          <div
            className="flex flex-col items-start overflow-clip relative shrink-0 w-[358px]"
            data-name="Product grid"
          >
            <div
              className="flex gap-[12px] items-start overflow-clip relative shrink-0 w-[358px]"
              data-name="Product row"
            >
              <V3Card2SteelElectricKettle className="h-[363px] relative shrink-0 w-[173px]" />
              <V3Card2ProDriveCordlessDrill className="h-[363px] relative shrink-0 w-[173px]" />
            </div>
          </div>
        </div>
        <Collections mobile brands />
        <div
          className="bg-[#f7f8fa] flex flex-col gap-[16px] items-start leading-[1.32] overflow-clip p-[18px] relative rounded-[12px] shrink-0 w-[358px]"
          data-name="Customer benefits"
        >
          <p className="font-bold relative shrink-0 text-[#101828] text-[18px] w-[322px]">
            Why shop with 2 Brothers Importers?
          </p>
          <div
            className="flex gap-[12px] items-center overflow-clip relative shrink-0 w-[322px]"
            data-name="Benefit row"
          >
            <div
              className="bg-white flex flex-col gap-[6px] items-start overflow-clip p-[6px] relative rounded-[10px] shrink-0 w-[155px]"
              data-name="Benefit"
            >
              <p className="font-bold relative shrink-0 text-[#1453d8] text-[24px] whitespace-nowrap">
                ✓
              </p>
              <p className="font-bold relative shrink-0 text-[#101828] text-[12px] w-[143px]">
                Quality products
              </p>
              <p className="font-normal relative shrink-0 text-[#667085] text-[11px] w-[143px]">
                Selected from trusted suppliers
              </p>
            </div>
            <div
              className="bg-white flex flex-col gap-[6px] items-start overflow-clip p-[6px] relative rounded-[10px] shrink-0 w-[155px]"
              data-name="Benefit"
            >
              <p className="font-bold relative shrink-0 text-[#1453d8] text-[24px] whitespace-nowrap">
                ↗
              </p>
              <p className="font-bold relative shrink-0 text-[#101828] text-[12px] w-[143px]">
                Fast delivery
              </p>
              <p className="font-normal relative shrink-0 text-[#667085] text-[11px] w-[143px]">
                Across Nepal
              </p>
            </div>
          </div>
          <div
            className="flex gap-[12px] items-center overflow-clip relative shrink-0 w-[322px]"
            data-name="Benefit row"
          >
            <div
              className="bg-white flex flex-col gap-[6px] items-start overflow-clip p-[6px] relative rounded-[10px] shrink-0 w-[155px]"
              data-name="Benefit"
            >
              <p className="font-bold relative shrink-0 text-[#1453d8] text-[24px] whitespace-nowrap">
                ↺
              </p>
              <p className="font-bold relative shrink-0 text-[#101828] text-[12px] w-[143px]">{`Returns & support`}</p>
              <p className="font-normal relative shrink-0 text-[#667085] text-[11px] w-[143px]">
                Help when you need it
              </p>
            </div>
            <div
              className="bg-white flex flex-col gap-[6px] items-start overflow-clip p-[6px] relative rounded-[10px] shrink-0 w-[155px]"
              data-name="Benefit"
            >
              <p className="font-bold relative shrink-0 text-[#1453d8] text-[24px] whitespace-nowrap">
                ▣
              </p>
              <p className="font-bold relative shrink-0 text-[#101828] text-[12px] w-[143px]">
                Bulk orders
              </p>
              <p className="font-normal relative shrink-0 text-[#667085] text-[11px] w-[143px]">
                Personalized sourcing
              </p>
            </div>
          </div>
        </div>
        <div
          className="flex flex-col gap-[16px] items-start overflow-clip relative shrink-0 w-[358px]"
          data-name="Blogs"
        >
          <div
            className="flex items-center justify-between overflow-clip relative shrink-0 w-[358px]"
            data-name="Section heading"
          >
            <div
              className="flex flex-col items-start overflow-clip relative shrink-0 w-[251px]"
              data-name="Heading"
            >
              <p className="font-bold leading-[1.32] relative shrink-0 text-[#101828] text-[17px] w-[251px]">
                Blogs
              </p>
            </div>
            <a
              tabIndex={0}
              role="link"
              onKeyDown={(e) => {
                if (e.key === "Enter" && e.currentTarget === e.target)
                  e.currentTarget.click();
              }}
              className="block cursor-pointer font-bold leading-[0] relative shrink-0 text-[#1453d8] text-[10px] whitespace-nowrap"
              data-route="24:6011"
            >
              <p className="leading-[1.32] whitespace-pre">{`View all  ›`}</p>
            </a>
          </div>
          <div
            className="cursor-pointer flex flex-col gap-[16px] items-start relative shrink-0 w-[358px]"
            data-name="Article grid"
          >
            <a
              tabIndex={0}
              role="link"
              onKeyDown={(e) => {
                if (e.key === "Enter" && e.currentTarget === e.target)
                  e.currentTarget.click();
              }}
              className="bg-white border border-[#dfe5ef] border-solid flex flex-col items-start overflow-clip relative rounded-[12px] shrink-0 w-[358px]"
              data-route="24:6092"
              data-name="Article · How to choose the right wireless headphones"
            >
              <div
                className="h-[190px] relative shrink-0 w-[358px]"
                data-name="Article image"
              >
                <CatalogImage
                  alt=""
                  className="absolute inset-0 max-w-none object-cover pointer-events-none size-full"
                  productId="StudioAncHeadphones"
                />
              </div>
              <div
                className="flex flex-col gap-[12px] items-start leading-[normal] p-[16px] relative shrink-0 w-[358px]"
                data-name="Article content"
              >
                <div
                  className="flex gap-[8px] items-start relative shrink-0 text-[11px] w-[326px]"
                  data-name="Article metadata"
                >
                  <p className="font-bold relative shrink-0 text-[#1453d8] text-left w-[140px]">
                    BUYING GUIDE
                  </p>
                  <p className="font-normal relative shrink-0 text-[#667085] text-right w-[75px]">
                    5 min read
                  </p>
                </div>
                <p className="font-bold relative shrink-0 text-[#101828] text-[20px] text-left w-[326px]">
                  How to choose the right wireless headphones
                </p>
                <p className="font-normal relative shrink-0 text-[#667085] text-[14px] text-left w-[326px]">
                  Find the right fit, sound quality and battery life for your
                  day-to-day listening.
                </p>
                <p className="font-semibold relative shrink-0 text-[#1453d8] text-[14px] text-left w-[326px] whitespace-pre-wrap">{`Read article  ↗`}</p>
              </div>
            </a>
            <a
              tabIndex={0}
              role="link"
              onKeyDown={(e) => {
                if (e.key === "Enter" && e.currentTarget === e.target)
                  e.currentTarget.click();
              }}
              className="bg-white border border-[#dfe5ef] border-solid flex flex-col items-start overflow-clip relative rounded-[12px] shrink-0 w-[358px]"
              data-route="35:5953"
              data-name="Article · What to know before importing products"
            >
              <div
                className="h-[190px] relative shrink-0 w-[358px]"
                data-name="Article image"
              >
                <img
                  alt=""
                  className="absolute inset-0 max-w-none object-cover pointer-events-none size-full"
                  src="/api/shop?image=53b791b2-7cb9-420f-9fd4-be6b0348d4e6"
                />
              </div>
              <div
                className="flex flex-col gap-[12px] items-start leading-[normal] p-[16px] relative shrink-0 w-[358px]"
                data-name="Article content"
              >
                <div
                  className="flex gap-[8px] items-start relative shrink-0 text-[11px] w-[326px]"
                  data-name="Article metadata"
                >
                  <p className="font-bold relative shrink-0 text-[#1453d8] text-left w-[140px]">
                    IMPORT INSIGHTS
                  </p>
                  <p className="font-normal relative shrink-0 text-[#667085] text-right w-[75px]">
                    4 min read
                  </p>
                </div>
                <p className="font-bold relative shrink-0 text-[#101828] text-[20px] text-left w-[326px]">
                  What to know before importing products
                </p>
                <p className="font-normal relative shrink-0 text-[#667085] text-[14px] text-left w-[326px]">
                  Learn how sourcing, shipping and documentation fit together.
                </p>
                <p className="font-semibold relative shrink-0 text-[#1453d8] text-[14px] text-left w-[326px] whitespace-pre-wrap">{`Read article  ↗`}</p>
              </div>
            </a>
            <a
              tabIndex={0}
              role="link"
              onKeyDown={(e) => {
                if (e.key === "Enter" && e.currentTarget === e.target)
                  e.currentTarget.click();
              }}
              className="bg-white border border-[#dfe5ef] border-solid flex flex-col items-start overflow-clip relative rounded-[12px] shrink-0 w-[358px]"
              data-route="35:6027"
              data-name="Article · Your guide to choosing a laptop"
            >
              <div
                className="h-[190px] relative shrink-0 w-[358px]"
                data-name="Article image"
              >
                <CatalogImage
                  alt=""
                  className="absolute inset-0 max-w-none object-cover pointer-events-none size-full"
                  productId="UltraBook"
                />
              </div>
              <div
                className="flex flex-col gap-[12px] items-start leading-[normal] p-[16px] relative shrink-0 w-[358px]"
                data-name="Article content"
              >
                <div
                  className="flex gap-[8px] items-start relative shrink-0 text-[11px] w-[326px]"
                  data-name="Article metadata"
                >
                  <p className="font-bold relative shrink-0 text-[#1453d8] text-left w-[140px]">
                    TECH GUIDE
                  </p>
                  <p className="font-normal relative shrink-0 text-[#667085] text-right w-[75px]">
                    6 min read
                  </p>
                </div>
                <p className="font-bold relative shrink-0 text-[#101828] text-[20px] text-left w-[326px]">
                  Your guide to choosing a laptop
                </p>
                <p className="font-normal relative shrink-0 text-[#667085] text-[14px] text-left w-[326px]">
                  Compare performance, portability and features before you buy.
                </p>
                <p className="font-semibold relative shrink-0 text-[#1453d8] text-[14px] text-left w-[326px] whitespace-pre-wrap">{`Read article  ↗`}</p>
              </div>
            </a>
          </div>
        </div>
      </div>
      <V3FooterMobile className="h-[702px] relative shrink-0 w-[390px]" />
    </div>
  );
}
