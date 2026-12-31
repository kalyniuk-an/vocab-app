"use client";

import { useRouter } from "next/navigation";
import MdUpload from "@/components/MdUpload/MdUpload";
import { uploadAnswer } from "@/lib/api/actions";

interface UploadAnswerProps {
  questionId: string;
  hasAnswer: boolean;
}

export default function UploadAnswer({
  questionId,
  hasAnswer,
}: UploadAnswerProps) {
  const router = useRouter();

  const handleUpload = async (content: string) => {
    if (hasAnswer && !window.confirm("Замінити поточну відповідь?")) return "";

    const isSaved = await uploadAnswer(questionId, content).catch(() => false);
    if (!isSaved) return "Не вдалося зберегти";

    router.refresh();
    return "Збережено";
  };

  return (
    <MdUpload
      label={hasAnswer ? "Замінити відповідь" : "Завантажити .md"}
      onUpload={handleUpload}
    />
  );
}
