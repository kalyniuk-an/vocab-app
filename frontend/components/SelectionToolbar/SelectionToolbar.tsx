"use client";

import { useEffect, useState } from "react";
import { translateText } from "@/lib/api/clientApi";
import { speak } from "@/lib/speak";
import type { Translation } from "@/types/translation";
import css from "./SelectionToolbar.module.css";

interface SelectedText {
  text: string;
  top: number;
  left: number;
}

interface TranslationState {
  text: string;
  status: "loading" | "success" | "error";
  data?: Translation | null;
}

const GAP = 8;
const BUTTON_WIDTH = 150;
const BUTTON_HEIGHT = 40;
const MAX_LENGTH = 50;

const getSelectedText = (): SelectedText | null => {
  const selection = document.getSelection();
  const text = selection?.toString().trim();
  if (!selection || !text) return null;

  const rect = selection.getRangeAt(0).getBoundingClientRect();
  const maxTop = window.innerHeight - BUTTON_HEIGHT - GAP;
  const maxLeft = window.innerWidth - BUTTON_WIDTH - GAP;

  return {
    text,
    top: Math.min(rect.bottom + GAP, maxTop),
    left: Math.max(GAP, Math.min(rect.left, maxLeft)),
  };
};

const canTranslate = (text: string) =>
  text.length <= MAX_LENGTH && /[a-z]/i.test(text) && !/[а-яіїєґ]/i.test(text);

export default function SpeakSelection() {
  const [selected, setSelected] = useState<SelectedText | null>(null);
  const [result, setResult] = useState<TranslationState | null>(null);

  useEffect(() => {
    const update = () => setSelected(getSelectedText());

    document.addEventListener("selectionchange", update);
    window.addEventListener("scroll", update, true);
    window.addEventListener("resize", update);

    return () => {
      document.removeEventListener("selectionchange", update);
      window.removeEventListener("scroll", update, true);
      window.removeEventListener("resize", update);
      speechSynthesis.cancel();
    };
  }, []);

  if (!selected) return null;

  const { text, top, left } = selected;
  const current = result?.text === text ? result : null;

  const handleTranslate = async () => {
    setResult({ text, status: "loading" });

    let next: TranslationState;
    try {
      next = { text, status: "success", data: await translateText(text) };
    } catch {
      next = { text, status: "error" };
    }
    setResult((prev) => (prev?.text === text ? next : prev));
  };

  return (
    <div
      className={css.toolbar}
      style={{ top, left }}
      onMouseDown={(event) => event.preventDefault()}
    >
      <div className={css.buttons}>
        <button
          type="button"
          className={css.button}
          onClick={() => speak(text)}
        >
          🔊 Озвучити
        </button>
        {canTranslate(text) && (
          <button
            type="button"
            className={css.button}
            onClick={handleTranslate}
            disabled={current?.status === "loading"}
          >
            🌐 Перекласти
          </button>
        )}
      </div>

      {current && (
        <p className={css.result} aria-live="polite">
          {current.status === "loading" && "Перекладаю..."}
          {current.status === "error" && "Не вдалося перекласти"}
          {current.data?.transcription} {current.data?.translation}
          {current.status === "success" && !current.data && "Немає у словнику"}
        </p>
      )}
    </div>
  );
}
