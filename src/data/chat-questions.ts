/* Suggested questions for the Melvin AI chat. On a case study the visitor sees
   that project's questions; everywhere else, the general ones.

   Kept apart from projects.ts because the chat loads on every page. Each
   question must be answerable from the facts in projects.ts, and must name the
   project, since the chatbot is not told which page the visitor is on.

   Three each. Ask about the work, never whether it shipped or is finished: that
   only plants a doubt the visitor did not have. */

type ProjectQuestions = { name: string; questions: string[] };

export const GENERAL_QUESTIONS = [
  "What does Melvin do?",
  "Tell me about Tempo",
  "Best project to look at?",
];

const PROJECT_QUESTIONS: Record<string, ProjectQuestions> = {
  clarity: {
    name: "Clarity",
    questions: [
      "Why did Melvin build Clarity?",
      "What was hardest about designing Clarity?",
      "How does Clarity use AI?",
    ],
  },
  crewslink: {
    name: "CrewsLink",
    questions: [
      "What did Melvin design for CrewsLink?",
      "How does CrewsLink handle messy crew manifests?",
      "What was the hardest part of CrewsLink?",
    ],
  },
  dirtview: {
    name: "Dirtview",
    questions: [
      "What did Melvin design for Dirtview?",
      "How does Scout handle sources in Dirtview?",
      "What would Melvin do differently on Dirtview?",
    ],
  },
  "marys-land-farm": {
    name: "Mary's Land Farm",
    questions: [
      "How did seven tools become one at Mary's?",
      "What was the biggest decision at Mary's?",
      "What was the result for Mary's?",
    ],
  },
  ontra: {
    name: "Ontra",
    questions: [
      "What did Melvin change in Ontra?",
      "How do the Ontra map and panel work together?",
      "How does Ontra show several routes at one stop?",
    ],
  },
  "frame-studio": {
    name: "Frame Studio",
    questions: [
      "What is Frame Studio?",
      "Why did Melvin build Frame Studio?",
      "What can I export from Frame Studio?",
    ],
  },
  aura: {
    name: "Aura",
    questions: [
      "Who is Aura designed for?",
      "How does mood shape the Aura experience?",
      "What principles guided Aura?",
    ],
  },
  "deco-ar": {
    name: "Deco AR",
    questions: [
      "What problem does Deco AR solve?",
      "How does onboarding work in Deco AR?",
      "What did Melvin learn from Deco AR?",
    ],
  },
};

/** The project a path belongs to, including pages nested under it. */
export function projectQuestions(pathname: string): ProjectQuestions | undefined {
  const id = pathname.match(/^\/projects\/([^/]+)/)?.[1];
  return id ? PROJECT_QUESTIONS[id] : undefined;
}
