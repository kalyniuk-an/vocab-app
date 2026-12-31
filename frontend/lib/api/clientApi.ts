import axios from "axios";
import type { NewWord, Word } from "@/types/word";
import type { Translation } from "@/types/translation";
import { api } from "./api";

export const createWord = async (values: NewWord): Promise<Word[]> => {
  const { data } = await api.post<Word[]>("/words", values);
  return data;
};

export const translateText = async (
  text: string,
): Promise<Translation | null> => {
  try {
    const { data } = await api.get<Translation>("/translate", {
      params: { text },
    });
    return data;
  } catch (error) {
    if (
      axios.isAxiosError(error) &&
      error.response?.status === 404 &&
      error.response.data?.message === "Translation not found"
    ) {
      return null;
    }
    throw error;
  }
};

export const suggestAnswer = async (
  questionId: string,
  content: string,
): Promise<void> => {
  await api.post(`/questions/${questionId}/suggestions`, { content });
};
