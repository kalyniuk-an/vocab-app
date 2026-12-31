"use client";

import axios from "axios";
import MdUpload from "@/components/MdUpload/MdUpload";
import { suggestAnswer } from "@/lib/api/clientApi";

const MAX_LENGTH = 20000;

interface SuggestAnswerProps {
  questionId: string;
  hasAnswer: boolean;
}

export default function SuggestAnswer({
  questionId,
  hasAnswer,
}: SuggestAnswerProps) {
  const handleUpload = async (content: string) => {
    if (content.length > MAX_LENGTH) {
      return `Файл завеликий: максимум ${MAX_LENGTH} символів`;
    }

    try {
      await suggestAnswer(questionId, content);
      return "Дякую! Відповідь на перевірці";
    } catch (error) {
      if (axios.isAxiosError(error) && error.response?.status === 429) {
        return "Забагато спроб, спробуй за годину";
      }
      return "Не вдалося надіслати";
    }
  };

  return (
    <MdUpload
      label={
        hasAnswer
          ? "Запропонувати зміни (.md)"
          : "Запропонувати відповідь (.md)"
      }
      onUpload={handleUpload}
    />
  );
}
