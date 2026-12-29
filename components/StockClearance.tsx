import { V3Card6ProDriveCordlessDrill } from "./cards6";
import { V3Card6SteelElectricKettle } from "./cards6";
import { V3Card6UrbanTravelBackpack } from "./cards6";
import { V3Card6AirBudsProAnc } from "./cards6";
import { V3Card6PulseGoSpeaker } from "./cards6";
import { V3Card6StudioAncHeadphones } from "./cards6";
export default function StockClearance() {
  return (
    <div
      className="flex flex-col gap-[14px] items-start relative w-full h-[452px]"
      data-name="Stock Clearance"
    >
      <div
        className="flex items-center justify-between overflow-clip relative shrink-0 w-[1368px]"
        data-name="Section heading"
      >
        <div
          className="flex flex-col items-start overflow-clip relative shrink-0 w-[1148px]"
          data-name="Heading"
        >
          <p className="font-bold leading-[1.32] relative shrink-0 text-[#101828] text-[23px] w-[1148px]">
            Stock Clearance
          </p>
        </div>
        <button type="button" className="font-bold leading-[1.32] relative shrink-0 text-[#1453d8] text-[12px] whitespace-pre">{`VIEW ALL  ›`}</button>
      </div>
      <div
        className="flex flex-col items-start overflow-clip relative shrink-0 w-[1368px]"
        data-name="Product grid"
      >
        <div
          className="flex gap-[12px] items-start overflow-clip relative shrink-0 w-[1368px]"
          data-name="Product row"
        >
          <V3Card6ProDriveCordlessDrill className="h-[408px] relative shrink-0 w-[218px]" />
          <V3Card6SteelElectricKettle className="h-[408px] relative shrink-0 w-[218px]" />
          <V3Card6UrbanTravelBackpack className="h-[408px] relative shrink-0 w-[218px]" />
          <V3Card6AirBudsProAnc className="h-[408px] relative shrink-0 w-[218px]" />
          <V3Card6PulseGoSpeaker className="h-[408px] relative shrink-0 w-[218px]" />
          <V3Card6StudioAncHeadphones className="h-[408px] relative shrink-0 w-[218px]" />
        </div>
      </div>
    </div>
  );
}
