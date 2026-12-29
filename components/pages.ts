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
export const destinations: Record<string, string> = {
  "21:1197": "home",
  "37:7983": "product-detail-nova-xpro5g",
  "22:1223": "all-categories",
  "22:1336": "category-listing-filters",
  "22:1629": "search-results",
  "22:1861": "all-brands",
  "22:1966": "brand-products",
  "22:2259": "product-detail",
  "22:2525": "all-categories",
  "22:2632": "category-listing-filters",
  "22:2849": "search-results",
  "22:3039": "all-brands",
  "22:3138": "brand-products",
  "22:3355": "product-detail",
  "24:3879": "import-export-services",
  "24:3981": "request-aquotation",
  "24:4092": "about-us",
  "24:4176": "contact-us",
  "24:4279": "help-fa-qs",
  "24:4367": "return-policy",
  "24:4450": "warranty-policy",
  "24:4533": "privacy-policy",
  "24:4616": "terms-of-use",
  "24:4699": "service-centres",
  "24:4783": "blogs",
  "24:4873": "blog-detail",
  "24:5194": "import-export-services",
  "24:5290": "request-aquotation",
  "24:5392": "about-us",
  "24:5467": "contact-us",
  "24:5561": "help-fa-qs",
  "24:5640": "return-policy",
  "24:5714": "warranty-policy",
  "24:5788": "privacy-policy",
  "24:5862": "terms-of-use",
  "24:5936": "service-centres",
  "24:6011": "blogs",
  "24:6092": "blog-detail",
  "25:5396": "navigation-drawer",
  "25:5457": "filter-panel",
  "25:5488": "all-categories-menu",
  "35:5787": "import-insights-article",
  "35:5870": "laptop-buying-guide",
  "35:5953": "import-insights-article",
  "35:6027": "laptop-buying-guide",
  "37:8188": "product-detail-tab-plus",
  "37:8389": "product-detail-pulse-go-speaker",
  "37:8590": "product-detail-active-pro-watch",
  "37:8791": "product-detail-ultra-book",
  "37:8992": "product-detail-studio-anc-headphones",
  "37:9193": "product-detail-pro-drive-cordless-drill",
  "37:9394": "product-detail-steel-electric-kettle",
  "37:9595": "product-detail-urban-travel-backpack",
  "37:9796": "product-detail-nova-xpro5g",
  "37:9924": "product-detail-tab-plus",
  "37:10050": "product-detail-pulse-go-speaker",
  "37:10176": "product-detail-active-pro-watch",
  "37:10302": "product-detail-ultra-book",
  "37:10428": "product-detail-studio-anc-headphones",
  "37:10554": "product-detail-pro-drive-cordless-drill",
  "37:10680": "product-detail-steel-electric-kettle",
  "37:10806": "product-detail-urban-travel-backpack",
  "36:6182": "brand-products-tbi",
  "36:6434": "brand-products-nova",
  "36:6532": "brand-products-pulse",
  "36:6630": "brand-products-active",
  "36:6728": "brand-products-studio",
  "36:6826": "brand-products-prodrive",
  "36:6924": "brand-products-ultra",
  "36:7022": "brand-products-urban",
  "36:7120": "brand-products-tab-plus",
  "36:7217": "brand-products-steel",
  "36:7314": "brand-products-tbi",
  "36:7564": "brand-products-nova",
  "36:7657": "brand-products-pulse",
  "36:7750": "brand-products-active",
  "36:7843": "brand-products-studio",
  "36:7936": "brand-products-prodrive",
  "36:8029": "brand-products-ultra",
  "36:8122": "brand-products-urban",
  "36:8215": "brand-products-tab-plus",
  "36:8307": "brand-products-steel",
  "21:182": "home",
};
export const products: Record<
  string,
  { title: string; img: string; price: number; detail: string }
> = {
  StudioAncHeadphones: {
    title: "Studio ANC Headphones",
    img: "/d3a1f6b158314d90.png",
    price: 8999,
    detail: "37:8992",
  },
  UltraBook: {
    title: "UltraBook 14",
    img: "/f4e00e4be8565eb6.png",
    price: 89999,
    detail: "37:8791",
  },
  ActiveProWatch: {
    title: "Active Pro Watch",
    img: "/dc9a169e3575c31a.png",
    price: 7999,
    detail: "37:8590",
  },
  PulseGoSpeaker: {
    title: "PulseGo Speaker",
    img: "/758b98a4c99a2112.png",
    price: 5999,
    detail: "37:8389",
  },
  AirBudsProAnc: {
    title: "AirBuds Pro ANC",
    img: "/5152212562db8871.png",
    price: 4999,
    detail: "22:2259",
  },
  NovaXPro5G: {
    title: "Nova X Pro 5G",
    img: "/7817c77217af508f.png",
    price: 42999,
    detail: "37:7983",
  },
  TabPlus: {
    title: "Tab Plus 11",
    img: "/e5437faaf24b7098.png",
    price: 29999,
    detail: "37:8188",
  },
  UrbanTravelBackpack: {
    title: "Urban Travel Backpack",
    img: "/e46b6b626dc98402.png",
    price: 3999,
    detail: "37:9595",
  },
  SteelElectricKettle: {
    title: "Steel Electric Kettle",
    img: "/95ab59abe229aae0.png",
    price: 2499,
    detail: "37:9394",
  },
  ProDriveCordlessDrill: {
    title: "ProDrive Cordless Drill",
    img: "/47020e469d098a19.png",
    price: 6499,
    detail: "37:9193",
  },
};
