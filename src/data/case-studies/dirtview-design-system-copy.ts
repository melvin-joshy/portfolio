import type { CaseStudyAsset } from "./types";

/* "Building a design system for Dirtview": narrative and visual slots, in
   reading order. The page is app/projects/dirtview/design-system/page.tsx. */

/** The visuals that follow a section. With no assets yet it is pending: a thin
    labelled row in local development, nothing on the published site. */
export type VisualSlot = { id: string; label: string; assets?: CaseStudyAsset[] };

/* Approved exports, copied byte for byte into public/dirtview. */
const image = (file: string, height: number, alt: string, caption?: string): CaseStudyAsset => ({
  type: "image",
  src: `/dirtview/ds-${file}.webp`,
  width: 1920,
  height,
  alt,
  caption,
  panOnPhone: true,
});

export const designSystemCopy = {
  title: "Building a design system for Dirtview.",
  descriptor:
    "Turning scattered styles into a shared visual and interaction language for an existing construction-management product.",

  meta: [
    { label: "Role", value: "Product Design" },
    { label: "Team", value: "Tempo Labs, Dirtview developers" },
    { label: "Scope", value: "Design systems, UI foundations, components, Flutter implementation" },
  ],

  sections: [
    {
      id: "audit",
      nav: "The starting point",
      heading: "A style guide wasn't enough.",
      body: [
        "Dirtview already had a style guide, but very little of it was being used. The design file contained numerous variations in color, typography, and component shapes, while the Flutter application relied on conflicting themes and hard-coded styles.",
        "The original brief was to consolidate those styles into shared tokens. I expanded that work into a reusable component system that could support both the new AI agents and the existing product.",
      ],
    },
    {
      id: "foundations",
      nav: "Foundations",
      heading: "Keep the identity. Change the rules.",
      body: [
        "I built on Dirtview's existing visual identity rather than introducing something entirely new. Warm earth tones became the foundation, ink carried primary actions, and copper gave Scout a recognizable presence.",
        "The larger change was defining how those choices should be used. Typography, spacing, shapes, colors, and component states became shared rules rather than decisions repeated across individual screens.",
      ],
    },
    {
      id: "densities",
      nav: "Field and office",
      heading: "One system, two ways of working.",
      body: [
        "Dirtview serves people working in very different environments. On-site workers often need to capture information quickly on their phones, while project managers and inspection leads review detailed records and documents on desktop.",
        "I designed for those different contexts using the same foundations. Mobile prioritizes larger touch targets, fewer competing actions, and clear listening or paused states for voice interactions. Desktop supports denser layouts, persistent context, and more detailed review controls.",
      ],
    },
    {
      id: "components",
      nav: "Components",
      heading: "Components need rules, not just variants.",
      body: [
        "One challenge was keeping AI actions recognizable without letting them compete with the primary action on each page. I introduced a secondary Scout treatment so the existing page action remained visually dominant.",
        "I also defined reusable patterns for citations, AI-prepared drafts, and human approval. These established consistent ways to inspect generated information and review it before taking action.",
      ],
    },
    {
      id: "restyle",
      nav: "Restyle",
      heading: "Restyle, not redesign.",
      body: [
        "The difficult part wasn't simply defining new components. It was introducing them into an existing product without disrupting workflows that people already used.",
        "I followed a simple rule: update the styling and reusable components while keeping the underlying behavior intact. As the system extended from the AI agents into existing project-management screens, the changes stayed focused on the interface rather than rebuilding the product.",
      ],
    },
    {
      id: "flutter",
      nav: "Flutter",
      heading: "From design to Flutter.",
      body: [
        "The system needed to work beyond the design canvases. I used code-based reference components and a shared token source that generated corresponding CSS and Dart values, giving the Flutter developers a concrete starting point.",
        "A developer carried out the first Flutter adoption, and I contributed further UI-focused changes as the system expanded across the application. The implementation became a collaborative effort rather than a separate design deliverable.",
      ],
    },
    {
      id: "results",
      nav: "What changed",
      heading: "What changed.",
      body: [
        "The system moved beyond the design canvases and into the Flutter application. Shared tokens and components were adopted across AI-agent and existing project-management screens.",
        "The migration also reduced reliance on hard-coded styling and older theme references.",
      ],
    },
    {
      id: "reflection",
      nav: "Looking back",
      heading: "Looking back.",
      body: [
        "The biggest lesson was that a design system needs to work within the product it is changing. Defining the components was only part of it; making them practical to adopt without disrupting familiar workflows mattered just as much.",
        "If I continued this work, I'd focus on keeping the documentation and Flutter implementation aligned as the product evolves.",
      ],
    },
  ],

  /* Code-standardization counts between two dates, not productivity results.
     The color count leaves out theme and token files, drawings, and admin. */
  metrics: {
    items: [
      { value: "84%", label: "Fewer hard-coded colors" },
      { value: "89%", label: "Fewer legacy theme references" },
      { value: "94%", label: "Fewer direct Google Fonts calls" },
      { value: "198", label: "Flutter files importing Dirt widgets" },
    ],
    note: "Measured across the shared Flutter codebase between November 9 and December 27, 2026.",
  },
};

