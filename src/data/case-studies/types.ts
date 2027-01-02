/** One full-width visual: a looping silent video or a still. */
export type CaseStudyAsset = {
  type: "image" | "video";
  /** Public path. */
  src: string;
  /** Still for a video: shown while it loads and under reduced motion. */
  poster?: string;
  alt: string;
  caption?: string;
  /** Pixel size of the file, so its space is reserved before it loads. */
  width: number;
  height: number;
  /** Opens larger than a phone screen, to pan around. For images with small labels. */
  panOnPhone?: boolean;
};
