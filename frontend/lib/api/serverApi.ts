import axios from "axios";
import type { Answer } from "@/types/answer";
import type { Topic } from "@/lib/topics";
import type { Question } from "@/types/question";
import type { Word } from "@/types/word";
import { backendApi } from "./api";

export const getWords = async (): Promise<Word[]> => {
  const { data } = await backendApi.get<Word[]>("/words");
  return data;
};

export const getQuestions = async (topic?: Topic): Promise<Question[]> => {
  const { data } = await backendApi.get<Question[]>("/questions", {
    params: { topic },
  });
  return data;
};

export const getAnswer = async (questionId: string): Promise<Answer | null> => {
  try {
    const { data } = await backendApi.get<Answer>(
      `/questions/${questionId}/answer`,
    );
    return data;
  } catch (error) {
    if (
      axios.isAxiosError(error) &&
      error.response?.status === 404 &&
      error.response.data?.message === "Answer not found"
    ) {
      return null;
    }
    throw error;
  }
};
