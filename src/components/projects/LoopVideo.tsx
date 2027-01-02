"use client";

import { createContext, useContext, useEffect, useId, useRef, useState } from "react";
import { Pause, Play, RotateCcw } from "lucide-react";

const NearContext = createContext(false);

const videosIn = (el: HTMLElement | null) => Array.from(el?.querySelectorAll("video") ?? []);
const playAll = (el: HTMLElement | null) => videosIn(el).forEach((v) => v.play().catch(() => {}));
const pauseAll = (el: HTMLElement | null) => videosIn(el).forEach((v) => v.pause());

/* A panel holding one or more silent looping videos, with pause and restart at
   its top right. The buttons act on every video inside, so a pair of phones
   stays in step. Videos play only while the panel is on screen. If the viewer
   pauses, they stay paused on scrolling back. With reduced motion they wait on
   the poster until play is pressed. */
export function VideoStage({
  children,
  description,
  className = "",
  style,
  eager = false,
}: {
  children: React.ReactNode;
  /** What the video shows. Read by screen readers, and ties the buttons to it. */
  description?: string;
  className?: string;
  style?: React.CSSProperties;
  /** Load the poster straight away. Use for a cover only. */
  eager?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const descriptionId = useId();
  const pausedByViewer = useRef(false);
  const [near, setNear] = useState(eager);
  const [playing, setPlaying] = useState(false);

  // Posters have no native lazy loading, so wait until the panel is close.
  useEffect(() => {
    const el = ref.current;
    if (!el || near) return;
    const io = new IntersectionObserver(([entry]) => entry.isIntersecting && setNear(true), {
      rootMargin: "800px",
    });
    io.observe(el);
    return () => io.disconnect();
  }, [near]);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    pausedByViewer.current = mq.matches;
    const onMotionChange = () => {
      pausedByViewer.current = mq.matches;
      if (mq.matches) pauseAll(el);
    };
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) pauseAll(el);
        else if (!pausedByViewer.current) playAll(el);
      },
      { threshold: 0.2 }
    );
    // Media events do not bubble, so listen in the capture phase.
    const sync = () => setPlaying(videosIn(el).some((v) => !v.paused));
    io.observe(el);
    mq.addEventListener("change", onMotionChange);
    el.addEventListener("play", sync, true);
    el.addEventListener("pause", sync, true);
    return () => {
      io.disconnect();
      mq.removeEventListener("change", onMotionChange);
      el.removeEventListener("play", sync, true);
      el.removeEventListener("pause", sync, true);
    };
  }, []);

  const toggle = () => {
    pausedByViewer.current = playing;
    if (playing) pauseAll(ref.current);
    else playAll(ref.current);
  };

  const restart = () => {
    pausedByViewer.current = false;
    videosIn(ref.current).forEach((v) => (v.currentTime = 0));
    playAll(ref.current);
  };

  return (
    <div ref={ref} className={`relative ${className}`} style={style}>
      {description && (
        <p id={descriptionId} className="sr-only">
          Silent video: {description}
        </p>
      )}
      <NearContext.Provider value={near}>{children}</NearContext.Provider>
      <div className="absolute right-0 top-0 z-10 flex md:right-3 md:top-3">
        <Control label={playing ? "Pause video" : "Play video"} describedBy={description && descriptionId} onClick={toggle}>
          {playing ? <Pause {...ICON} /> : <Play {...ICON} />}
        </Control>
        <Control label="Restart video" describedBy={description && descriptionId} onClick={restart}>
          <RotateCcw {...ICON} />
        </Control>
      </div>
    </div>
  );
}

/** A video inside a VideoStage, which decides when it plays. */
export function StageVideo({
  src,
  poster,
  className,
  style,
  onClick,
}: {
  src: string;
  poster?: string;
  className?: string;
  style?: React.CSSProperties;
  onClick?: () => void;
}) {
  const near = useContext(NearContext);
  return (
    <video
      src={encodeURI(src)}
      poster={near && poster ? encodeURI(poster) : undefined}
      loop
      muted
      playsInline
      preload={near ? "metadata" : "none"}
      onClick={onClick}
      data-cursor={onClick && "ZOOM"}
      data-cursor-variant={onClick && "zoom"}
      className={className}
      style={style}
    />
  );
}

/** A full-width video on its own. */
export function LoopVideo({
  src,
  poster,
  alt,
  aspectRatio,
  eager,
}: {
  src: string;
  poster?: string;
  alt: string;
  /** CSS aspect-ratio. Reserves the space before the video loads. */
  aspectRatio: string;
  eager?: boolean;
}) {
  return (
    <VideoStage eager={eager} description={alt}>
      <StageVideo
        src={src}
        poster={poster}
        className="block w-full rounded-sm object-cover"
        style={{ aspectRatio }}
      />
    </VideoStage>
  );
}

const ICON = { size: 15, strokeWidth: 2, "aria-hidden": true } as const;

/* 44px target around a smaller disc. The disc is a span because globals.css
   clears the background of focused buttons. */
function Control({
  label,
  describedBy,
  onClick,
  children,
}: {
  label: string;
  describedBy?: string;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      aria-label={label}
      aria-describedby={describedBy}
      title={label}
      onClick={onClick}
      className="group/control flex h-11 w-11 items-center justify-center rounded-full"
    >
      <span className="flex h-7 w-7 items-center justify-center rounded-full bg-black/65 text-white transition-colors duration-150 group-hover/control:bg-black/90 md:h-9 md:w-9">
        {children}
      </span>
    </button>
  );
}
