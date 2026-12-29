export default function Mobile32FilterPanel() {
  return (
    <div
      className="bg-white flex flex-col gap-[18px] items-start p-[20px] relative size-full"
      data-name="Mobile / 32 · Filter panel"
    >
      <p className="font-bold leading-[1.32] relative shrink-0 text-[#101828] text-[26px] whitespace-nowrap">
        Filters
      </p>
      <p className="font-medium leading-[1.32] relative shrink-0 text-[#1453d8] text-[13px] whitespace-nowrap">
        Clear all
      </p>
      <div
        className="bg-[#e5e7eb] h-px relative shrink-0 w-[350px]"
        data-name="Divider"
      />
      <p className="font-bold leading-[1.32] relative shrink-0 text-[#101828] text-[17px] whitespace-nowrap">
        Brands
      </p>
      <p className="font-normal leading-[1.32] relative shrink-0 text-[#101828] text-[14px] whitespace-pre">{`□   TBI`}</p>
      <p className="font-normal leading-[1.32] relative shrink-0 text-[#101828] text-[14px] whitespace-pre">{`□   Nova`}</p>
      <p className="font-normal leading-[1.32] relative shrink-0 text-[#101828] text-[14px] whitespace-pre">{`□   Pulse`}</p>
      <p className="font-normal leading-[1.32] relative shrink-0 text-[#101828] text-[14px] whitespace-pre">{`□   Active`}</p>
      <p className="font-normal leading-[1.32] relative shrink-0 text-[#101828] text-[14px] whitespace-pre">{`□   Studio`}</p>
      <div
        className="bg-[#e5e7eb] h-px relative shrink-0 w-[350px]"
        data-name="Divider"
      />
      <p className="font-bold leading-[1.32] relative shrink-0 text-[#101828] text-[17px] whitespace-nowrap">
        Price
      </p>
      <p className="font-normal leading-[1.32] relative shrink-0 text-[#101828] text-[14px] whitespace-pre">{`□   Under Rs 5,000`}</p>
      <p className="font-normal leading-[1.32] relative shrink-0 text-[#101828] text-[14px] whitespace-pre">{`□   Rs 5,000 – 15,000`}</p>
      <p className="font-normal leading-[1.32] relative shrink-0 text-[#101828] text-[14px] whitespace-pre">{`□   Rs 15,000 – 30,000`}</p>
      <p className="font-normal leading-[1.32] relative shrink-0 text-[#101828] text-[14px] whitespace-pre">{`□   Above Rs 30,000`}</p>
      <div
        className="bg-[#e5e7eb] h-px relative shrink-0 w-[350px]"
        data-name="Divider"
      />
      <p className="font-bold leading-[1.32] relative shrink-0 text-[#101828] text-[17px] whitespace-nowrap">
        Availability
      </p>
      <p className="font-normal leading-[1.32] relative shrink-0 text-[#101828] text-[14px] whitespace-pre">{`□   In stock`}</p>
      <p className="font-normal leading-[1.32] relative shrink-0 text-[#101828] text-[14px] whitespace-pre">{`□   On sale`}</p>
      <div
        className="bg-[#e5e7eb] h-px relative shrink-0 w-[350px]"
        data-name="Divider"
      />
      <div
        className="flex flex-col gap-[6px] items-start overflow-clip relative shrink-0 w-[350px]"
        data-name="Field · Min price"
      >
        <p className="font-medium leading-[1.32] relative shrink-0 text-[#101828] text-[13px] whitespace-nowrap">
          Min price
        </p>
        <div
          className="bg-white border border-[#e5e7eb] border-solid flex items-center overflow-clip p-[13px] relative rounded-[8px] shrink-0 w-[350px]"
          data-name="Input"
        >
          <input className="w-full text-sm" placeholder="Rs 0" />
        </div>
      </div>
      <div
        className="flex flex-col gap-[6px] items-start overflow-clip relative shrink-0 w-[350px]"
        data-name="Field · Max price"
      >
        <p className="font-medium leading-[1.32] relative shrink-0 text-[#101828] text-[13px] whitespace-nowrap">
          Max price
        </p>
        <div
          className="bg-white border border-[#e5e7eb] border-solid flex items-center overflow-clip p-[13px] relative rounded-[8px] shrink-0 w-[350px]"
          data-name="Input"
        >
          <input className="w-full text-sm" placeholder="Rs 100,000" />
        </div>
      </div>
      <a
        tabIndex={0}
        role="link"
        onKeyDown={(e) => {
          if (e.key === "Enter" && e.currentTarget === e.target)
            e.currentTarget.click();
        }}
        className="bg-[#1453d8] cursor-pointer flex h-[48px] items-center justify-center overflow-clip relative rounded-[8px] shrink-0 w-[350px]"
        data-route="22:2632"
        data-name="Button · Show 24 products"
      >
        <p className="font-semibold leading-[1.32] relative shrink-0 text-[13px] text-left text-white whitespace-nowrap">
          Show 24 products
        </p>
      </a>
    </div>
  );
}
