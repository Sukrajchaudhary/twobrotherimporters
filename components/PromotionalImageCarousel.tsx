export default function PromotionalImageCarousel() {
  return (
    <div
      className="bg-[#0b1d42] overflow-clip relative rounded-[16px] w-full h-[210px]"
      data-name="Promotional image carousel"
    >
      <div
        className="absolute h-[210px] left-[698px] top-0 w-[670px]"
        data-name="Campaign image"
      >
        <img
          alt=""
          className="absolute inset-0 max-w-none object-cover pointer-events-none size-full"
          src="/api/shop?image=53b791b2-7cb9-420f-9fd4-be6b0348d4e6"
        />
      </div>
      <div
        className="absolute flex flex-col gap-[7.35px] items-start left-[13px] overflow-clip top-[35.8px] w-[643px]"
        data-name="Campaign message"
      >
        <p className="font-bold leading-[1.32] relative shrink-0 text-[#f6bb23] text-[9px] whitespace-nowrap">
          TRADE SERVICES
        </p>
        <p className="font-extrabold leading-[1.32] relative shrink-0 text-[23px] text-white w-[643px]">{`Import & Export`}</p>
        <p className="font-medium leading-[1.32] relative shrink-0 text-[#d6e3ff] text-[11px] w-[643px]">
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
          data-route="24:3879"
          data-name="Button · Shop now  →"
        >
          <p className="font-semibold leading-[1.32] relative shrink-0 text-[#101828] text-[11px] text-left whitespace-nowrap">
            Get a quote
          </p>
        </a>
      </div>
    </div>
  );
}
