export type PortfolioView = "projects" | "about" | "contact";

export type FlowNode = {
  id: PortfolioView;
  label: string;
  prompt: string;
  next: PortfolioView[];
  assistantHint: string;
};

export const FLOW_TREE: Record<PortfolioView, FlowNode> = {
  projects: {
    id: "projects",
    label: "View Projects",
    prompt: "Show me your featured projects",
    next: ["about", "contact"],
    assistantHint:
      "Present 2-3 flagship projects with measurable impact, then offer deep dive.",
  },
  about: {
    id: "about",
    label: "About",
    prompt: "Tell me about your background",
    next: ["projects", "contact"],
    assistantHint:
      "Summarize background, strengths, and working style in a concise narrative.",
  },
  contact: {
    id: "contact",
    label: "Contact",
    prompt: "How can I contact you?",
    next: ["projects", "about"],
    assistantHint:
      "Give direct contact options and suggest best channel based on intent.",
  },
};

export const QUICK_ACTIONS = Object.values(FLOW_TREE).map((node) => ({
  id: node.id,
  label: node.label,
  prompt: node.prompt,
}));
