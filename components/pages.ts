import dynamic from "next/dynamic";
import DesktopHome from "./DesktopHome";
import Mobile01HomepageWhatsAppStorefront from "./Mobile01HomepageWhatsAppStorefront";
export const pages: Record<
  string,
  { desktop?: React.ComponentType; mobile?: React.ComponentType }
> = {
  home: { mobile: Mobile01HomepageWhatsAppStorefront, desktop: DesktopHome },
  "product-detail-nova-xpro5g": {
    desktop: dynamic(() => import("./DesktopProductDetailNovaXPro5G")),
    mobile: dynamic(() => import("./MobileProductDetailNovaXPro5G")),
  },
  "all-categories": {
    desktop: dynamic(() => import("./Desktop02AllCategories")),
    mobile: dynamic(() => import("./Mobile02AllCategories")),
  },
  "category-listing-filters": {
    desktop: dynamic(() => import("./Desktop03CategoryListingFilters")),
    mobile: dynamic(() => import("./Mobile03CategoryListingFilters")),
  },
  "search-results": {
    desktop: dynamic(() => import("./Desktop04SearchResults")),
    mobile: dynamic(() => import("./Mobile04SearchResults")),
  },
  "all-brands": {
    desktop: dynamic(() => import("./Desktop05AllBrands")),
    mobile: dynamic(() => import("./Mobile05AllBrands")),
  },
  "brand-products": {
    desktop: dynamic(() => import("./Desktop06BrandProducts")),
    mobile: dynamic(() => import("./Mobile06BrandProducts")),
  },
  "product-detail": {
    desktop: dynamic(() => import("./Desktop07ProductDetail")),
    mobile: dynamic(() => import("./Mobile07ProductDetail")),
  },
  "import-export-services": {
    desktop: dynamic(() => import("./Desktop19ImportExportServices")),
    mobile: dynamic(() => import("./Mobile19ImportExportServices")),
  },
  "request-aquotation": {
    desktop: dynamic(() => import("./Desktop20RequestAQuotation")),
    mobile: dynamic(() => import("./Mobile20RequestAQuotation")),
  },
  "about-us": {
    desktop: dynamic(() => import("./Desktop21AboutUs")),
    mobile: dynamic(() => import("./Mobile21AboutUs")),
  },
  "contact-us": {
    desktop: dynamic(() => import("./Desktop22ContactUs")),
    mobile: dynamic(() => import("./Mobile22ContactUs")),
  },
  "help-fa-qs": {
    desktop: dynamic(() => import("./Desktop23HelpFaQs")),
    mobile: dynamic(() => import("./Mobile23HelpFaQs")),
  },
  "return-policy": {
    desktop: dynamic(() => import("./Desktop24ReturnPolicy")),
    mobile: dynamic(() => import("./Mobile24ReturnPolicy")),
  },
  "warranty-policy": {
    desktop: dynamic(() => import("./Desktop25WarrantyPolicy")),
    mobile: dynamic(() => import("./Mobile25WarrantyPolicy")),
  },
  "privacy-policy": {
    desktop: dynamic(() => import("./Desktop26PrivacyPolicy")),
    mobile: dynamic(() => import("./Mobile26PrivacyPolicy")),
  },
  "terms-of-use": {
    desktop: dynamic(() => import("./Desktop27TermsOfUse")),
    mobile: dynamic(() => import("./Mobile27TermsOfUse")),
  },
  "service-centres": {
    desktop: dynamic(() => import("./Desktop28ServiceCentres")),
    mobile: dynamic(() => import("./Mobile28ServiceCentres")),
  },
  blogs: {
    desktop: dynamic(() => import("./Desktop29Blogs")),
    mobile: dynamic(() => import("./Mobile29Blogs")),
  },
  "blog-detail": {
    desktop: dynamic(() => import("./Desktop30BlogDetail")),
    mobile: dynamic(() => import("./Mobile30BlogDetail")),
  },
  "navigation-drawer": {
    mobile: dynamic(() => import("./Mobile31NavigationDrawer")),
  },
  "filter-panel": { mobile: dynamic(() => import("./Mobile32FilterPanel")) },
  "all-categories-menu": {
    desktop: dynamic(() => import("./Desktop31AllCategoriesMenu")),
  },
  "import-insights-article": {
    desktop: dynamic(() => import("./Desktop33ImportInsightsArticle")),
    mobile: dynamic(() => import("./Mobile33ImportInsightsArticle")),
  },
  "laptop-buying-guide": {
    desktop: dynamic(() => import("./Desktop34LaptopBuyingGuide")),
    mobile: dynamic(() => import("./Mobile34LaptopBuyingGuide")),
  },
  "product-detail-tab-plus": {
    desktop: dynamic(() => import("./DesktopProductDetailTabPlus")),
    mobile: dynamic(() => import("./MobileProductDetailTabPlus")),
  },
  "product-detail-pulse-go-speaker": {
    desktop: dynamic(() => import("./DesktopProductDetailPulseGoSpeaker")),
    mobile: dynamic(() => import("./MobileProductDetailPulseGoSpeaker")),
  },
  "product-detail-active-pro-watch": {
    desktop: dynamic(() => import("./DesktopProductDetailActiveProWatch")),
    mobile: dynamic(() => import("./MobileProductDetailActiveProWatch")),
  },
  "product-detail-ultra-book": {
    desktop: dynamic(() => import("./DesktopProductDetailUltraBook")),
    mobile: dynamic(() => import("./MobileProductDetailUltraBook")),
  },
  "product-detail-studio-anc-headphones": {
    desktop: dynamic(() => import("./DesktopProductDetailStudioAncHeadphones")),
    mobile: dynamic(() => import("./MobileProductDetailStudioAncHeadphones")),
  },
  "product-detail-pro-drive-cordless-drill": {
    desktop: dynamic(
      () => import("./DesktopProductDetailProDriveCordlessDrill"),
    ),
    mobile: dynamic(() => import("./MobileProductDetailProDriveCordlessDrill")),
  },
  "product-detail-steel-electric-kettle": {
    desktop: dynamic(() => import("./DesktopProductDetailSteelElectricKettle")),
    mobile: dynamic(() => import("./MobileProductDetailSteelElectricKettle")),
  },
  "product-detail-urban-travel-backpack": {
    desktop: dynamic(() => import("./DesktopProductDetailUrbanTravelBackpack")),
    mobile: dynamic(() => import("./MobileProductDetailUrbanTravelBackpack")),
  },
  "brand-products-tbi": {
    desktop: dynamic(() => import("./DesktopBrandProductsTbi")),
    mobile: dynamic(() => import("./MobileBrandProductsTbi")),
  },
  "brand-products-nova": {
    desktop: dynamic(() => import("./DesktopBrandProductsNova")),
    mobile: dynamic(() => import("./MobileBrandProductsNova")),
  },
  "brand-products-pulse": {
    desktop: dynamic(() => import("./DesktopBrandProductsPulse")),
    mobile: dynamic(() => import("./MobileBrandProductsPulse")),
  },
  "brand-products-active": {
    desktop: dynamic(() => import("./DesktopBrandProductsActive")),
    mobile: dynamic(() => import("./MobileBrandProductsActive")),
  },
  "brand-products-studio": {
    desktop: dynamic(() => import("./DesktopBrandProductsStudio")),
    mobile: dynamic(() => import("./MobileBrandProductsStudio")),
  },
  "brand-products-prodrive": {
    desktop: dynamic(() => import("./DesktopBrandProductsProdrive")),
    mobile: dynamic(() => import("./MobileBrandProductsProdrive")),
  },
  "brand-products-ultra": {
    desktop: dynamic(() => import("./DesktopBrandProductsUltra")),
    mobile: dynamic(() => import("./MobileBrandProductsUltra")),
  },
  "brand-products-urban": {
    desktop: dynamic(() => import("./DesktopBrandProductsUrban")),
    mobile: dynamic(() => import("./MobileBrandProductsUrban")),
  },
  "brand-products-tab-plus": {
    desktop: dynamic(() => import("./DesktopBrandProductsTabPlus")),
    mobile: dynamic(() => import("./MobileBrandProductsTabPlus")),
  },
  "brand-products-steel": {
    desktop: dynamic(() => import("./DesktopBrandProductsSteel")),
    mobile: dynamic(() => import("./MobileBrandProductsSteel")),
  },
};
export { destinations } from "./destinations";
