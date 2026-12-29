export default function PromotionalCampaigns() {
  return (
    <div
      className="flex gap-[14px] items-center relative w-full h-[235px]"
      data-name="Promotional campaigns"
    >
      <div
        className="bg-[#e8eeff] h-[235px] overflow-clip relative rounded-[16px] shrink-0 w-[677px]"
        data-name="Promotional image carousel"
      >
        <div
          className="absolute h-[235px] left-[345px] top-0 w-[332px]"
          data-name="Campaign image"
        >
          <img
            alt=""
            className="absolute inset-0 max-w-none object-cover pointer-events-none size-full"
            src="/f4e00e4be8565eb6.png"
          />
        </div>
        <div
          className="absolute flex flex-col gap-[8.225px] items-start left-[13px] overflow-clip top-[46.55px] w-[318px]"
          data-name="Campaign message"
        >
          <p className="font-bold leading-[1.32] relative shrink-0 text-[#1453d8] text-[9px] whitespace-nowrap">
            NEW ARRIVAL
          </p>
          <p className="font-extrabold leading-[1.32] relative shrink-0 text-[#0a1f42] text-[23px] w-[318px]">
            UltraBook 14
          </p>
          <p className="font-medium leading-[1.32] relative shrink-0 text-[#667085] text-[11px] w-[318px]">
            More power. Less weight.
          </p>
          <p className="font-bold leading-[1.32] relative shrink-0 text-[#0a1f42] text-[14px] whitespace-nowrap">
            Rs 89,999
          </p>
          <a
            tabIndex={0}
            role="link"
            onKeyDown={(e) => {
              if (e.key === "Enter" && e.currentTarget === e.target)
                e.currentTarget.click();
            }}
            className="bg-[#1453d8] cursor-pointer flex h-[30px] items-center justify-center overflow-clip relative rounded-[8px] shrink-0 w-[92px]"
            data-route="37:8791"
            data-name="Button · Shop now  →"
          >
            <p className="font-semibold leading-[1.32] relative shrink-0 text-[11px] text-left text-white whitespace-pre">{`Shop now  →`}</p>
          </a>
        </div>
      </div>
      <div
        className="bg-[#e8eeff] h-[235px] overflow-clip relative rounded-[16px] shrink-0 w-[677px]"
        data-name="Promotional image carousel"
      >
        <div
          className="absolute h-[235px] left-[345px] top-0 w-[332px]"
          data-name="Campaign image"
        >
          <img
            alt=""
            className="absolute inset-0 max-w-none object-cover pointer-events-none size-full"
            src="/5152212562db8871.png"
          />
        </div>
        <div
          className="absolute flex flex-col gap-[8.225px] items-start left-[13px] overflow-clip top-[46.55px] w-[318px]"
          data-name="Campaign message"
        >
          <p className="font-bold leading-[1.32] relative shrink-0 text-[#1453d8] text-[9px] whitespace-nowrap">
            NEW ARRIVAL
          </p>
          <p className="font-extrabold leading-[1.32] relative shrink-0 text-[#0a1f42] text-[23px] w-[318px]">
            AirBuds Pro
          </p>
          <p className="font-medium leading-[1.32] relative shrink-0 text-[#667085] text-[11px] w-[318px]">
            ANC for everyone
          </p>
          <p className="font-bold leading-[1.32] relative shrink-0 text-[#0a1f42] text-[14px] whitespace-nowrap">
            Rs 4,999
          </p>
          <a
            tabIndex={0}
            role="link"
            onKeyDown={(e) => {
              if (e.key === "Enter" && e.currentTarget === e.target)
                e.currentTarget.click();
            }}
            className="bg-[#1453d8] cursor-pointer flex h-[30px] items-center justify-center overflow-clip relative rounded-[8px] shrink-0 w-[92px]"
            data-route="22:2259"
            data-name="Button · Shop now  →"
          >
            <p className="font-semibold leading-[1.32] relative shrink-0 text-[11px] text-left text-white whitespace-pre">{`Shop now  →`}</p>
          </a>
        </div>
      </div>
    </div>
  );
}
