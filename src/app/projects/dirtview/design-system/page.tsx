import type { Metadata } from "next";
import { Fragment } from "react";
import { Story } from "@/components/case-study";
import { BackLink } from "@/components/case-study/BackLink";
import { VisualSlot } from "@/components/case-study/VisualSlot";
import { ChapterTOC } from "@/components/projects/ChapterTOC";
import { LightboxProvider } from "@/components/projects/Lightbox";
import { NextProjectLink } from "@/components/projects/NextProjectLink";
import { ProjectChrome } from "@/components/projects/ProjectChrome";
import { COLUMN, FONTS, H1_CLASS, H1_STYLE } from "@/components/projects/projectStyle";
import { designSystemCopy as copy, designSystemVisuals as visuals } from "@/data/case-studies/dirtview-design-system-copy";

const DIRTVIEW = "/projects/dirtview";

export const metadata: Metadata = {
  title: "Building a design system for Dirtview",
  description: copy.descriptor,
  // Kept out of search results until the last visual is in and the page is approved.
  robots: { index: false },
};

const TOC = copy.sections.map(({ id, nav }) => ({ id, label: nav }));

export default function DirtviewDesignSystemPage() {
  return (
    <ProjectChrome>
      <LightboxProvider>
        <main className="px-6 pt-12 md:px-10">
          <ChapterTOC title="Dirtview design system" items={TOC} serifTitle={false} />

          <header className={COLUMN}>
            <BackLink href={DIRTVIEW}>Dirtview</BackLink>
            <h1 className={`mt-10 text-balance ${H1_CLASS}`} style={H1_STYLE}>
              {copy.title}
            </h1>
            <p className="mt-6 text-[16px] leading-[1.6] text-white/65" style={{ fontFamily: FONTS.text }}>
              {copy.descriptor}
            </p>
            <dl
              className="mt-12 grid gap-x-14 gap-y-7 text-[14px] leading-[1.45] sm:grid-cols-3"
              style={{ fontFamily: FONTS.text }}
            >
              {copy.meta.map(({ label, value }) => (
                <div key={label}>
                  <dt className="font-medium text-white">{label}</dt>
                  <dd className="mt-1.5 text-white/65">{value}</dd>
                </div>
              ))}
            </dl>
          </header>

          {visuals.overview && <VisualSlot slot={visuals.overview} eager className="mt-12" />}

          {copy.sections.map(({ id, heading, body }) => {
            const visual = visuals[id];
            return (
              <Fragment key={id}>
                <Story id={id} heading={heading} text={body} className="mt-28" />
                {visual && <VisualSlot slot={visual} />}
                {id === "results" && <Metrics />}
              </Fragment>
            );
          })}

          <div className={COLUMN}>
            <NextProjectLink href={DIRTVIEW} label="Back to the main case study" title="Dirtview" />
          </div>
        </main>
      </LightboxProvider>
    </ProjectChrome>
  );
}

function Metrics() {
  return (
    <div className={`${COLUMN} mt-10`} style={{ fontFamily: FONTS.text }}>
      <dl className="grid grid-cols-2 gap-x-6 gap-y-8 md:grid-cols-4 md:gap-x-10">
        {copy.metrics.items.map(({ value, label }) => (
          <div key={label} className="flex flex-col-reverse justify-end">
            <dt className="mt-2 text-balance text-[14px] leading-[1.45] text-white/65">{label}</dt>
            <dd
              className="text-[clamp(32px,4vw,44px)] leading-[1.05] text-white"
              style={{ fontWeight: 500, letterSpacing: "-0.02em" }}
            >
              {value}
            </dd>
          </div>
        ))}
      </dl>
      <p className="mt-8 text-[14px] leading-[1.45] text-white/65">{copy.metrics.note}</p>
    </div>
  );
}
