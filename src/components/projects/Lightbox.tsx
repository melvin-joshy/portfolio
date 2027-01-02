"use client";

import { createContext, useContext, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

/* `caption` is shown under the image; `alt` is for screen readers only.
   `panOnPhone` opens the image larger than a phone screen, to scroll around. */
type LightboxItem = { src: string; type?: "video"; caption?: string; alt?: string; stage?: boolean; panOnPhone?: boolean };

type LightboxCtx = {
  open: (item: LightboxItem) => void;
};

const Ctx = createContext<LightboxCtx | null>(null);

const EASE = [0.22, 1, 0.36, 1] as const;

/* Sampled from the cover loop's own background (avg. #d1e8fb) so product
   screenshots sit on the same soft blue stage the cover video introduces. */
export const STAGE_BG =
  "radial-gradient(130% 150% at 18% 8%, #eef6fd 0%, #d1e8fb 50%, #b9d8f0 100%)";

export function useLightbox() {
  return useContext(Ctx);
}

export function LightboxProvider({ children }: { children: React.ReactNode }) {
  const [item, setItem] = useState<LightboxItem | null>(null);
  const dialogRef = useRef<HTMLDivElement>(null);

  const open = (next: LightboxItem) => setItem(next);
  const close = () => setItem(null);

  useEffect(() => {
    if (!item) return;
    // Keep keyboard focus in the dialog, then hand it back to what opened it.
    const opener = document.activeElement as HTMLElement | null;
    dialogRef.current?.querySelector("button")?.focus({ preventScroll: true });
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key !== "Tab") return;
      const stops = dialogRef.current?.querySelectorAll<HTMLElement>("button, video, [tabindex='0']");
      if (!stops?.length) return;
      const last = stops[stops.length - 1];
      if (e.shiftKey && document.activeElement === stops[0]) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        stops[0].focus();
      }
    };
    window.addEventListener("keydown", onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
      opener?.focus({ preventScroll: true });
    };
  }, [item]);

  return (
    <Ctx.Provider value={{ open }}>
      {children}
      <AnimatePresence>
        {item && (
          <motion.div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-label="Enlarged view"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.28, ease: EASE }}
            onClick={close}
            className="fixed inset-0 z-[200] flex flex-col items-center justify-center p-6 md:p-12"
            style={{ background: "rgba(6,6,8,0.92)", backdropFilter: "blur(10px)", cursor: "zoom-out" }}
          >
            {/* Close button */}
            <button
              type="button"
              onClick={close}
              aria-label="Close"
              className="absolute right-5 top-5 flex h-10 w-10 items-center justify-center rounded-full text-white/70 transition-colors duration-200 hover:bg-white/10 hover:text-white"
              style={{ border: "1px solid rgba(255,255,255,0.14)" }}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                <path d="M6 6l12 12M18 6L6 18" />
              </svg>
            </button>

            <motion.div
              initial={{ scale: 0.94, opacity: 0, y: 8 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.96, opacity: 0 }}
              transition={{ duration: 0.32, ease: EASE }}
              onClick={(e) => e.stopPropagation()}
              className="flex max-h-full max-w-full flex-col items-center"
              style={{ cursor: "default" }}
            >
              {item.type === "video" ? (
                <video
                  src={encodeURI(item.src)}
                  autoPlay
                  loop
                  controls
                  playsInline
                  className="block rounded-md"
                  style={{ maxHeight: "82vh", maxWidth: "90vw", objectFit: "contain" }}
                />
              ) : item.stage ? (
                <div
                  className="flex items-center justify-center rounded-md p-8 md:p-14"
                  style={{ maxHeight: "82vh", maxWidth: "90vw", background: STAGE_BG }}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={encodeURI(item.src)}
                    alt={item.alt ?? item.caption ?? ""}
                    className="block rounded-sm shadow-[0_20px_60px_-24px_rgba(10,25,50,0.5)]"
                    style={{ maxHeight: "68vh", maxWidth: "80vw", objectFit: "contain" }}
                  />
                </div>
              ) : item.panOnPhone ? (
                <div
                  role="group"
                  aria-label="Image, scroll to pan"
                  tabIndex={0}
                  className="max-h-[82vh] max-w-[90vw] overflow-auto overscroll-contain rounded-md"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={encodeURI(item.src)}
                    alt={item.alt ?? ""}
                    className="block object-contain max-md:w-[1100px] max-md:max-w-none md:max-h-[82vh] md:max-w-[90vw]"
                  />
                </div>
              ) : (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={encodeURI(item.src)}
                  alt={item.alt ?? item.caption ?? ""}
                  className="block rounded-md"
                  style={{ maxHeight: "82vh", maxWidth: "90vw", objectFit: "contain" }}
                />
              )}
              {item.caption && (
                <p
                  className="mt-4 text-center text-[12px] text-white/55"
                  style={{ fontFamily: "var(--font-mono)" }}
                >
                  {item.caption}
                </p>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </Ctx.Provider>
  );
}
