"use client";

import {
  Smartphone,
  Tablet,
  Headphones,
  Watch,
  Laptop,
  Monitor,
  Headset,
  Speaker,
  Plug,
  BatteryCharging,
  Drill,
  CookingPot,
  Backpack,
  ChevronRight,
  ChevronDown,
  LayoutGrid,
  Menu,
  ArrowUpRight,
} from "lucide-react";
import { Button } from "./ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "./ui/dropdown-menu";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetTitle,
  SheetTrigger,
} from "./ui/sheet";
import { cn } from "@/lib/utils";

const categories = [
  ["Smartphones", Smartphone],
  ["Tablets", Tablet],
  ["Earbuds", Headset],
  ["Smartwatches", Watch],
  ["Laptops", Laptop],
  ["Desktops & Mini PCs", Monitor],
  ["Headphones", Headphones],
  ["Speakers", Speaker],
  ["Chargers", Plug],
  ["Power Banks", BatteryCharging],
  ["Power tools", Drill],
  ["Home appliances", CookingPot],
  ["Lifestyle", Backpack],
] as const;

const categoryUrl = (name: string) => "#search/" + encodeURIComponent(name);

function CategoryLinks({ mobile = false }: { mobile?: boolean }) {
  return categories.map(([label, Icon]) => {
    const link = (
      <a
        href={categoryUrl(label)}
        className={cn(
          "flex cursor-pointer items-center rounded-lg border border-slate-100 bg-slate-50 font-medium transition-colors hover:border-blue-200 hover:bg-blue-50 hover:text-blue-700",
          mobile
            ? "min-h-20 flex-col justify-center gap-2 p-2 text-center text-xs"
            : "min-h-14 gap-2 px-3 py-2 text-sm",
        )}
      >
        <Icon size={20} className="size-5 shrink-0 text-blue-600" />
        {label}
        {!mobile && (
          <ChevronRight size={15} className="ml-auto shrink-0 text-slate-400" />
        )}
      </a>
    );
    return mobile ? (
      <SheetClose key={label} asChild>
        {link}
      </SheetClose>
    ) : (
      <DropdownMenuItem key={label} asChild>
        {link}
      </DropdownMenuItem>
    );
  });
}

export function MobileCategories({ iconOnly = false }: { iconOnly?: boolean }) {
  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button
          variant="ghost"
          aria-label={iconOnly ? "Open menu" : "All Categories"}
          className={
            iconOnly
              ? "size-11 p-0"
              : "h-full gap-1 px-0 text-xs font-bold text-[#1453d8]"
          }
        >
          {iconOnly ? (
            <Menu size={22} />
          ) : (
            <>
              All Categories <ChevronDown size={13} />
            </>
          )}
        </Button>
      </SheetTrigger>
      <SheetContent side="left">
        <SheetTitle className="mb-4 text-lg font-bold">
          All Categories
        </SheetTitle>
        <nav aria-label="Browse categories" className="space-y-1">
          <SheetClose asChild>
            <a
              className="flex items-center gap-3 rounded-lg bg-blue-50 px-3 py-3 text-sm font-semibold text-blue-700"
              href="#all-categories"
            >
              <LayoutGrid size={18} />
              View all categories
            </a>
          </SheetClose>
          <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-3">
            <CategoryLinks mobile />
          </div>
          <div className="my-3 border-t border-slate-200" />
          {Object.entries({
            "Import / Export": "import-export-services",
            Brands: "all-brands",
            Blogs: "blogs",
            "Help & Support": "help-fa-qs",
          }).map(([name, slug]) => (
            <SheetClose key={slug} asChild>
              <a
                href={"#" + slug}
                className="block px-3 py-2.5 text-sm font-semibold"
              >
                {name}
              </a>
            </SheetClose>
          ))}
          <SheetClose asChild>
            <a
              href="https://wa.me/9779741660157"
              target="_blank"
              rel="noopener noreferrer"
              className="block px-3 py-2.5 text-sm font-semibold text-emerald-700"
            >
              WhatsApp support
            </a>
          </SheetClose>
        </nav>
      </SheetContent>
    </Sheet>
  );
}

export function CategoryNav({ mobile = false }: { mobile?: boolean }) {
  return (
    <nav
      aria-label="Product categories"
      className={cn(
        "flex w-full items-center whitespace-nowrap bg-white font-medium",
        mobile ? "h-[35px] gap-4 px-4 text-xs" : "h-12 gap-5 px-9 text-sm",
      )}
    >
      {mobile ? (
        <MobileCategories />
      ) : (
        <DropdownMenu modal={false}>
          <DropdownMenuTrigger asChild>
            <Button
              variant="ghost"
              className="group shrink-0 gap-1.5 px-0 font-bold text-[#1453d8] hover:bg-transparent"
            >
              All Categories{" "}
              <ChevronDown
                size={16}
                className="transition-transform group-data-[state=open]:rotate-180"
              />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent
            align="start"
            sideOffset={6}
            collisionPadding={12}
            className="w-[min(960px,92vw)] rounded-lg border-slate-200 p-4 shadow-xl"
          >
            <DropdownMenuItem asChild>
              <a
                href="#all-categories"
                className="flex min-h-10 items-center gap-3 rounded-lg px-3 font-semibold text-blue-700"
              >
                <LayoutGrid size={18} />
                View all categories
                <ArrowUpRight className="ml-auto" size={16} />
              </a>
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <div className="mt-3 grid grid-cols-3 gap-3 lg:grid-cols-4">
              <CategoryLinks />
            </div>
          </DropdownMenuContent>
        </DropdownMenu>
      )}
      <div className="flex h-full min-w-0 flex-1 items-center justify-between gap-5 overflow-x-auto overscroll-x-contain [scrollbar-width:none]">
        {categories.slice(0, mobile ? categories.length : 10).map(([name]) => (
          <a
            key={name}
            href={categoryUrl(name)}
            className="flex h-full shrink-0 items-center hover:text-blue-700"
          >
            {name}
          </a>
        ))}
        <a
          href="#import-export-services"
          className="flex h-full shrink-0 items-center gap-1 hover:text-blue-700"
        >
          Import / Export <ChevronRight size={14} />
        </a>
      </div>
    </nav>
  );
}
