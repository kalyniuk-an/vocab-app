"use client";

import { useRef, useState, type ChangeEvent } from "react";
import css from "./MdUpload.module.css";

interface MdUploadProps {
  label: string;
  onUpload: (content: string) => Promise<string>;
}

export default function MdUpload({ label, onUpload }: MdUploadProps) {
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

    setIsLoading(true);
    setMessage("");
    setMessage(await onUpload(content));
    setIsLoading(false);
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
        {isLoading ? "Надсилаю..." : label}
      </button>
      {message && <span role="status">{message}</span>}
    </div>
  );
}
