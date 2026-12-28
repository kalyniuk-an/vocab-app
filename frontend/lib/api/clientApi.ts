import type { NewWord, Word } from "@/types/word";
import { api } from "./api";

export const createWord = async (values: NewWord): Promise<Word[]> => {
  const { data } = await api.post<Word[]>("/words", values);
  return data;
};
