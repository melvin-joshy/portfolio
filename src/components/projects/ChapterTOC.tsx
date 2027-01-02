"use client";

import { useEffect, useState } from "react";

export type TOCItem = { id: string; label: string };

export function ChapterTOC({
  title,
  items,
  serifTitle = true,
}: {
  title: string;
  items: TOCItem[];
  /** The other case-study templates set the panel title in the serif display
   *  face; the sans story layout opts out to match its own type system. */
  serifTitle?: boolean;
}) {
  const [activeId, setActiveId] = useState<string>(items[0]?.id ?? "");

  useEffect(() => {
    if (items.length === 0) return;
    const sections = items
      .map((i) => document.getElementById(i.id))
      .filter((el): el is HTMLElement => !!el);

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: "-30% 0px -55% 0px", threshold: 0 }
    );

    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, [items]);

  const handleClick = (e: React.MouseEvent, id: string) => {
    e.preventDefault();
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    document.getElementById(id)?.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "start" });
  };

  return (
    // Only the dashes open the card. The closed card still takes up its space, so
    // the wrapper ignores the pointer.
    <div
      className="group pointer-events-none fixed right-5 top-1/2 z-40 hidden -translate-y-1/2 items-center gap-3 md:flex"
    >
      {/* Expanded card — fades + slides in on hover or keyboard focus.
          Its ::after covers the gap to the dashes, so it stays open on the way over. */}
      <nav
        aria-label="Table of contents"
        className="pointer-events-none relative translate-x-2 rounded-[10px] p-4 opacity-0 transition-all duration-200 ease-out group-has-[:focus-visible]:pointer-events-auto group-has-[:focus-visible]:translate-x-0 group-has-[:focus-visible]:opacity-100 group-hover:pointer-events-auto group-hover:translate-x-0 group-hover:opacity-100 after:absolute after:inset-y-0 after:left-full after:w-3 after:content-['']"
        style={{
          width: 240,
          background: "rgba(14,14,14,0.92)",
          border: "1px solid rgba(255,255,255,0.08)",
          boxShadow: "inset 0 1px 0 rgba(255,255,255,0.03), 0 10px 30px rgba(0,0,0,0.4)",
          backdropFilter: "blur(8px)",
        }}
      >
        <p
          className="mb-3 px-2 text-[12px] leading-[1.35] text-white"
          style={{
            fontFamily: serifTitle ? "var(--font-serif)" : "var(--font-geist), var(--font-inter)",
            fontWeight: 600,
          }}
        >
          {title}
        </p>
        <ul className="space-y-0.5">
          {items.map((item) => {
            const isActive = activeId === item.id;
            return (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  onClick={(e) => handleClick(e, item.id)}
                  className={`block truncate rounded-[4px] px-2 py-1.5 text-[12px] transition-colors duration-200 ${
                    isActive ? "text-white" : "text-white/55 hover:bg-white/[0.04] hover:text-white/85"
                  }`}
                  style={{
                    fontFamily: "var(--font-inter)",
                    background: isActive ? "rgba(255,255,255,0.06)" : "transparent",
                  }}
                >
                  {item.label}
                </a>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* Dash markers — always visible. Each row matches a card item, so they are
          pointer-only: keyboard and screen readers use the card's links. */}
      <ul aria-hidden className="pointer-events-auto flex flex-col items-end gap-[14px] pr-1">
        {items.map((item) => {
          const isActive = activeId === item.id;
          return (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                onClick={(e) => handleClick(e, item.id)}
                tabIndex={-1}
                className="relative block transition-all duration-200 before:absolute before:-inset-x-2 before:-inset-y-[7px] before:content-['']"
                style={{
                  width: isActive ? 18 : 12,
                  height: 2,
                  background: isActive ? "rgba(255,255,255,0.95)" : "rgba(255,255,255,0.55)",
                }}
              />
            </li>
          );
        })}
      </ul>
    </div>
  );
}
