"use client";

import type { CaseStudyAsset } from "@/data/case-studies/types";
import { useLightbox } from "@/components/projects/Lightbox";
import { LoopVideo } from "@/components/projects/LoopVideo";

/* Shows an asset uncropped at its own proportions. The exports carry their own
   background, so nothing is added around them.

   Plain <img>, as on the other project pages. */

export function Media({ asset, eager = false }: { asset: CaseStudyAsset; eager?: boolean }) {
  const lightbox = useLightbox();
  const { src, alt, width, height } = asset;

  if (asset.type === "video") {
    return (
      <LoopVideo src={src} poster={asset.poster} alt={alt} aspectRatio={`${width} / ${height}`} eager={eager} />
    );
  }

  return (
    <button
      type="button"
      aria-label={`Enlarge: ${alt}`}
      onClick={() => lightbox?.open({ src, alt, panOnPhone: asset.panOnPhone })}
      data-cursor="ZOOM"
      data-cursor-variant="zoom"
      className="block w-full cursor-none"
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={src}
        alt={alt}
        width={width}
        height={height}
        loading={eager ? "eager" : "lazy"}
        fetchPriority={eager ? "high" : undefined}
        decoding="async"
        className="block h-auto w-full rounded-sm"
      />
    </button>
  );
}
