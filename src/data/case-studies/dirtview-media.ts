import type { CaseStudyAsset } from "./types";

/* Every visual on the Dirtview page, in reading order. Files live in
   public/dirtview and keep their export names and numbers. 04 and 12
   are left out on purpose: 03 and 02 already cover them. */

const DIR = "/dirtview/dirtview-";
const SCREEN = { width: 1920, height: 1080 };

export const dirtviewMedia = {
  hero: {
    type: "video",
    src: `${DIR}01-hero.mp4`,
    poster: `${DIR}01-hero-poster.webp`,
    alt: "A Scout answer about a subcontract. Selecting a citation opens the foundation and slab plan, with the cited area highlighted.",
    ...SCREEN,
  },
  overview: {
    type: "video",
    src: `${DIR}02-product-overview.mp4`,
    poster: `${DIR}02-product-overview-poster.jpg`,
    alt: "Walkthrough from the Dirtview dashboard into Scout, Voice-to-RFI, Estimator, and the agents page.",
    ...SCREEN,
  },
  scoutActions: {
    type: "video",
    src: `${DIR}03-scout-chat.mp4`,
    poster: `${DIR}03-scout-chat-poster.webp`,
    alt: "Scout answers a question across three projects, then asks which project an RFI belongs to before starting it.",
    ...SCREEN,
  },
  scoutConflict: {
    type: "video",
    src: `${DIR}05-scout-citations.mp4`,
    poster: `${DIR}05-scout-citations-poster.webp`,
    alt: "Scout flags that a drawing and a specification disagree on footing depth, and each source is opened to compare them.",
    ...SCREEN,
  },
  scoutReview: {
    type: "image",
    src: `${DIR}06-scout-review.webp`,
    alt: "Review RFI draft screen. Each field shows where its content came from, beside the sources, a run record, and the Approve and save draft button.",
    ...SCREEN,
  },
  voice: {
    type: "video",
    src: `${DIR}07-voice-capture.mp4`,
    poster: `${DIR}07-voice-capture-poster.webp`,
    alt: "On a phone, a worker describes an issue aloud. Scout fills in the RFI fields, asks for the missing due date, and shows the draft for review.",
    ...SCREEN,
  },
  voiceReview: {
    type: "image",
    src: `${DIR}08-rfi-review.webp`,
    alt: "The phone recording screen beside Scout's question about the due date and the structured RFI ready to review.",
    ...SCREEN,
  },
  // 15 and 16 compare real earlier explorations with the final design.
  estimatorProcess: {
    type: "image",
    src: `${DIR}15-estimator-process.webp`,
    alt: "Before and after. Earlier exploration: the list of subcontractors and the requirements for one subcontractor were two separate pages. Consolidated review: one screen, with subcontractors that need attention listed first, the selected one's requirements beside them, and the next step on the right.",
    ...SCREEN,
  },
  estimator: {
    type: "video",
    src: `${DIR}09-estimator.mp4`,
    poster: `${DIR}09-estimator-poster.webp`,
    alt: "An estimate moves from scope breakdown to qualification review, where subcontractors needing attention are listed first beside their requirements.",
    ...SCREEN,
  },
  submittalRegister: {
    type: "image",
    src: `${DIR}10-submittal-register.webp`,
    alt: "Submittal register with 64 items, showing the type, source reference, responsible company, and contact for each.",
    ...SCREEN,
  },
  submittalProcess: {
    type: "image",
    src: `${DIR}16-submittal-process.webp`,
    alt: "Before and after. Earlier exploration: half of the item drawer was a source browser, with filters, search, and paging through 50 sources. Refined source inspection: three source chips sit at the top, leaving room for the addendum warning and the cited paragraph, with the register still visible behind.",
    ...SCREEN,
  },
  submittalSources: {
    type: "video",
    src: `${DIR}11-submittal-sources.mp4`,
    poster: `${DIR}11-submittal-sources-poster.webp`,
    alt: "A register item opens in a drawer, where source chips switch between the specification and the addendum that changed it.",
    ...SCREEN,
  },
} satisfies Record<string, CaseStudyAsset>;

/** Previews for "More from Dirtview", by page slug. Both are 1440 x 960. */
export const dirtviewPreviews: Record<string, string> = {
  "design-system": `${DIR}13-design-system.webp`,
  website: `${DIR}14-website.webp`,
};
