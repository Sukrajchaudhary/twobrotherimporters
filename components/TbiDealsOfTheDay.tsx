export default function TbiDealsOfTheDay() {
  return (
    <div
      className="bg-[#0a1f42] flex flex-col gap-[15px] items-start overflow-clip p-[20px] relative rounded-[15px] w-full h-[334px]"
      data-name="TBI deals of the day"
    >
      <p className="font-bold leading-[1.32] relative shrink-0 text-[28px] text-white w-[1328px]">{`TBI's Deals of the Day`}</p>
      <p className="font-normal leading-[1.32] relative shrink-0 text-[#d6e3ff] text-[14px] w-[1328px]">
        Shop exclusive deals from 2 Brothers Importers
      </p>
      <div
        className="cursor-pointer flex gap-[10px] items-center overflow-clip relative shrink-0 w-[1328px]"
        data-name="Deals carousel"
      >
        <a
          tabIndex={0}
          role="link"
          onKeyDown={(e) => {
            if (e.key === "Enter" && e.currentTarget === e.target)
              e.currentTarget.click();
          }}
          className="bg-white flex flex-col gap-[7px] items-start overflow-clip p-[10px] relative rounded-[12px] shrink-0 w-[213px]"
          data-route="37:7983"
          data-name="Deal · Nova X Pro 5G"
        >
          <div
            className="h-[140px] relative rounded-[8px] shrink-0 w-[193px]"
            data-name="phone"
          >
            <img
              alt=""
              className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[8px] size-full"
              src="/7817c77217af508f.png"
            />
          </div>
          <p className="font-semibold leading-[1.32] relative shrink-0 text-[#101828] text-[14px] text-left w-[193px]">
            Nova X Pro 5G
          </p>
          <p className="font-bold leading-[1.32] relative shrink-0 text-[#1453d8] text-[13px] text-left w-[193px]">
            From Rs 42,999
          </p>
        </a>
        <a
          tabIndex={0}
          role="link"
          onKeyDown={(e) => {
            if (e.key === "Enter" && e.currentTarget === e.target)
              e.currentTarget.click();
          }}
          className="bg-white flex flex-col gap-[7px] items-start overflow-clip p-[10px] relative rounded-[12px] shrink-0 w-[213px]"
          data-route="22:2259"
          data-name="Deal · AirBuds Pro ANC"
        >
          <div
            className="h-[140px] relative rounded-[8px] shrink-0 w-[193px]"
            data-name="earbuds"
          >
            <img
              alt=""
              className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[8px] size-full"
              src="/5152212562db8871.png"
            />
          </div>
          <p className="font-semibold leading-[1.32] relative shrink-0 text-[#101828] text-[14px] text-left w-[193px]">
            AirBuds Pro ANC
          </p>
          <p className="font-bold leading-[1.32] relative shrink-0 text-[#1453d8] text-[13px] text-left w-[193px]">
            From Rs 4,999
          </p>
        </a>
        <a
          tabIndex={0}
          role="link"
          onKeyDown={(e) => {
            if (e.key === "Enter" && e.currentTarget === e.target)
              e.currentTarget.click();
          }}
          className="bg-white flex flex-col gap-[7px] items-start overflow-clip p-[10px] relative rounded-[12px] shrink-0 w-[213px]"
          data-route="37:8188"
          data-name="Deal · Tab Plus 11"
        >
          <div
            className="h-[140px] relative rounded-[8px] shrink-0 w-[193px]"
            data-name="tablet"
          >
            <img
              alt=""
              className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[8px] size-full"
              src="/e5437faaf24b7098.png"
            />
          </div>
          <p className="font-semibold leading-[1.32] relative shrink-0 text-[#101828] text-[14px] text-left w-[193px]">
            Tab Plus 11
          </p>
          <p className="font-bold leading-[1.32] relative shrink-0 text-[#1453d8] text-[13px] text-left w-[193px]">
            From Rs 29,999
          </p>
        </a>
        <a
          tabIndex={0}
          role="link"
          onKeyDown={(e) => {
            if (e.key === "Enter" && e.currentTarget === e.target)
              e.currentTarget.click();
          }}
          className="bg-white flex flex-col gap-[7px] items-start overflow-clip p-[10px] relative rounded-[12px] shrink-0 w-[213px]"
          data-route="37:8590"
          data-name="Deal · Active Pro Watch"
        >
          <div
            className="h-[140px] relative rounded-[8px] shrink-0 w-[193px]"
            data-name="watch"
          >
            <img
              alt=""
              className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[8px] size-full"
              src="/dc9a169e3575c31a.png"
            />
          </div>
          <p className="font-semibold leading-[1.32] relative shrink-0 text-[#101828] text-[14px] text-left w-[193px]">
            Active Pro Watch
          </p>
          <p className="font-bold leading-[1.32] relative shrink-0 text-[#1453d8] text-[13px] text-left w-[193px]">
            From Rs 7,999
          </p>
        </a>
        <a
          tabIndex={0}
          role="link"
          onKeyDown={(e) => {
            if (e.key === "Enter" && e.currentTarget === e.target)
              e.currentTarget.click();
          }}
          className="bg-white flex flex-col gap-[7px] items-start overflow-clip p-[10px] relative rounded-[12px] shrink-0 w-[213px]"
          data-route="37:8791"
          data-name="Deal · UltraBook 14"
        >
          <div
            className="h-[140px] relative rounded-[8px] shrink-0 w-[193px]"
            data-name="laptop"
          >
            <img
              alt=""
              className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[8px] size-full"
              src="/f4e00e4be8565eb6.png"
            />
          </div>
          <p className="font-semibold leading-[1.32] relative shrink-0 text-[#101828] text-[14px] text-left w-[193px]">
            UltraBook 14
          </p>
          <p className="font-bold leading-[1.32] relative shrink-0 text-[#1453d8] text-[13px] text-left w-[193px]">
            From Rs 89,999
          </p>
        </a>
        <a
          tabIndex={0}
          role="link"
          onKeyDown={(e) => {
            if (e.key === "Enter" && e.currentTarget === e.target)
              e.currentTarget.click();
          }}
          className="bg-white flex flex-col gap-[7px] items-start overflow-clip p-[10px] relative rounded-[12px] shrink-0 w-[213px]"
          data-route="37:8992"
          data-name="Deal · Studio ANC Headphones"
        >
          <div
            className="h-[140px] relative rounded-[8px] shrink-0 w-[193px]"
            data-name="headphones"
          >
            <img
              alt=""
              className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[8px] size-full"
              src="/d3a1f6b158314d90.png"
            />
          </div>
          <p className="font-semibold leading-[1.32] relative shrink-0 text-[#101828] text-[14px] text-left w-[193px]">
            Studio ANC Headphones
          </p>
          <p className="font-bold leading-[1.32] relative shrink-0 text-[#1453d8] text-[13px] text-left w-[193px]">
            From Rs 8,999
          </p>
        </a>
      </div>
    </div>
  );
}
