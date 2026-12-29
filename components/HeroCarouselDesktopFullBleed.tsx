import { useState, useEffect } from "react";
type HeroCarouselDesktopFullBleedProps = {
  className?: string;
  slide?: "1" | "2" | "3";
};

export default function HeroCarouselDesktopFullBleed({
  className,
  slide: initial = "1",
}: HeroCarouselDesktopFullBleedProps) {
  const [slide, setSlide] = useState(initial);
  useEffect(() => {
    const timer = setInterval(
      () => setSlide((v) => (v === "3" ? "1" : v === "1" ? "2" : "3")),
      6500,
    );
    return () => clearInterval(timer);
  }, []);
  const is1 = slide === "1";
  const is2 = slide === "2";
  const is3 = slide === "3";
  return (
    <div
      className={
        className ||
        `h-[440px] overflow-clip rounded-lg relative w-[1440px] ${is3 ? "bg-[#092247]" : "bg-[#08182e]"}`
      }
      id={is3 ? "node-31_5490" : is2 ? "node-31_5475" : "node-31_5460"}
    >
      <div
        className="absolute h-[440px] left-0 top-0 w-[1440px]"
        id={is3 ? "node-31_5491" : is2 ? "node-31_5476" : "node-31_5461"}
        data-name="Campaign photo"
      >
        <img
          alt=""
          className="absolute inset-0 max-w-none object-cover pointer-events-none size-full"
          src={
            is3
              ? "/06daa200d90db7be.png"
              : is2
                ? "/ce34ca1f267e6d5f.png"
                : "/0b7e1dd6e50d1623.png"
          }
        />
      </div>
      <div
        className="absolute bg-linear-to-r from-[#040a1ab8] h-[440px] left-0 to-[#040a1a00] top-0 via-[#040a1a52] via-[47%] w-[1440px]"
        id={is3 ? "node-31_5492" : is2 ? "node-31_5477" : "node-31_5462"}
        data-name="Readability overlay"
      />
      <div
        className="absolute flex flex-col gap-[16px] items-start left-[64px] top-[62px] w-[645px]"
        id={is3 ? "node-31_5493" : is2 ? "node-31_5478" : "node-31_5463"}
        data-name="Campaign copy"
      >
        <p
          className="font-bold leading-[normal] relative shrink-0 text-[#f6bb23] text-[13px] w-[645px]"
          id={is3 ? "node-31_5494" : is2 ? "node-31_5479" : "node-31_5464"}
        >
          {is3
            ? "GLOBAL SOURCING · NEPAL"
            : is2
              ? "SOUND WITHOUT LIMITS"
              : "SMART TECH, BETTER LIVING"}
        </p>
        <div
          className="font-extrabold leading-[0] relative shrink-0 text-[52px] text-white w-[645px]"
          id={is3 ? "node-31_5495" : is2 ? "node-31_5480" : "node-31_5465"}
        >
          <p className="leading-[normal] mb-0">
            {is3
              ? "From the world,"
              : is2
                ? "Experience sound"
                : "The next generation"}
          </p>
          <p className="leading-[normal]">
            {is3
              ? "straight to you."
              : is2
                ? "without compromise."
                : "of mobile is here."}
          </p>
        </div>
        <p
          className="font-normal leading-[normal] relative shrink-0 text-[#e3ebf7] text-[17px] w-[645px]"
          id={is3 ? "node-31_5496" : is2 ? "node-31_5481" : "node-31_5466"}
        >
          {is3
            ? "Reliable imports, trusted products and business sourcing."
            : is2
              ? "Discover premium audio built for every moment."
              : "Powerful performance. Premium design. Shop our latest smartphones."}
        </p>
        <a
          className="bg-[#f6bb23] block cursor-pointer h-[48px] relative rounded-[8px] shrink-0 w-[208px]"
          id={is3 ? "node-31_5497" : is2 ? "node-31_5482" : "node-31_5467"}
          href={
            is3
              ? "#import-export-services"
              : is2
                ? "#brand-products-studio"
                : "#brand-products-nova"
          }
          data-name="Campaign action"
        >
          <p
            className="-translate-x-1/2 absolute font-semibold leading-[normal] left-[104px] text-[#0a1f42] text-[14px] text-center top-[15.5px] w-[200px] whitespace-pre-wrap"
            id={is3 ? "node-31_5498" : is2 ? "node-31_5483" : "node-31_5468"}
          >
            {is3
              ? "Explore imports  →"
              : is2
                ? "Shop audio  →"
                : "Shop smartphones  →"}
          </p>
        </a>
      </div>
      {["2", "3"].includes(slide) && (
        <button
          className="absolute block cursor-pointer left-[684px] size-[24px] top-[406px]"
          id={is3 ? "node-31_5499" : "node-31_5484"}
          aria-label="Go to slide 1"
          data-name="Go to slide 1"
          onClick={() => setSlide("1")}
        >
          <div
            className="absolute bg-[#bcc8da] h-[6px] left-[8px] rounded-[3px] top-[9px] w-[8px]"
            id={is3 ? "node-31_5500" : "node-31_5485"}
            data-name="Indicator"
          />
        </button>
      )}
      {is1 && (
        <div
          className="absolute left-[684px] size-[24px] top-[406px]"
          aria-label="Go to slide 1"
          data-name="Go to slide 1"
          onClick={() => setSlide("1")}
        >
          <div
            className="absolute bg-[#f6bb23] h-[6px] left-[2px] rounded-[3px] top-[9px] w-[20px]"
            data-name="Indicator"
          />
        </div>
      )}
      {["1", "3"].includes(slide) && (
        <button
          className="absolute block cursor-pointer left-[708px] size-[24px] top-[406px]"
          id={is3 ? "node-31_5501" : "node-31_5471"}
          aria-label="Go to slide 2"
          data-name="Go to slide 2"
          onClick={() => setSlide("2")}
        >
          <div
            className="absolute bg-[#bcc8da] h-[6px] left-[8px] rounded-[3px] top-[9px] w-[8px]"
            id={is3 ? "node-31_5502" : "node-31_5472"}
            data-name="Indicator"
          />
        </button>
      )}
      {is1 && (
        <>
          <button
            className="absolute block cursor-pointer left-[732px] size-[24px] top-[406px]"
            aria-label="Go to slide 3"
            data-name="Go to slide 3"
            onClick={() => setSlide("3")}
          >
            <div
              className="absolute bg-[#bcc8da] h-[6px] left-[8px] rounded-[3px] top-[9px] w-[8px]"
              data-name="Indicator"
            />
          </button>
          <button
            className="absolute bg-white block cursor-pointer left-[12px] opacity-90 rounded-full size-[40px] top-[200px]"
            aria-label="Previous slide"
            data-name="Previous slide"
            onClick={() => setSlide(is1 ? "3" : is2 ? "1" : "2")}
          >
            <p className="-translate-x-1/2 absolute font-semibold leading-[normal] left-[20px] text-[#0a1f42] text-[25px] text-center top-[5px] w-[32px]">
              ‹
            </p>
          </button>
          <button
            className="absolute bg-white block cursor-pointer left-[1388px] opacity-90 rounded-full size-[40px] top-[200px]"
            aria-label="Next slide"
            data-name="Next slide"
            onClick={() => setSlide(is1 ? "2" : is2 ? "3" : "1")}
          >
            <p className="-translate-x-1/2 absolute font-semibold leading-[normal] left-[20px] text-[#0a1f42] text-[25px] text-center top-[5px] w-[32px]">
              ›
            </p>
          </button>
        </>
      )}
      {is2 && (
        <>
          <div
            className="absolute left-[708px] size-[24px] top-[406px]"
            aria-label="Go to slide 2"
            data-name="Go to slide 2"
            onClick={() => setSlide("2")}
          >
            <div
              className="absolute bg-[#f6bb23] h-[6px] left-[2px] rounded-[3px] top-[9px] w-[20px]"
              data-name="Indicator"
            />
          </div>
          <button
            className="absolute block cursor-pointer left-[732px] size-[24px] top-[406px]"
            aria-label="Go to slide 3"
            data-name="Go to slide 3"
            onClick={() => setSlide("3")}
          >
            <div
              className="absolute bg-[#bcc8da] h-[6px] left-[8px] rounded-[3px] top-[9px] w-[8px]"
              data-name="Indicator"
            />
          </button>
          <button
            className="absolute bg-white block cursor-pointer left-[12px] opacity-90 rounded-full size-[40px] top-[200px]"
            aria-label="Previous slide"
            data-name="Previous slide"
            onClick={() => setSlide(is1 ? "3" : is2 ? "1" : "2")}
          >
            <p className="-translate-x-1/2 absolute font-semibold leading-[normal] left-[20px] text-[#0a1f42] text-[25px] text-center top-[5px] w-[32px]">
              ‹
            </p>
          </button>
          <button
            className="absolute bg-white block cursor-pointer left-[1388px] opacity-90 rounded-full size-[40px] top-[200px]"
            aria-label="Next slide"
            data-name="Next slide"
            onClick={() => setSlide(is1 ? "2" : is2 ? "3" : "1")}
          >
            <p className="-translate-x-1/2 absolute font-semibold leading-[normal] left-[20px] text-[#0a1f42] text-[25px] text-center top-[5px] w-[32px]">
              ›
            </p>
          </button>
        </>
      )}
      {is3 && (
        <>
          <div
            className="absolute left-[732px] size-[24px] top-[406px]"
            aria-label="Go to slide 3"
            data-name="Go to slide 3"
            onClick={() => setSlide("3")}
          >
            <div
              className="absolute bg-[#f6bb23] h-[6px] left-[2px] rounded-[3px] top-[9px] w-[20px]"
              data-name="Indicator"
            />
          </div>
          <button
            className="absolute bg-white block cursor-pointer left-[12px] opacity-90 rounded-full size-[40px] top-[200px]"
            aria-label="Previous slide"
            data-name="Previous slide"
            onClick={() => setSlide(is1 ? "3" : is2 ? "1" : "2")}
          >
            <p className="-translate-x-1/2 absolute font-semibold leading-[normal] left-[20px] text-[#0a1f42] text-[25px] text-center top-[5px] w-[32px]">
              ‹
            </p>
          </button>
          <button
            className="absolute bg-white block cursor-pointer left-[1388px] opacity-90 rounded-full size-[40px] top-[200px]"
            aria-label="Next slide"
            data-name="Next slide"
            onClick={() => setSlide(is1 ? "2" : is2 ? "3" : "1")}
          >
            <p className="-translate-x-1/2 absolute font-semibold leading-[normal] left-[20px] text-[#0a1f42] text-[25px] text-center top-[5px] w-[32px]">
              ›
            </p>
          </button>
        </>
      )}
    </div>
  );
}
