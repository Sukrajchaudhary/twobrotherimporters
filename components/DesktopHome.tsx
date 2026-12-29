import ShopByCategories from "./ShopByCategories";
import PromotionalImageCarousel from "./PromotionalImageCarousel";
import TbiDealsOfTheDay from "./TbiDealsOfTheDay";
import TrendingProductsForYou from "./TrendingProductsForYou";
import PromotionalCampaigns from "./PromotionalCampaigns";
import TbIsBestseller from "./TbIsBestseller";
import StockClearance from "./StockClearance";
import NewArrivals from "./NewArrivals";
import TopDealsOnElectronics from "./TopDealsOnElectronics";
import TopDealsOnEarbudsHeadphones from "./TopDealsOnEarbudsHeadphones";
import TopDealsOnHomeLifestyle from "./TopDealsOnHomeLifestyle";
import ShopByBrand from "./ShopByBrand";
import CustomerBenefits from "./CustomerBenefits";
import Blogs from "./Blogs";
import { V3HeaderDesktop } from "./V3HeaderDesktop";
import HeroCarouselDesktopFullBleed from "./HeroCarouselDesktopFullBleed";
import { V3FooterDesktop } from "./V3FooterDesktop";
export default function DesktopHome() {
  return (
    <>
      <V3HeaderDesktop />
      <HeroCarouselDesktopFullBleed />
      <main className="flex flex-col gap-10 px-9 py-7">
        <ShopByCategories />
        <PromotionalImageCarousel />
        <TbiDealsOfTheDay />
        <TrendingProductsForYou />
        <PromotionalCampaigns />
        <TbIsBestseller />
        <StockClearance />
        <NewArrivals />
        <TopDealsOnElectronics />
        <TopDealsOnEarbudsHeadphones />
        <TopDealsOnHomeLifestyle />
        <ShopByBrand />
        <CustomerBenefits />
        <Blogs />
      </main>
      <V3FooterDesktop />
    </>
  );
}
