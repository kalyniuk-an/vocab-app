import type { Topic } from "@/lib/topics";

export type ReviewStatus = "approved" | "rejected";

export interface Suggestion {
  _id: string;
  questionId: { _id: string; text: string; topic: Topic };
  content: string;
  createdAt: string;
}
