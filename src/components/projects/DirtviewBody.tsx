"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Story, Visual } from "@/components/case-study";
import { BackLink } from "@/components/case-study/BackLink";
import { dirtviewCopy as copy } from "@/data/case-studies/dirtview-copy";
import { dirtviewMedia as media, dirtviewPreviews as previews } from "@/data/case-studies/dirtview-media";
import { ChapterTOC } from "./ChapterTOC";
import { LightboxProvider } from "./Lightbox";
import { BODY_P, COLUMN, FONTS, H1_CLASS, H1_STYLE, H2_CLASS, H2_STYLE } from "./projectStyle";

const TOC = (["overview", "scout", "sources", "voice", "estimator", "submittal", "landed"] as const).map((id) => ({
  id,
  label: copy[id].nav,
}));

/* Dirtview case study. Its card, tag and chatbot facts are in data/projects.ts;
   the story and visuals are in data/case-studies. */
export function DirtviewBody() {
  return (
    <LightboxProvider>
      <main className="px-6 pt-12 md:px-10">
        <ChapterTOC title="Dirtview" items={TOC} serifTitle={false} />

        <header className={COLUMN}>
          <BackLink href="/">All work</BackLink>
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
            {copy.meta.map((m) => (
              <div key={m.label}>
                <dt className="font-medium text-white">{m.label}</dt>
                {m.lines.map((line) => (
                  <dd key={line} className="mt-1.5 text-white/65">
                    {line}
                  </dd>
                ))}
              </div>
            ))}
          </dl>
        </header>

        <Visual asset={media.hero} eager className="mt-12" />

        <Story id="overview" heading={copy.overview.heading} text={copy.overview.body} className="mt-28" />
        <Visual asset={media.overview} />

        <Story id="scout" heading={copy.scout.heading} text={copy.scout.body} className="mt-28" />
        <Visual asset={media.scoutActions} />

        {/* Where one workflow has two visuals, a short line links them and the
            spacing is tighter than between sections. */}
        <Story id="sources" heading={copy.sources.heading} text={copy.sources.body} className="mt-28" />
        <Visual asset={media.scoutConflict} />
        <Story text={copy.sources.review} className="mt-12" />
        <Visual asset={media.scoutReview} className="mt-8" />

        <Story id="voice" heading={copy.voice.heading} text={copy.voice.body} className="mt-28" />
        <Visual asset={media.voice} />
        <Story text={copy.voice.review} className="mt-12" />
        <Visual asset={media.voiceReview} className="mt-8" />

        <Story id="estimator" heading={copy.estimator.heading} text={copy.estimator.body} className="mt-28" />
        <Visual asset={media.estimatorProcess} />
        <Visual asset={media.estimator} />

        <Story id="submittal" heading={copy.submittal.heading} text={copy.submittal.body} className="mt-28" />
        <Visual asset={media.submittalRegister} />
        <Story text={copy.submittal.sources} className="mt-12" />
        <Visual asset={media.submittalProcess} className="mt-8" />
        <Visual asset={media.submittalSources} />

        <Story id="landed" heading={copy.landed.heading} text={copy.landed.body} className="mt-28" />

        <section className={`${COLUMN} mt-28`}>
          <h2 className={H2_CLASS} style={H2_STYLE}>
            {copy.more.heading}
          </h2>
          <ul className="mt-8 border-t border-white/10" style={{ fontFamily: FONTS.text }}>
            {copy.more.items.map((item) => (
              <li key={item.slug} className="border-b border-white/10">
                <MoreRow {...item} />
              </li>
            ))}
          </ul>
        </section>
      </main>
    </LightboxProvider>
  );
}

function MoreRow({ slug, title, body, href }: (typeof copy.more.items)[number]) {
  const content = (
    <>
      <span className="block aspect-[3/2] w-24 shrink-0 overflow-hidden rounded-sm md:w-40">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={previews[slug]}
          alt=""
          width={1440}
          height={960}
          loading="lazy"
          decoding="async"
          className="block h-full w-full object-cover transition-transform duration-700 group-hover:scale-105 group-focus-visible:scale-105"
        />
      </span>
      <span className="min-w-0 flex-1">
        <span className="block text-[18px] font-medium leading-[1.4] text-white">{title}</span>
        <span className={`mt-1 block transition-colors duration-200 group-hover:text-white/90 ${BODY_P}`}>{body}</span>
        {!href && <ComingSoon className="mt-3 inline-block md:hidden" />}
      </span>
      {href ? (
        <ArrowRight
          aria-hidden
          size={18}
          strokeWidth={1.75}
          className="shrink-0 text-white/65 transition duration-200 group-hover:translate-x-1 group-hover:text-white"
        />
      ) : (
        <ComingSoon className="hidden shrink-0 md:inline-block" />
      )}
    </>
  );
  const row = "flex items-center gap-5 py-5 md:gap-8";

  if (!href) return <div className={row}>{content}</div>;
  const external = href.startsWith("http");
  return (
    <Link
      href={href}
      className={`group ${row}`}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
    >
      {content}
    </Link>
  );
}

function ComingSoon({ className }: { className: string }) {
  return (
    <span className={`rounded border border-white/20 px-2.5 py-1 text-[13px] leading-[1.4] text-white/75 ${className}`}>
      Coming soon
    </span>
  );
}
