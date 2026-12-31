"use server";

import { reviewSuggestion, saveAnswer } from "@/lib/api/serverApi";
import type { ReviewStatus } from "@/types/suggestion";

export const uploadAnswer = async (
  questionId: string,
  content: string,
): Promise<boolean> => {
  try {
    await saveAnswer(questionId, content);
    return true;
  } catch {
    return false;
  }
};

export const review = async (
  id: string,
  status: ReviewStatus,
): Promise<boolean> => {
  try {
    await reviewSuggestion(id, status);
    return true;
  } catch {
    return false;
  }
};
