export default function CustomerBenefits() {
  return (
    <div
      className="bg-[#f7f8fa] flex flex-col gap-[16px] items-start leading-[1.32] overflow-clip p-[18px] relative rounded-[12px] w-full h-[175px]"
      data-name="Customer benefits"
    >
      <p className="font-bold relative shrink-0 text-[#101828] text-[24px] w-[1332px]">
        Why shop with 2 Brothers Importers?
      </p>
      <div
        className="flex gap-[12px] items-center overflow-clip relative shrink-0 w-[1332px]"
        data-name="Benefit row"
      >
        <div
          className="bg-white flex flex-col gap-[6px] items-start overflow-clip p-[6px] relative rounded-[10px] shrink-0 w-[324px]"
          data-name="Benefit"
        >
          <p className="font-bold relative shrink-0 text-[#1453d8] text-[24px] whitespace-nowrap">
            ✓
          </p>
          <p className="font-bold relative shrink-0 text-[#101828] text-[15px] w-[312px]">
            Quality products
          </p>
          <p className="font-normal relative shrink-0 text-[#667085] text-[11px] w-[312px]">
            Selected from trusted suppliers
          </p>
        </div>
        <div
          className="bg-white flex flex-col gap-[6px] items-start overflow-clip p-[6px] relative rounded-[10px] shrink-0 w-[324px]"
          data-name="Benefit"
        >
          <p className="font-bold relative shrink-0 text-[#1453d8] text-[24px] whitespace-nowrap">
            ↗
          </p>
          <p className="font-bold relative shrink-0 text-[#101828] text-[15px] w-[312px]">
            Fast delivery
          </p>
          <p className="font-normal relative shrink-0 text-[#667085] text-[11px] w-[312px]">
            Across Nepal
          </p>
        </div>
        <div
          className="bg-white flex flex-col gap-[6px] items-start overflow-clip p-[6px] relative rounded-[10px] shrink-0 w-[324px]"
          data-name="Benefit"
        >
          <p className="font-bold relative shrink-0 text-[#1453d8] text-[24px] whitespace-nowrap">
            ↺
          </p>
          <p className="font-bold relative shrink-0 text-[#101828] text-[15px] w-[312px]">{`Returns & support`}</p>
          <p className="font-normal relative shrink-0 text-[#667085] text-[11px] w-[312px]">
            Help when you need it
          </p>
        </div>
        <div
          className="bg-white flex flex-col gap-[6px] items-start overflow-clip p-[6px] relative rounded-[10px] shrink-0 w-[324px]"
          data-name="Benefit"
        >
          <p className="font-bold relative shrink-0 text-[#1453d8] text-[24px] whitespace-nowrap">
            ▣
          </p>
          <p className="font-bold relative shrink-0 text-[#101828] text-[15px] w-[312px]">
            Bulk orders
          </p>
          <p className="font-normal relative shrink-0 text-[#667085] text-[11px] w-[312px]">
            Personalized sourcing
          </p>
        </div>
      </div>
    </div>
  );
}
