export const TOPICS = [
  { value: "html-css", label: "HTML/CSS" },
  { value: "javascript", label: "JavaScript" },
  { value: "react", label: "React" },
  { value: "nodejs", label: "Node.js" },
] as const;

export type Topic = (typeof TOPICS)[number]["value"];
