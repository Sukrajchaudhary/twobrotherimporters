const { chromium } = require("playwright-core");
(async () => {
  const b = await chromium.launch({ channel: "msedge", headless: true });
  try {
    const p = await b.newPage({ viewport: { width: 1440, height: 950 } });
    p.setDefaultTimeout(15000);
    const failures = [];
    p.on("pageerror", (e) => failures.push(e.message.slice(0, 120)));
    await p.goto("http://localhost:3088", { waitUntil: "domcontentloaded" });
    await p.waitForSelector("[data-product] img", { timeout: 60000 });
    for (const width of [1440, 390]) {
      await p.setViewportSize({ width, height: 950 });
      await p.waitForTimeout(500);
      console.log(
        width,
        await p.evaluate(() => [
          document.body.scrollHeight,
          document.body.scrollWidth,
          Array.from(document.images).filter((i) => i.complete && !i.naturalWidth).length,
          Array.from(
            document.querySelectorAll(
              '[data-name="Header"],[data-name="Footer"],[data-name^="Product ·"]',
            ),
          )
            .slice(0, 3)
            .map((e) => [e.offsetHeight, e.scrollHeight]),
        ]),
      );
      await p.screenshot({
        path: process.env.TEMP + "/store" + width + ".png",
      });
      const card = p.locator("[data-product]").first();
      const title = await card.locator("img").first().getAttribute("alt");
      await card.locator('[data-name="Button · Add to cart"]').click();
      const order = await p.getByText("Order on WhatsApp").getAttribute("href");
      if (!title || !new URL(order).searchParams.get("text")?.includes(title))
        throw new Error("Order mismatch");
      await p.keyboard.press("Escape");
      await p.evaluate(() => scrollTo(0, 0));
    }
    await p.locator("form input").fill("laptop");
    await p.keyboard.press("Enter");
    await p.waitForSelector('[data-product="UltraBook"]');
    console.log(p.url());
    const pages = {
      home: {
        mobile: "Mobile01HomepageWhatsAppStorefront",
        desktop: "DesktopHome",
      },
      "product-detail-nova-xpro5g": {
        desktop: "DesktopProductDetailNovaXPro5G",
        mobile: "MobileProductDetailNovaXPro5G",
      },
      "all-categories": {
        desktop: "Desktop02AllCategories",
        mobile: "Mobile02AllCategories",
      },
      "category-listing-filters": {
        desktop: "Desktop03CategoryListingFilters",
        mobile: "Mobile03CategoryListingFilters",
      },
      "search-results": {
        desktop: "Desktop04SearchResults",
        mobile: "Mobile04SearchResults",
      },
      "all-brands": {
        desktop: "Desktop05AllBrands",
        mobile: "Mobile05AllBrands",
      },
      "brand-products": {
        desktop: "Desktop06BrandProducts",
        mobile: "Mobile06BrandProducts",
      },
      "product-detail": {
        desktop: "Desktop07ProductDetail",
        mobile: "Mobile07ProductDetail",
      },
      "import-export-services": {
        desktop: "Desktop19ImportExportServices",
        mobile: "Mobile19ImportExportServices",
      },
      "request-aquotation": {
        desktop: "Desktop20RequestAQuotation",
        mobile: "Mobile20RequestAQuotation",
      },
      "about-us": { desktop: "Desktop21AboutUs", mobile: "Mobile21AboutUs" },
      "contact-us": {
        desktop: "Desktop22ContactUs",
        mobile: "Mobile22ContactUs",
      },
      "help-fa-qs": {
        desktop: "Desktop23HelpFaQs",
        mobile: "Mobile23HelpFaQs",
      },
      "return-policy": {
        desktop: "Desktop24ReturnPolicy",
        mobile: "Mobile24ReturnPolicy",
      },
      "warranty-policy": {
        desktop: "Desktop25WarrantyPolicy",
        mobile: "Mobile25WarrantyPolicy",
      },
      "privacy-policy": {
        desktop: "Desktop26PrivacyPolicy",
        mobile: "Mobile26PrivacyPolicy",
      },
      "terms-of-use": {
        desktop: "Desktop27TermsOfUse",
        mobile: "Mobile27TermsOfUse",
      },
      "service-centres": {
        desktop: "Desktop28ServiceCentres",
        mobile: "Mobile28ServiceCentres",
      },
      blogs: { desktop: "Desktop29Blogs", mobile: "Mobile29Blogs" },
      "blog-detail": {
        desktop: "Desktop30BlogDetail",
        mobile: "Mobile30BlogDetail",
      },
      "navigation-drawer": { mobile: "Mobile31NavigationDrawer" },
      "filter-panel": { mobile: "Mobile32FilterPanel" },
      "all-categories-menu": { desktop: "Desktop31AllCategoriesMenu" },
      "import-insights-article": {
        desktop: "Desktop33ImportInsightsArticle",
        mobile: "Mobile33ImportInsightsArticle",
      },
      "laptop-buying-guide": {
        desktop: "Desktop34LaptopBuyingGuide",
        mobile: "Mobile34LaptopBuyingGuide",
      },
      "product-detail-tab-plus": {
        desktop: "DesktopProductDetailTabPlus",
        mobile: "MobileProductDetailTabPlus",
      },
      "product-detail-pulse-go-speaker": {
        desktop: "DesktopProductDetailPulseGoSpeaker",
        mobile: "MobileProductDetailPulseGoSpeaker",
      },
      "product-detail-active-pro-watch": {
        desktop: "DesktopProductDetailActiveProWatch",
        mobile: "MobileProductDetailActiveProWatch",
      },
      "product-detail-ultra-book": {
        desktop: "DesktopProductDetailUltraBook",
        mobile: "MobileProductDetailUltraBook",
      },
      "product-detail-studio-anc-headphones": {
        desktop: "DesktopProductDetailStudioAncHeadphones",
        mobile: "MobileProductDetailStudioAncHeadphones",
      },
      "product-detail-pro-drive-cordless-drill": {
        desktop: "DesktopProductDetailProDriveCordlessDrill",
        mobile: "MobileProductDetailProDriveCordlessDrill",
      },
      "product-detail-steel-electric-kettle": {
        desktop: "DesktopProductDetailSteelElectricKettle",
        mobile: "MobileProductDetailSteelElectricKettle",
      },
      "product-detail-urban-travel-backpack": {
        desktop: "DesktopProductDetailUrbanTravelBackpack",
        mobile: "MobileProductDetailUrbanTravelBackpack",
      },
      "brand-products-tbi": {
        desktop: "DesktopBrandProductsTbi",
        mobile: "MobileBrandProductsTbi",
      },
      "brand-products-nova": {
        desktop: "DesktopBrandProductsNova",
        mobile: "MobileBrandProductsNova",
      },
      "brand-products-pulse": {
        desktop: "DesktopBrandProductsPulse",
        mobile: "MobileBrandProductsPulse",
      },
      "brand-products-active": {
        desktop: "DesktopBrandProductsActive",
        mobile: "MobileBrandProductsActive",
      },
      "brand-products-studio": {
        desktop: "DesktopBrandProductsStudio",
        mobile: "MobileBrandProductsStudio",
      },
      "brand-products-prodrive": {
        desktop: "DesktopBrandProductsProdrive",
        mobile: "MobileBrandProductsProdrive",
      },
      "brand-products-ultra": {
        desktop: "DesktopBrandProductsUltra",
        mobile: "MobileBrandProductsUltra",
      },
      "brand-products-urban": {
        desktop: "DesktopBrandProductsUrban",
        mobile: "MobileBrandProductsUrban",
      },
      "brand-products-tab-plus": {
        desktop: "DesktopBrandProductsTabPlus",
        mobile: "MobileBrandProductsTabPlus",
      },
      "brand-products-steel": {
        desktop: "DesktopBrandProductsSteel",
        mobile: "MobileBrandProductsSteel",
      },
    };
    for (let width of [390, 1440]) {
      await p.setViewportSize({ width, height: 950 });
      let count = 0;
      for (let [slug, sizes] of Object.entries(pages)) {
        if (!sizes[width === 390 ? "mobile" : "desktop"]) continue;
        await p.evaluate((hash) => {
          location.hash = hash;
        }, slug);
        await p.waitForTimeout(160);
        const result = await p.evaluate(() => ({
          empty: document.body.innerText.length < 10,
          broken: Array.from(document.images).filter(
            (i) => i.complete && !i.naturalWidth,
          ).length,
          width: document.body.scrollWidth,
        }));
        if (result.empty || result.broken || result.width > width + 1)
          failures.push({ slug, width, result });
        count++;
      }
      console.log(width, count);
    }
    if (failures.length) throw new Error(JSON.stringify(failures));
  } finally {
    await b.close();
  }
})();
