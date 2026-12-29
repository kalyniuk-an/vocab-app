"use client";

import { useEffect, useState } from "react";
import { speak } from "@/lib/speak";
import css from "./SpeakSelection.module.css";

interface SelectedText {
  text: string;
  top: number;
  left: number;
}

const GAP = 8;
const BUTTON_WIDTH = 150;
const BUTTON_HEIGHT = 40;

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

export default function SpeakSelection() {
  const [selected, setSelected] = useState<SelectedText | null>(null);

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

  return (
    <button
      type="button"
      className={css.button}
      style={{ top: selected.top, left: selected.left }}
      onPointerDown={(event) => event.preventDefault()}
      onClick={() => speak(selected.text)}
    >
      🔊 Озвучити
    </button>
  );
}
