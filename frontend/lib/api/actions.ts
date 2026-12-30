"use server";

import { saveAnswer } from "@/lib/api/serverApi";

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
