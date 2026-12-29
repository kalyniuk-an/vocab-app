import type { Topic } from "@/lib/topics";

export interface Question {
  _id: string;
  topic: Topic;
  text: string;
  hasAnswer: boolean;
  createdAt: string;
  updatedAt: string;
}

export type QuestionDetails = Omit<Question, "hasAnswer">;
