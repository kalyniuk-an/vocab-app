import axios from "axios";
import { cache } from "react";
import type { Topic } from "@/lib/topics";
import type { Answer } from "@/types/answer";
import type { Question, QuestionDetails } from "@/types/question";
import type { Word } from "@/types/word";
import type { ReviewStatus, Suggestion } from "@/types/suggestion";
import { backendApi } from "./api";

const isNotFound = (error: unknown, message: string) =>
  axios.isAxiosError(error) &&
  error.response?.status === 404 &&
  error.response.data?.message === message;

const getAdminHeaders = () => ({ "x-admin-key": process.env.ADMIN_KEY });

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

export const getQuestion = cache(
  async (id: string): Promise<QuestionDetails | null> => {
    try {
      const { data } = await backendApi.get<QuestionDetails>(
        `/questions/${id}`,
      );
      return data;
    } catch (error) {
      if (isNotFound(error, "Question not found")) return null;
      throw error;
    }
  },
);

export const getAnswer = async (questionId: string): Promise<Answer | null> => {
  try {
    const { data } = await backendApi.get<Answer>(
      `/questions/${questionId}/answer`,
    );
    return data;
  } catch (error) {
    if (isNotFound(error, "Answer not found")) return null;
    throw error;
  }
};

export const saveAnswer = async (
  questionId: string,
  content: string,
): Promise<Answer> => {
  const { data } = await backendApi.put<Answer>(
    `/questions/${questionId}/answer`,
    { content },
    { headers: getAdminHeaders() },
  );
  return data;
};

export const getSuggestions = async (): Promise<Suggestion[]> => {
  const { data } = await backendApi.get<Suggestion[]>("/suggestions", {
    headers: getAdminHeaders(),
  });
  return data;
};

export const reviewSuggestion = async (
  id: string,
  status: ReviewStatus,
): Promise<void> => {
  await backendApi.patch(
    `/suggestions/${id}`,
    { status },
    { headers: getAdminHeaders() },
  );
};
