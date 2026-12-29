import { useState, useEffect } from "react";
type HeroCarouselMobileFullBleedProps = {
  className?: string;
  slide?: "1" | "2" | "3";
};

export default function HeroCarouselMobileFullBleed({
  className,
  slide: initial = "1",
}: HeroCarouselMobileFullBleedProps) {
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
        `h-[285px] overflow-clip relative w-[390px] ${is3 ? "bg-[#092247]" : "bg-[#08182e]"}`
      }
      id={is3 ? "node-31_5565" : is2 ? "node-31_5549" : "node-31_5533"}
    >
      <div
        className="absolute h-[285px] left-[173px] top-0 w-[217px]"
        id={is3 ? "node-31_5566" : is2 ? "node-31_5550" : "node-31_5534"}
        data-name="Campaign photo"
      >
        <img
          alt=""
          className="absolute inset-0 max-w-none object-cover pointer-events-none size-full"
          src={
            is3
              ? "/f00ab25cbfefcb12.png"
              : is2
                ? "/d3a1f6b158314d90.png"
                : "/7817c77217af508f.png"
          }
        />
      </div>
      <div
        className={`absolute bg-linear-to-r h-[285px] left-[173px] top-0 w-[68px] ${is3 ? "from-[#092247] to-[#09224700]" : "from-[#08182e] to-[#08182e00]"}`}
        id={is3 ? "node-31_5567" : is2 ? "node-31_5551" : "node-31_5535"}
        data-name="Image transition"
      />
      <div
        className="absolute bg-linear-to-r from-[#040a1ab8] h-[285px] left-0 to-[#040a1a00] top-0 via-[#040a1a52] via-[47%] w-[390px]"
        id={is3 ? "node-31_5568" : is2 ? "node-31_5552" : "node-31_5536"}
        data-name="Readability overlay"
      />
      <div
        className="absolute flex flex-col gap-[10px] items-start left-[20px] top-[26px] w-[194px]"
        id={is3 ? "node-31_5569" : is2 ? "node-31_5553" : "node-31_5537"}
        data-name="Campaign copy"
      >
        <p
          className="font-bold leading-[normal] relative shrink-0 text-[#f6bb23] text-[10px] w-[194px]"
          id={is3 ? "node-31_5570" : is2 ? "node-31_5554" : "node-31_5538"}
        >
          {is3
            ? "GLOBAL SOURCING · NEPAL"
            : is2
              ? "SOUND WITHOUT LIMITS"
              : "SMART TECH, BETTER LIVING"}
        </p>
        <p
          className="font-extrabold leading-[normal] relative shrink-0 text-[27px] text-white w-[194px]"
          id={is3 ? "node-31_5571" : is2 ? "node-31_5555" : "node-31_5539"}
        >
          {is3
            ? "The world, delivered"
            : is2
              ? "Sound without limits"
              : "Discover smarter tech"}
        </p>
        <p
          className="font-normal leading-[normal] relative shrink-0 text-[#e3ebf7] text-[12px] w-[194px]"
          id={is3 ? "node-31_5572" : is2 ? "node-31_5556" : "node-31_5540"}
        >
          {is3
            ? "Trusted imports and sourcing."
            : is2
              ? "Premium audio for every moment."
              : "Shop the latest smartphones."}
        </p>
        <a
          className="bg-[#f6bb23] block cursor-pointer h-[44px] relative rounded-[8px] shrink-0 w-[178px]"
          id={is3 ? "node-31_5573" : is2 ? "node-31_5557" : "node-31_5541"}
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
            className="-translate-x-1/2 absolute font-semibold leading-[normal] left-[89px] text-[#0a1f42] text-[12px] text-center top-[14.5px] w-[170px] whitespace-pre-wrap"
            id={is3 ? "node-31_5574" : is2 ? "node-31_5558" : "node-31_5542"}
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
          className="absolute block cursor-pointer h-[38px] left-[129px] top-[247px] w-[44px]"
          id={is3 ? "node-31_5575" : "node-31_5559"}
          aria-label="Go to slide 1"
          data-name="Go to slide 1"
          onClick={() => setSlide("1")}
        >
          <div
            className="absolute bg-[#bcc8da] h-[6px] left-[18px] rounded-[3px] top-[16px] w-[8px]"
            id={is3 ? "node-31_5576" : "node-31_5560"}
            data-name="Indicator"
          />
        </button>
      )}
      {is1 && (
        <div
          className="absolute h-[38px] left-[129px] top-[247px] w-[44px]"
          aria-label="Go to slide 1"
          data-name="Go to slide 1"
          onClick={() => setSlide("1")}
        >
          <div
            className="absolute bg-[#f6bb23] h-[6px] left-[12px] rounded-[3px] top-[16px] w-[20px]"
            data-name="Indicator"
          />
        </div>
      )}
      {["1", "3"].includes(slide) && (
        <button
          className="absolute block cursor-pointer h-[38px] left-[173px] top-[247px] w-[44px]"
          id={is3 ? "node-31_5577" : "node-31_5545"}
          aria-label="Go to slide 2"
          data-name="Go to slide 2"
          onClick={() => setSlide("2")}
        >
          <div
            className="absolute bg-[#bcc8da] h-[6px] left-[18px] rounded-[3px] top-[16px] w-[8px]"
            id={is3 ? "node-31_5578" : "node-31_5546"}
            data-name="Indicator"
          />
        </button>
      )}
      {is1 && (
        <button
          className="absolute block cursor-pointer h-[38px] left-[217px] top-[247px] w-[44px]"
          aria-label="Go to slide 3"
          data-name="Go to slide 3"
          onClick={() => setSlide("3")}
        >
          <div
            className="absolute bg-[#bcc8da] h-[6px] left-[18px] rounded-[3px] top-[16px] w-[8px]"
            data-name="Indicator"
          />
        </button>
      )}
      {is2 && (
        <>
          <div
            className="absolute h-[38px] left-[173px] top-[247px] w-[44px]"
            aria-label="Go to slide 2"
            data-name="Go to slide 2"
            onClick={() => setSlide("2")}
          >
            <div
              className="absolute bg-[#f6bb23] h-[6px] left-[12px] rounded-[3px] top-[16px] w-[20px]"
              data-name="Indicator"
            />
          </div>
          <button
            className="absolute block cursor-pointer h-[38px] left-[217px] top-[247px] w-[44px]"
            aria-label="Go to slide 3"
            data-name="Go to slide 3"
            onClick={() => setSlide("3")}
          >
            <div
              className="absolute bg-[#bcc8da] h-[6px] left-[18px] rounded-[3px] top-[16px] w-[8px]"
              data-name="Indicator"
            />
          </button>
        </>
      )}
      {is3 && (
        <div
          className="absolute h-[38px] left-[217px] top-[247px] w-[44px]"
          aria-label="Go to slide 3"
          data-name="Go to slide 3"
          onClick={() => setSlide("3")}
        >
          <div
            className="absolute bg-[#f6bb23] h-[6px] left-[12px] rounded-[3px] top-[16px] w-[20px]"
            data-name="Indicator"
          />
        </div>
      )}
    </div>
  );
}
