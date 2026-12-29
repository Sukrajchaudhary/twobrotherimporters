import { MapPin } from "lucide-react";

export const address = "RH6G+4XG, Gadhawa, Lumbini Province";
export const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`;

export function StoreLocation({ header = false }: { header?: boolean }) {
  return (
    <a
      href={mapsUrl}
      target="_blank"
      rel="noopener noreferrer"
      data-name="Store Location"
      className={
        header
          ? "flex shrink-0 items-center gap-2 rounded-full bg-blue-50 px-4 py-2 text-xs transition-colors hover:bg-blue-100"
          : "text-sm leading-[1.32] text-[#667085] hover:underline"
      }
    >
      {header && <MapPin size={18} className="text-[#1453d8]" aria-hidden />}
      <span>
        {header && (
          <span className="block font-bold text-[#101828]">Store Location</span>
        )}
        {address}
      </span>
    </a>
  );
}
