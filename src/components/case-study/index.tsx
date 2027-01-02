import type { CaseStudyAsset } from "@/data/case-studies/types";
import { BODY_P, CAPTION_CLASS, COLUMN, FONTS, H2_CLASS, H2_STYLE } from "@/components/projects/projectStyle";
import { Media } from "./Media";

/* Text and media blocks for the Dirtview case study. Type, column and spacing
   are the CrewsLink ones: styles come from projectStyle.ts and the margins
   mirror ClientStoryBody.tsx. Add no sizes here. */

/** Paragraphs in the shared column, with an optional section heading. */
export function Story({
  id,
  heading,
  text,
  className,
}: {
  id?: string;
  heading?: string;
  text: string[];
  className: string;
}) {
  return (
    <section id={id} className={`${COLUMN} scroll-mt-24 ${className}`}>
      {heading && (
        <h2 className={H2_CLASS} style={H2_STYLE}>
          {heading}
        </h2>
      )}
      {text.map((p, i) => (
        <p
          key={p}
          className={`${BODY_P} ${i > 0 ? "mt-4" : heading ? "mt-5" : ""}`}
          style={{ fontFamily: FONTS.text }}
        >
          {p}
        </p>
      ))}
    </section>
  );
}

/** One large visual, the full width of the same column. */
export function Visual({
  asset,
  eager,
  className = "mt-10",
}: {
  asset: CaseStudyAsset;
  eager?: boolean;
  className?: string;
}) {
  return (
    <figure className={`${COLUMN} ${className}`}>
      <Media asset={asset} eager={eager} />
      {asset.caption && (
        <figcaption className={CAPTION_CLASS} style={{ fontFamily: FONTS.mono }}>
          {asset.caption}
        </figcaption>
      )}
    </figure>
  );
}
