"use client";

import { useEffect, useRef } from "react";

/* The raccoon's head as red halftone dots, peeking over whatever line its bottom
   edge sits on. Still: it has no motion of its own. */

const SRC = "/racoon%202.webp";
// Head only, cut where the chin meets the ledge. Pixels of the 420 x 263 art.
const HEAD = { x: 42, y: 32, w: 236, h: 131 };
const RACCOON_RATIO = HEAD.h / HEAD.w;

let art: HTMLImageElement | undefined; // shared, so later raccoons paint at once

export function PixelRaccoon({ width, cols }: { width: number; cols: number }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const height = width * RACCOON_RATIO;

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    const rows = Math.round(cols * RACCOON_RATIO);
    // The art is redrawn onto this tiny canvas, one pixel per dot.
    const grid = document.createElement("canvas");
    grid.width = cols;
    grid.height = rows;
    const gctx = grid.getContext("2d");
    if (!canvas || !ctx || !gctx) return;

    const image = (art ??= Object.assign(new Image(), { src: SRC }));
    const paint = () => {
      const dpr = Math.min(3, window.devicePixelRatio || 1);
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.scale(dpr, dpr);
      gctx.imageSmoothingQuality = "high";
      // Leaves out the shoulder behind the right cheek.
      gctx.beginPath();
      gctx.moveTo(0, 0);
      gctx.lineTo(cols, 0);
      gctx.lineTo(cols, rows * 0.58);
      gctx.lineTo(cols * 0.83, rows);
      gctx.lineTo(0, rows);
      gctx.clip();
      gctx.drawImage(image, HEAD.x, HEAD.y, HEAD.w, HEAD.h, 0, 0, cols, rows);
      const d = gctx.getImageData(0, 0, cols, rows).data;
      const gap = width / cols;
      for (let j = 0; j < rows; j++) {
        for (let i = 0; i < cols; i++) {
          const k = (j * cols + i) * 4;
          // The white fur becomes dots, so the mask, eyes and nose stay open.
          const light = ((0.299 * d[k] + 0.587 * d[k + 1] + 0.114 * d[k + 2]) / 255) * (d[k + 3] / 255);
          const weight = Math.min(1, (light - 0.3) / 0.4);
          if (weight < 0.25) continue;
          const nd = Math.min(1, Math.hypot(i / cols - 0.5, (j / rows - 0.5) * 0.8) * 1.6); // 0 centre -> 1 edge
          ctx.fillStyle = `rgb(${Math.round(255 - nd * 50)},${Math.round(74 - nd * 40)},${Math.round(50 - nd * 25)})`;
          ctx.beginPath();
          ctx.arc((i + 0.5) * gap, (j + 0.5) * gap, gap * 0.46 * (0.35 + 0.65 * weight), 0, Math.PI * 2);
          ctx.fill();
        }
      }
    };
    if (image.complete && image.naturalWidth) {
      paint();
      return;
    }
    image.addEventListener("load", paint);
    return () => image.removeEventListener("load", paint);
  }, [width, height, cols]);

  return <canvas ref={ref} aria-hidden className="block" style={{ width, height }} />;
}
