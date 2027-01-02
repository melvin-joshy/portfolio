import type { VisualSlot as Slot } from "@/data/case-studies/dirtview-design-system-copy";
import { COLUMN, FONTS } from "@/components/projects/projectStyle";
import { Visual } from "./index";

/* Shows a slot's visuals in order. A slot without any is a thin labelled row in
   local development, and nothing at all on the published site. */
export function VisualSlot({ slot, eager, className = "mt-10" }: { slot: Slot; eager?: boolean; className?: string }) {
  if (slot.assets) {
    return slot.assets.map((asset) => <Visual key={asset.src} asset={asset} eager={eager} className={className} />);
  }
  if (process.env.NODE_ENV === "production") return null;
  return (
    <div className={`${COLUMN} ${className}`} data-visual-placeholder={slot.id} style={{ fontFamily: FONTS.text }}>
      <p className="rounded-sm border border-dashed border-white/20 px-5 py-4 text-[14px] leading-[1.5] text-white/65">
        Visual {slot.id}: {slot.label} (pending)
      </p>
    </div>
  );
}
