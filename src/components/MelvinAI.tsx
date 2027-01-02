"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { ArrowRight, ArrowUp, Check, Copy, Maximize2, Minimize2, Square, SquarePen, X } from "lucide-react";
import { GENERAL_QUESTIONS, projectQuestions } from "@/data/chat-questions";
import { PixelRaccoon } from "./PixelRaccoon";

type Msg = { role: "user" | "assistant"; content: string; error?: boolean };

const FONT = { fontFamily: "var(--font-geist), var(--font-inter)" };
const EASE_OUT = [0.23, 1, 0.32, 1] as const;

// One raccoon shows at a time. It peeks over the questions; once the visitor
// starts, it ducks behind that line and comes up in the header as the logo.
const PERCH = { width: 104, cols: 52 };
const LOGO = { width: 32, cols: 30 };

// Safety net for the plain-text rule: strip markdown bold/italic markers the
// model occasionally emits, so "**Clarity**" never shows literal asterisks.
const stripMd = (s: string): string =>
  s
    .replace(/\*\*([^*]+)\*\*/g, "$1")
    .replace(/__([^_]+)__/g, "$1")
    .replace(/\*\*/g, "");

export default function MelvinAI() {
  const reducedMotion = useReducedMotion();
  const pathname = usePathname();
  const project = projectQuestions(pathname);
  const suggestions = project?.questions ?? GENERAL_QUESTIONS;
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [started, setStarted] = useState(false); // typed something since opening
  const [busy, setBusy] = useState(false);
  const [messages, setMessages] = useState<Msg[]>([]);
  const [copiedIdx, setCopiedIdx] = useState<number | null>(null);
  const [expanded, setExpanded] = useState(false); // compact floating vs full-height side drawer
  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const abortRef = useRef<AbortController | null>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const launcherRef = useRef<HTMLButtonElement>(null);

  // Keyboard actions respond at once; only pointer ones animate.
  const [instant, setInstant] = useState(false);
  const close = useCallback((byKeyboard = false) => {
    setInstant(byKeyboard);
    setOpen(false);
  }, []);
  const toggle = (e: React.MouseEvent) => {
    if (open) return close(e.detail === 0); // detail is 0 when Enter or Space fired the click
    setInstant(e.detail === 0);
    setStarted(!!input.trim());
    setOpen(true);
  };

  // Below lg (tablet + mobile): the panel opens as a full-screen overlay
  // regardless of compact/expanded — read after mount to avoid hydration mismatch.
  const [fullScreen, setFullScreen] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(max-width: 1023px)");
    const sync = () => setFullScreen(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  // Only dock (push the page) on screens wide enough that the remaining space
  // still comfortably holds the full-width layout. Below this, the expanded panel
  // floats as a right-side overlay with a backdrop instead of squeezing the page.
  const [wide, setWide] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1600px)");
    const sync = () => setWide(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  // Hide the launcher while the home intro animation is playing (page.tsx
  // broadcasts this). The intro only renders on the home route, so elsewhere
  // the flag stays false and the launcher shows normally.
  const [introActive, setIntroActive] = useState(false);
  useEffect(() => {
    if ((window as Window & { __mjIntroActive?: boolean }).__mjIntroActive) setIntroActive(true);
    const onIntro = (e: Event) => setIntroActive(!!(e as CustomEvent).detail?.active);
    window.addEventListener("mj:intro", onIntro as EventListener);
    return () => window.removeEventListener("mj:intro", onIntro as EventListener);
  }, []);

  // The panel covers the whole viewport when full-screen OR explicitly expanded.
  // Drives the close affordance (header ✕ instead of the bottom orb FAB).
  const covers = fullScreen || expanded;
  // Expanded but NOT docked and NOT full-screen -> right-side overlay (needs backdrop).
  const overlayPanel = open && expanded && !fullScreen && !wide;

  // Dock the page when expanded: push the site shell left (wide screens only,
  // handled in CSS) instead of covering it. Class is the single source of truth.
  useEffect(() => {
    const docked = open && expanded && !fullScreen && wide;
    const root = document.documentElement;
    root.style.setProperty("--mj-panel-w", "min(460px, 100vw)");
    root.classList.toggle("mj-docked", docked);
    return () => root.classList.remove("mj-docked");
  }, [open, expanded, fullScreen, wide]);

  // Keep the transcript pinned to the latest message.
  useEffect(() => {
    const el = scrollRef.current;
    if (el && messages.length) el.scrollTo({ top: el.scrollHeight });
  }, [messages, open]);

  // Grow the field with its text, up to a few lines.
  useEffect(() => {
    const el = inputRef.current;
    if (!el) return;
    el.style.height = "auto";
    el.style.height = `${Math.min(el.scrollHeight, 132)}px`;
  }, [input, open]);

  // Focus the input on open; restore focus to the launcher on close.
  const wasOpen = useRef(false);
  useEffect(() => {
    if (open) inputRef.current?.focus();
    else { if (wasOpen.current) launcherRef.current?.focus(); setExpanded(false); }
    wasOpen.current = open;
  }, [open]);

  // While open: Escape closes, Tab is trapped across the launcher (close) + panel.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") { close(true); return; }
      if (e.key !== "Tab") return;
      const nodes: HTMLElement[] = [];
      if (launcherRef.current) nodes.push(launcherRef.current);
      if (panelRef.current) {
        nodes.push(
          ...Array.from(
            panelRef.current.querySelectorAll<HTMLElement>(
              'button, a[href], textarea, input, [tabindex]:not([tabindex="-1"])'
            )
          ).filter((el) => !el.hasAttribute("disabled") && el.tabIndex !== -1)
        );
      }
      if (nodes.length === 0) return;
      const first = nodes[0], last = nodes[nodes.length - 1];
      const active = document.activeElement as HTMLElement | null;
      if (e.shiftKey && active === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && active === last) { e.preventDefault(); first.focus(); }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open, close]);

  // Core: takes a history ending in the user turn to answer, streams the reply.
  const runChat = useCallback(async (history: Msg[]) => {
    setMessages([...history, { role: "assistant", content: "" }]);
    setBusy(true);
    const controller = new AbortController();
    abortRef.current = controller;

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        // Strip errored turns so failures never become model context.
        body: JSON.stringify({
          messages: history.filter((m) => !m.error).map(({ role, content }) => ({ role, content })),
        }),
        signal: controller.signal,
      });

      if (!res.ok || !res.body) {
        let msg = "Melvin AI is unavailable right now. Try emailing melvinjoshy5@gmail.com.";
        try { const data = await res.json(); if (data?.error) msg = data.error; } catch {}
        setMessages((m) => { const c = [...m]; c[c.length - 1] = { role: "assistant", content: msg, error: true }; return c; });
        return;
      }

      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      let acc = "";
      for (;;) {
        const { done, value } = await reader.read();
        if (done) break;
        acc += decoder.decode(value, { stream: true });
        setMessages((m) => { const c = [...m]; c[c.length - 1] = { role: "assistant", content: stripMd(acc) }; return c; });
      }
    } catch (err) {
      if ((err as Error)?.name === "AbortError") {
        // User stopped it — keep what streamed, drop an empty slot.
        setMessages((m) => {
          const c = [...m];
          const last = c[c.length - 1];
          if (last && last.role === "assistant" && !last.content) c.pop();
          return c;
        });
      } else {
        setMessages((m) => { const c = [...m]; c[c.length - 1] = { role: "assistant", content: "Something went wrong reaching Melvin AI. Please try again.", error: true }; return c; });
      }
    } finally {
      setBusy(false);
      abortRef.current = null;
    }
  }, []);

  const send = useCallback((text: string) => {
    const trimmed = text.trim();
    if (!trimmed || busy) return;
    setInput("");
    runChat([...messages, { role: "user", content: trimmed }]);
  }, [busy, messages, runChat]);

  const stop = useCallback(() => abortRef.current?.abort(), []);

  const retry = useCallback(() => {
    if (busy) return;
    const h = [...messages];
    while (h.length && h[h.length - 1].role === "assistant") h.pop();
    if (h.length) runChat(h);
  }, [busy, messages, runChat]);

  const reset = () => {
    abortRef.current?.abort();
    setMessages([]);
    setInput("");
    setStarted(false);
    inputRef.current?.focus();
  };

  // Questions not asked yet, offered again under the latest answer.
  const asked = new Set(messages.map((m) => m.content));
  const followUps = suggestions.filter((q) => !asked.has(q)).slice(0, 2);

  // Stays true if the text is cleared, so the raccoon does not hop back and forth.
  const docked = started || messages.length > 0;

  const copyMsg = useCallback((i: number, text: string) => {
    navigator.clipboard?.writeText(text)
      .then(() => {
        setCopiedIdx(i);
        setTimeout(() => setCopiedIdx((c) => (c === i ? null : c)), 1400);
      })
      .catch(() => {});
  }, []);

  const still = !!reducedMotion || instant;
  const enter = reducedMotion ? { opacity: 0 } : { opacity: 0, transform: "scale(0.95)" };
  const shown = reducedMotion ? { opacity: 1 } : { opacity: 1, transform: "scale(1)" };

  return (
    <>
      {/* ── Launcher. Steps aside while the panel covers the screen (its header has
            a close button then) and while the home intro plays. ── */}
      {!introActive && (
        <div
          className={`group fixed bottom-5 right-5 z-[720] flex items-center gap-3 transition-opacity duration-150 ${
            open && covers ? "pointer-events-none opacity-0" : "opacity-100"
          }`}
        >
          {/* Hover hint for discoverability; the button has its own label. The
              shadow keeps it readable over light images. */}
          {!open && (
            <span
              aria-hidden
              className="pointer-events-none whitespace-nowrap text-[14px] text-white opacity-0 transition-opacity duration-150 [text-shadow:0_0_2px_rgba(0,0,0,0.9),0_1px_10px_rgba(0,0,0,0.9)] group-hover:opacity-100"
              style={FONT}
            >
              Ask Melvin AI
            </span>
          )}
          <button
            ref={launcherRef}
            type="button"
            aria-label={open ? "Close Melvin AI" : "Open Melvin AI chat"}
            aria-expanded={open}
            tabIndex={open && covers ? -1 : 0}
            onClick={toggle}
            className="relative h-14 w-14 shrink-0 rounded-full text-white/85 transition-transform duration-150 ease-out active:scale-[0.96] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/50 focus-visible:ring-offset-2 focus-visible:ring-offset-black"
          >
            {/* The disc draws in to a smaller close button while the panel is open.
                The button itself keeps its size, so the target stays easy to hit. */}
            <span
              className={`absolute inset-0 block origin-top-right overflow-hidden rounded-full bg-[#0e0d0f] shadow-[0_0_0_1px_rgba(255,255,255,0.12),0_12px_32px_-8px_rgba(0,0,0,0.8)] transition-transform duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] ${
                open ? "scale-[0.72]" : ""
              }`}
            >
              {/* Raccoon and cross share the spot; a little blur hides the swap */}
              <Swap show={!open}>
                <PixelRaccoon width={38} cols={30} />
              </Swap>
              <Swap show={open}>
                <X size={22} strokeWidth={1.75} aria-hidden />
              </Swap>
            </span>
          </button>
        </div>
      )}

      {/* Backdrop for the drawer on mid-size screens, where it overlaps the page */}
      <AnimatePresence>
        {overlayPanel && (
          <motion.div
            className="fixed inset-0 z-[690] bg-black/50"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => close()}
            aria-hidden
          />
        )}
      </AnimatePresence>

      {/* ── Panel: grows out of the launcher, and leaves faster than it arrives ── */}
      <AnimatePresence custom={instant}>
        {open && (
          <motion.div
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-label="Melvin AI chat"
            className="fixed z-[700] flex flex-col overflow-hidden bg-[#0e0e0e] text-white"
            style={{
              ...FONT,
              ...(fullScreen
                ? { inset: 0, height: "100dvh" }
                : expanded
                ? { right: 0, bottom: 0, width: "min(460px, 100vw)", height: "100dvh", borderRadius: 0 }
                : {
                    right: 20,
                    bottom: 92,
                    width: 400,
                    // Snug for the welcome, taller once there is a conversation
                    height: `min(${messages.length ? 600 : 436}px, calc(100dvh - 112px))`,
                    borderRadius: 24,
                  }),
              // The launcher's centre, seen from the panel
              transformOrigin: fullScreen || expanded ? "100% 100%" : "calc(100% - 28px) calc(100% + 44px)",
              boxShadow:
                "0 0 0 1px rgba(255,255,255,0.09), 0 24px 64px -16px rgba(0,0,0,0.8), 0 8px 20px -8px rgba(0,0,0,0.6)",
              transition: reducedMotion
                ? undefined
                : "width 280ms cubic-bezier(0.32,0.72,0,1), height 280ms cubic-bezier(0.32,0.72,0,1), right 280ms cubic-bezier(0.32,0.72,0,1), bottom 280ms cubic-bezier(0.32,0.72,0,1), border-radius 280ms cubic-bezier(0.32,0.72,0,1)",
            }}
            custom={instant}
            variants={{
              hidden: enter,
              shown: { ...shown, transition: { duration: instant ? 0 : 0.24, ease: EASE_OUT } },
              gone: (now: boolean) => ({ ...enter, transition: { duration: now ? 0 : 0.14, ease: EASE_OUT } }),
            }}
            initial="hidden"
            animate="shown"
            exit="gone"
          >
            <header className="flex h-14 shrink-0 items-center justify-between pl-5 pr-3">
              <div className="relative flex items-center">
                <span className="absolute left-0">
                  <Peek show={docked} still={still} delay={0.08}>
                    <PixelRaccoon {...LOGO} />
                  </Peek>
                </span>
                <p
                  className={`text-[15px] font-medium ${still ? "" : "transition-transform duration-200 ease-[cubic-bezier(0.23,1,0.32,1)]"}`}
                  style={{ transform: docked ? `translateX(${LOGO.width + 10}px)` : "none" }}
                >
                  Melvin AI
                </p>
              </div>
              <div className="flex items-center">
                {messages.length > 0 && (
                  <IconButton label="New chat" onClick={reset}>
                    <SquarePen {...ICON} />
                  </IconButton>
                )}
                {!fullScreen && (
                  <IconButton
                    label={expanded ? "Shrink chat" : "Expand chat"}
                    onClick={() => setExpanded((e) => !e)}
                  >
                    {expanded ? <Minimize2 {...ICON} /> : <Maximize2 {...ICON} />}
                  </IconButton>
                )}
                {covers && (
                  <IconButton label="Close Melvin AI" onClick={() => close()}>
                    <X {...ICON} size={18} />
                  </IconButton>
                )}
              </div>
            </header>

            <div
              ref={scrollRef}
              className="scrollbar-hide min-h-0 flex-1 overflow-y-auto overscroll-contain px-5 [mask-image:linear-gradient(transparent,#000_16px,#000_calc(100%-16px),transparent)]"
            >
              {messages.length === 0 ? (
                <Welcome
                  key={pathname}
                  subject={project?.name ?? "my work"}
                  questions={suggestions}
                  onPick={send}
                  animate={!still}
                  peeking={!docked}
                />
              ) : (
                <div aria-live="polite" aria-atomic="false" className="flex flex-col gap-6 py-4">
                  {messages.map((m, i) => {
                    const isLast = i === messages.length - 1;
                    if (m.role === "user") {
                      return (
                        <Rise key={i} still={!!reducedMotion} className="flex justify-end pl-10">
                          <p className="whitespace-pre-wrap break-words rounded-[18px] bg-white/10 px-4 py-2.5 text-[15px] leading-[1.5]">
                            {m.content}
                          </p>
                        </Rise>
                      );
                    }
                    if (!m.content && busy && isLast) {
                      return (
                        <Rise key={i} still={!!reducedMotion} className="flex items-center gap-3">
                          <Thinking />
                          <LoadingHint still={!!reducedMotion} />
                        </Rise>
                      );
                    }
                    const done = !!m.content && !(busy && isLast);
                    return (
                      <div key={i}>
                        <p className="whitespace-pre-wrap break-words text-[15px] leading-[1.6] text-white/85">{m.content}</p>
                        {done && (
                          <div className="-ml-2.5 mt-1 flex items-center">
                            {m.error ? (
                              isLast && (
                                <button
                                  type="button"
                                  onClick={retry}
                                  className="ml-2.5 mt-1 min-h-9 text-[14px] font-medium text-white underline decoration-white/30 underline-offset-4"
                                >
                                  Try again
                                </button>
                              )
                            ) : (
                              <IconButton label={copiedIdx === i ? "Copied" : "Copy answer"} onClick={() => copyMsg(i, m.content)}>
                                <Swap show={copiedIdx !== i}><Copy {...ICON} /></Swap>
                                <Swap show={copiedIdx === i}><Check {...ICON} /></Swap>
                              </IconButton>
                            )}
                          </div>
                        )}
                        {done && isLast && !m.error && followUps.length > 0 && (
                          <Questions items={followUps} onPick={send} animate={!reducedMotion} className="mt-4" />
                        )}
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

            <form
              onSubmit={(e) => { e.preventDefault(); send(input); }}
              className="shrink-0 px-3 pb-[max(12px,env(safe-area-inset-bottom))] pt-2"
            >
              {/* Concentric corners: 24px panel, 12px inset, 12px field */}
              <div className="flex items-end gap-2 rounded-xl bg-white/[0.06] py-1.5 pl-4 pr-1.5 shadow-[0_0_0_1px_rgba(255,255,255,0.08)] transition-shadow duration-150 focus-within:shadow-[0_0_0_1px_rgba(255,255,255,0.24)]">
                {/* 16px on touch screens, so iOS does not zoom the page */}
                <textarea
                  ref={inputRef}
                  value={input}
                  onChange={(e) => {
                    setInput(e.target.value);
                    if (e.target.value.trim()) setStarted(true);
                  }}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); send(input); }
                  }}
                  rows={1}
                  aria-label="Message Melvin AI"
                  placeholder={messages.length ? "Ask a follow-up" : `Ask about ${project?.name ?? "my work"}`}
                  className="scrollbar-hide max-h-[132px] flex-1 resize-none bg-transparent py-2 text-[16px] leading-[1.4] text-white placeholder:text-white/50 focus:!shadow-none focus:!outline-none lg:text-[15px]"
                />
                <button
                  type={busy ? "button" : "submit"}
                  aria-label={busy ? "Stop answering" : "Send message"}
                  onClick={busy ? stop : undefined}
                  disabled={!busy && !input.trim()}
                  className="relative h-10 w-10 shrink-0 rounded-lg !bg-[var(--color-danger)] text-white transition-[transform,background-color,color] duration-150 ease-out active:scale-[0.96] disabled:!bg-white/[0.08] disabled:text-white/40"
                >
                  <Swap show={!busy}><ArrowUp size={18} strokeWidth={2} aria-hidden /></Swap>
                  <Swap show={busy}><Square size={13} fill="currentColor" aria-hidden /></Swap>
                </button>
              </div>
              <p className="pt-1 text-center text-[13px] text-white/55">
                Need more?{" "}
                <a
                  href="mailto:melvinjoshy5@gmail.com"
                  className="inline-block py-1.5 text-white/80 underline decoration-white/30 underline-offset-4 transition-colors duration-150 [@media(hover:hover)]:hover:text-white"
                >
                  Email Melvin
                </a>
              </p>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

const ICON = { size: 16, strokeWidth: 1.75, "aria-hidden": true } as const;

/** Two of these in one button crossfade in place as its state changes. */
function Swap({ show, children }: { show: boolean; children: React.ReactNode }) {
  return (
    <span
      className={`absolute inset-0 flex items-center justify-center transition-[opacity,transform,filter] duration-150 ease-out motion-reduce:transform-none ${
        show ? "opacity-100" : "scale-90 opacity-0 blur-[2px]"
      }`}
    >
      {children}
    </span>
  );
}

function IconButton({ label, onClick, children }: { label: string; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      onClick={onClick}
      className="relative flex h-9 w-9 items-center justify-center rounded-lg text-white/60 transition-[transform,color] duration-150 ease-out active:scale-[0.96] [@media(hover:hover)]:hover:text-white"
    >
      {children}
    </button>
  );
}

/** A short lift as something joins the conversation. */
function Rise({ still, className, children }: { still: boolean; className?: string; children: React.ReactNode }) {
  return (
    <motion.div
      className={className}
      initial={still ? { opacity: 0 } : { opacity: 0, transform: "translateY(8px)" }}
      animate={still ? { opacity: 1 } : { opacity: 1, transform: "translateY(0px)" }}
      transition={{ duration: 0.2, ease: EASE_OUT }}
    >
      {children}
    </motion.div>
  );
}

/** Slides its content up from behind its own bottom edge, and back down faster. */
function Peek({
  show,
  still,
  rise = false,
  delay = 0,
  children,
}: {
  show: boolean;
  still: boolean;
  /** Also come up when first shown, rather than starting in place. */
  rise?: boolean;
  delay?: number;
  children: React.ReactNode;
}) {
  const up = { transform: "translateY(0%)" };
  const down = { transform: "translateY(102%)" };
  return (
    <span className="block overflow-hidden">
      <motion.span
        className="block"
        initial={still || !rise ? false : down}
        animate={show ? up : down}
        transition={
          still
            ? { duration: 0 }
            : show
              ? { duration: 0.24, ease: EASE_OUT, delay: rise ? 0.08 : delay }
              : { duration: 0.14, ease: EASE_OUT }
        }
      >
        {children}
      </motion.span>
    </span>
  );
}

/** First view: the raccoon peeks over the top line of the questions. */
function Welcome({
  subject,
  questions,
  onPick,
  animate,
  peeking,
}: {
  subject: string;
  questions: string[];
  onPick: (q: string) => void;
  animate: boolean;
  peeking: boolean;
}) {
  return (
    <div className="flex min-h-full flex-col justify-end pb-2 pt-4">
      <div className="flex items-end justify-between gap-3">
        <h2 className="pb-6 text-balance text-[28px] font-medium leading-[1.08] tracking-[-0.03em]">
          Ask me about {subject}
        </h2>
        <span className="block shrink-0">
          <Peek show={peeking} still={!animate} rise>
            <PixelRaccoon {...PERCH} />
          </Peek>
        </span>
      </div>
      <Questions items={questions} onPick={onPick} animate={animate} />
    </div>
  );
}

function Questions({
  items,
  onPick,
  animate,
  className = "",
}: {
  items: string[];
  onPick: (q: string) => void;
  animate: boolean;
  className?: string;
}) {
  return (
    <ul className={`border-t border-white/10 ${className}`}>
      {items.map((q, i) => (
        <motion.li
          key={q}
          className="border-b border-white/10 last:border-b-0"
          initial={animate ? { opacity: 0, transform: "translateY(6px)" } : false}
          animate={{ opacity: 1, transform: "translateY(0px)" }}
          transition={{ duration: 0.24, ease: EASE_OUT, delay: 0.06 + i * 0.04 }}
        >
          <button
            type="button"
            onClick={() => onPick(q)}
            className="group/q flex min-h-11 w-full items-center justify-between gap-4 py-2.5 text-left text-[14px] leading-[1.35] text-white/75 transition-[transform,color] duration-150 ease-out active:scale-[0.99] [@media(hover:hover)]:hover:text-white"
          >
            {q}
            <ArrowRight
              size={16}
              strokeWidth={1.75}
              aria-hidden
              className="shrink-0 text-white/40 transition-[transform,color] duration-150 ease-out [@media(hover:hover)]:group-hover/q:translate-x-0.5 [@media(hover:hover)]:group-hover/q:text-white"
            />
          </button>
        </motion.li>
      ))}
    </ul>
  );
}

/** Three pixels that light up in turn while an answer is on its way. */
function Thinking() {
  return (
    <span aria-hidden className="flex gap-1">
      {[0, 1, 2].map((i) => (
        <span
          key={i}
          className="h-1.5 w-1.5 animate-pulse bg-[#ef4a32]"
          style={{ animationDuration: "1s", animationDelay: `${i * 0.16}s` }}
        />
      ))}
    </span>
  );
}

// Small witty subtexts that cycle while a reply is loading. On-brand
// (raccoon, pixels, design, transit) — British spelling, no em dashes.
const LOADING_HINTS = [
  "Consulting the raccoon",
  "Digging through case studies",
  "Pixel-pushing an answer",
  "Rifling through the archives",
  "Rummaging for the good bits",
  "Checking Melvin's notes",
  "Warming up the dot matrix",
  "Tracing the route lines",
  "Brewing a proper answer",
  "Finding the pattern underneath",
];

function LoadingHint({ still = false }: { still?: boolean }) {
  const [i, setI] = useState(0);
  useEffect(() => {
    setI(Math.floor(Math.random() * LOADING_HINTS.length)); // fresh start each load
    if (still) return;
    const id = setInterval(() => setI((p) => (p + 1) % LOADING_HINTS.length), 2400);
    return () => clearInterval(id);
  }, [still]);

  return (
    <AnimatePresence mode="wait" initial={false}>
      <motion.span
        key={i}
        className="text-[14px] text-white/60"
        initial={{ opacity: 0, filter: "blur(2px)" }}
        animate={{ opacity: 1, filter: "blur(0px)" }}
        exit={{ opacity: 0, filter: "blur(2px)" }}
        transition={{ duration: 0.18 }}
      >
        {LOADING_HINTS[i]}
      </motion.span>
    </AnimatePresence>
  );
}
