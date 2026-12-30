"use client";

import { useRef, useState, type ChangeEvent } from "react";
import { useRouter } from "next/navigation";
import { uploadAnswer } from "@/lib/api//actions";
import css from "./UploadAnswer.module.css";

interface UploadAnswerProps {
  questionId: string;
  hasAnswer: boolean;
}

export default function UploadAnswer({
  questionId,
  hasAnswer,
}: UploadAnswerProps) {
  const router = useRouter();
  const inputRef = useRef<HTMLInputElement>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [message, setMessage] = useState("");

  const handleChange = async (event: ChangeEvent<HTMLInputElement>) => {
    const input = event.target;
    const file = input.files?.[0];
    if (!file) return;

    const content = await file.text();
    input.value = "";

    if (!content.trim()) {
      setMessage("Файл порожній");
      return;
    }
    if (hasAnswer && !window.confirm("Замінити поточну відповідь?")) return;

    setIsLoading(true);
    setMessage("");

    const isSaved = await uploadAnswer(questionId, content).catch(() => false);

    setIsLoading(false);
    setMessage(isSaved ? "Збережено" : "Не вдалося зберегти");
    if (isSaved) router.refresh();
  };

  return (
    <div className={css.upload}>
      <input
        ref={inputRef}
        type="file"
        accept=".md,text/markdown"
        onChange={handleChange}
        hidden
      />
      <button
        type="button"
        className={css.button}
        onClick={() => inputRef.current?.click()}
        disabled={isLoading}
      >
        {isLoading && "Зберігаю..."}
        {!isLoading && (hasAnswer ? "Замінити відповідь" : "Завантажити .md")}
      </button>
      {message && <span role="status">{message}</span>}
    </div>
  );
}