/* Keys match the section each one follows; the results and reflection have
   none. 07 is pending: add its asset here once it is approved. */
export const designSystemVisuals: Partial<Record<string, VisualSlot>> = {
  overview: {
    id: "01",
    label: "Overview",
    assets: [
      image(
        "01-overview",
        1280,
        "Parts of the Dirtview design system: an RFI approval card, a Draft with Agents button, the ink, earth, and copper palette, type, status badges, a source reference, and form controls."
      ),
    ],
  },
  audit: {
    id: "02",
    label: "Audit",
    assets: [
      image(
        "02-audit",
        1280,
        "Inconsistencies in the original product: mismatched add buttons, page titles, avatars, and status badges, and two themes with different colors. The audit found 114 fill colors, 46 type sizes, and 38 radii, with shared styles on 0.6% of text layers and 0.2% of fills.",
        "Original styling variations and shared-style adoption."
      ),
    ],
  },
  foundations: {
    id: "03",
    label: "Foundations",
    assets: [
      image(
        "03-foundations",
        1280,
        "Design foundations: earth tones for surfaces, lines, and text, ink for main actions, copper for Scout and the logo, and status colors, beside the type scale, a 4px spacing grid, and 6px corners.",
        "Shared color, typography and component rules."
      ),
    ],
  },
  densities: {
    id: "04",
    label: "Field and office",
    assets: [
      image(
        "04-field-office",
        1280,
        "Field and office side by side. Field: a large listening control with pause, start over, and done, and a 48px minimum target. Office: a dense submittal table with sources and statuses, an approval bar, and 36px default controls.",
        "Two working contexts, one visual foundation."
      ),
    ],
  },
  components: {
    id: "05",
    label: "Component rules",
    assets: [
      image(
        "05-component-rules",
        1280,
        "One primary action per context: Create RFI in ink, Draft with Agents as the Scout secondary button, and Start estimate in copper inside Agents. Below, a source chip, a Prepared by Scout draft label, and controls to keep editing or approve and save the draft.",
        "Action hierarchy, attribution and review."
      ),
    ],
  },
  restyle: {
    id: "06",
    label: "Before and after",
    assets: [
      image(
        "06-before-after",
        1280,
        "The RFI list in November and December 2026. The main action stays ink, summary cards share a border, and outlined priority badges become filled.",
        "RFI styling across the November and December Flutter builds."
      ),
      image(
        "06b-status-detail",
        864,
        "Close-up of the RFI table in November and December 2026. Column headers now match, and status and priority share one badge style.",
        "Status and priority treatments, before and after."
      ),
    ],
  },
  flutter: { id: "07", label: "Design-to-code token pipeline" },
};
