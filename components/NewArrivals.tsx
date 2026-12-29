import { V3Card6UltraBook } from "./cards6";
import { V3Card6TabPlus } from "./cards6";
import { V3Card6NovaXPro5G } from "./cards6";
import { V3Card6ActiveProWatch } from "./cards6";
import { V3Card6ProDriveCordlessDrill } from "./cards6";
import { V3Card6UrbanTravelBackpack } from "./cards6";
export default function NewArrivals() {
  return (
    <div
      className="flex flex-col gap-[14px] items-start relative w-full h-[452px]"
      data-name="New Arrivals"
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
            New Arrivals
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
          <V3Card6UltraBook className="h-[408px] relative shrink-0 w-[218px]" />
          <V3Card6TabPlus className="h-[408px] relative shrink-0 w-[218px]" />
          <V3Card6NovaXPro5G className="h-[408px] relative shrink-0 w-[218px]" />
          <V3Card6ActiveProWatch className="h-[408px] relative shrink-0 w-[218px]" />
          <V3Card6ProDriveCordlessDrill className="h-[408px] relative shrink-0 w-[218px]" />
          <V3Card6UrbanTravelBackpack className="h-[408px] relative shrink-0 w-[218px]" />
        </div>
      </div>
    </div>
  );
}
