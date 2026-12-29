"use client";

import {
  ArrowUp,
  ArrowUpRight,
  MapPin,
  MessageCircle,
  Phone,
} from "lucide-react";
import { address, mapsUrl } from "./StoreLocation";
import { cn } from "@/lib/utils";

const sections = [
  {
    title: "Explore",
    links: [
      ["All categories", "all-categories"],
      ["Brands", "all-brands"],
      ["Import & export", "import-export-services"],
      ["About us", "about-us"],
      ["Blogs", "blogs"],
    ],
  },
  {
    title: "Customer care",
    links: [
      ["Contact us", "contact-us"],
      ["Help & FAQs", "help-fa-qs"],
      ["Returns", "return-policy"],
      ["Warranty", "warranty-policy"],
      ["Service centres", "service-centres"],
    ],
  },
];
const searches = [
  "Smartphones",
  "Earbuds",
  "Headphones",
  "Smartwatches",
  "Speakers",
];
export const support =
  "https://wa.me/9779741660157?text=" +
  encodeURIComponent(
    "Hello 2 Brothers Importers! I would like help with a product or an order.",
  );

export function Footer({ className }: { className?: string }) {
  return (
    <footer
      data-name="Footer"
      className={cn(
        className,
        "@container h-auto w-full shrink-0 overflow-clip rounded-lg bg-[#091c38] text-sm text-blue-100/85",
      )}
    >
      <div className="bg-[radial-gradient(ellipse_at_top_left,#123664,transparent_58%)] px-5 pb-16 @3xl:px-12 @3xl:pb-0">
        <div className="grid grid-cols-2 gap-x-5 gap-y-8 py-8 @3xl:grid-cols-[1.5fr_1fr_1fr_1.2fr] @3xl:gap-x-14 @3xl:py-12">
          <div className="col-span-2 @3xl:col-span-1">
            <a href="#home" className="inline-flex items-center gap-3">
              <img
                src="/c15be5a51b8a9753.png"
                alt=""
                className="size-14 rounded-full bg-white p-1 object-contain"
              />
              <span className="text-lg font-extrabold leading-tight text-white">
                2 BROTHERS
                <span className="block text-xs font-bold tracking-[0.19em] text-[#f6bb23]">
                  IMPORTERS
                </span>
              </span>
            </a>
            <p className="mt-4 max-w-[315px] leading-6">
              Shop imported electronics, tools and everyday essentials, or talk
              to our team about sourcing products for your business.
            </p>
          </div>
          {sections.map(({ title, links }) => (
            <nav key={title} aria-label={title}>
              <h2 className="mb-4 text-base font-bold text-white">{title}</h2>
              <ul className="space-y-3">
                {links.map(([label, slug]) => (
                  <li key={slug}>
                    <a
                      className="transition-colors hover:text-amber-300"
                      href={"#" + slug}
                    >
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
          <div className="col-span-2 @3xl:col-span-1">
            <h2 className="mb-4 text-base font-bold text-white">
              Get in touch
            </h2>
            <a
              href={mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-start gap-3 leading-6 hover:text-white"
            >
              <MapPin className="mt-0.5 shrink-0 text-amber-400" size={18} />
              {address}
            </a>
            <a
              href="tel:+9779741660157"
              className="mt-3 flex items-center gap-3 hover:text-white"
            >
              <Phone size={18} className="text-amber-400" />
              +977 9741660157
            </a>
            <a
              href={support}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex h-11 items-center gap-2 rounded-full bg-[#f6bb23] px-5 font-semibold text-[#091c38] transition-colors hover:bg-amber-300"
            >
              <MessageCircle size={18} /> WhatsApp support{" "}
              <ArrowUpRight size={16} />
            </a>
          </div>
        </div>
        <nav
          aria-label="Popular searches"
          className="flex flex-wrap items-center gap-2 border-y border-white/15 py-5"
        >
          <h2 className="mr-3 w-full font-semibold text-white @3xl:w-auto">
            Popular searches
          </h2>
          {searches.map((term) => (
            <a
              key={term}
              href={"#search/" + term}
              className="rounded-full border border-white/15 bg-white/5 px-3.5 py-2 text-xs transition-colors hover:bg-white/15 hover:text-white"
            >
              {term}
            </a>
          ))}
        </nav>
        <div className="flex flex-wrap items-center justify-between gap-4 py-5 text-xs @3xl:pr-16">
          <p className="order-last w-full text-blue-200/75 @3xl:order-first @3xl:w-auto">
            © 2026 2 Brothers Importers. All rights reserved.
          </p>
          <div className="flex gap-5 @3xl:ml-auto @3xl:mr-6">
            <a href="#privacy-policy" className="hover:text-white">
              Privacy policy
            </a>
            <a href="#terms-of-use" className="hover:text-white">
              Terms of use
            </a>
          </div>
          <button
            type="button"
            className="flex items-center gap-2 font-medium text-white hover:text-amber-300"
            onClick={() =>
              window.scrollTo({
                top: 0,
                behavior: window.matchMedia("(prefers-reduced-motion: reduce)")
                  .matches
                  ? "instant"
                  : "smooth",
              })
            }
          >
            Back to top{" "}
            <ArrowUp className="size-8 rounded-full border border-white/25 p-1.5" />
          </button>
        </div>
      </div>
    </footer>
  );
}
