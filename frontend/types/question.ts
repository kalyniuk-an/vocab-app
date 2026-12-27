export type Topic = "html-css" | "javascript" | "react" | "nodejs";

export interface Question {
  _id: string;
  topic: Topic;
  text: string;
  createdAt: string;
  updatedAt: string;
}
