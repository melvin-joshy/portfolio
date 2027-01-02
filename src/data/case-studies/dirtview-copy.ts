/* Dirtview narrative, in reading order. */

export const dirtviewCopy = {
  title: "Designing AI agents for construction teams.",
  descriptor:
    "Bringing conversational AI, field reporting, and document-based workflows into Dirtview's existing project-management platform.",

  meta: [
    { label: "Role", lines: ["Product Design"] },
    { label: "Team", lines: ["Anas and Adnan, Developers"] },
    { label: "Scope", lines: ["AI agents, interaction design, mobile UX"] },
  ],

  overview: {
    nav: "Overview",
    heading: "Bringing AI into construction project management.",
    body: [
      "Dirtview helps construction teams manage projects, documents, and everyday work from the site to the office.",
      "I worked on Dirtview as a Product Designer at Tempo Labs, designing new AI-agent experiences across Scout, Voice-to-RFI, Estimator, and Submittal Champion. Alongside this work, I proposed a shared design system and designed a new direction for the marketing website.",
      "The challenge was making AI useful within existing project workflows—helping teams work with documents and prepare records while keeping the context needed to review them.",
    ],
  },

  scout: {
    nav: "Scout",
    heading: "Ask first. Choose a project when it matters.",
    body: [
      "Scout lets teams ask questions across their projects without selecting one upfront.",
      "I explored a chat-first approach that kept conversations flexible, while requiring users to confirm the relevant project before creating or updating records.",
    ],
  },

  sources: {
    nav: "Sources",
    heading: "Every answer needs a source.",
    body: [
      "Drawings change, specifications get revised, and project documents sometimes disagree.",
      "Scout needed to make these differences visible. I designed interactions for inspecting cited information and recognizing when sources conflicted or required further review.",
    ],
    review: [
      "Scout could also prepare project records, but users needed to review the information and its sources before approving the next step.",
    ],
  },

  voice: {
    nav: "Voice-to-RFI",
    heading: "Reporting an issue by speaking.",
    body: [
      "Voice-to-RFI lets construction workers describe an issue aloud instead of manually filling out a request for information (RFI).",
      "I designed a full-screen mobile experience where workers can explain the problem in one go, answer follow-up questions when needed, and review the prepared RFI. It was built and is live in the Dirtview mobile app.",
    ],
    review: [
      "The resulting draft keeps the source of each field visible, allowing workers to distinguish spoken information, document references, and their own edits.",
    ],
  },

  estimator: {
    nav: "Estimator",
    heading: "Keeping the next decision visible.",
    body: [
      "Estimator helps teams organize estimating work and review subcontractor qualifications.",
      "Reviewing a subcontractor meant moving between the overview and its detailed requirements. I proposed keeping both in one workspace, with unresolved qualifications at the top so the next action stayed visible.",
    ],
  },

  submittal: {
    nav: "Submittal Champion",
    heading: "Keeping requirements connected to their sources.",
    body: ["Submittal Champion helps teams prepare a register from project specifications."],
    sources: [
      "The earlier design gave source management too much space for a task that mostly involved checking references. I simplified it to source chips inside the item drawer, keeping the register visible while users checked specifications and addenda.",
    ],
  },

  landed: {
    nav: "Looking back",
    heading: "Looking back.",
    body: [
      "The AI-agent experiences are now rolling out to Dirtview's design partners, with encouraging early feedback.",
      "The biggest challenge was designing how people work with AI-generated information, not just how they receive it. Across the agents, I focused on making it easier to check sources, correct information, and review work before taking action.",
      "If I'd had more time, I would have liked to test these workflows directly with construction teams before implementation. In particular, I'd want to see where users hesitate, which AI-generated details they correct, and when they prefer doing something manually. Those observations could have helped refine the interactions before the wider rollout.",
    ],
  },

  /* A row without an href shows "Coming soon" and is not a link. When the new
     website launches, give its row href: "https://..." (opens in a new tab). */
  more: {
    heading: "Explore more from Dirtview.",
    items: [
      {
        slug: "design-system",
        href: "/projects/dirtview/design-system",
        title: "Building Dirtview's design system",
        body: "Shared foundations and reusable components.",
      },
      {
        slug: "website",
        title: "Designing the Dirtview website",
        body: "A new direction for the marketing site.",
      },
    ] as { slug: string; title: string; body: string; href?: string }[],
  },
};
