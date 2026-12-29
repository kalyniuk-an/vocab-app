"use client";

import { useEffect, useState } from "react";
import { speak } from "@/lib/speak";
import css from "./SpeakSelection.module.css";

export default function SpeakSelection() {
  const [text, setText] = useState("");

  useEffect(() => {
    const handleSelection = () => {
      setText(document.getSelection()?.toString().trim() ?? "");
    };

    document.addEventListener("selectionchange", handleSelection);
    return () => {
      document.removeEventListener("selectionchange", handleSelection);
      speechSynthesis.cancel();
    };
  }, []);

  if (!text) return null;

  return (
    <button
      type="button"
      className={css.button}
      onPointerDown={(event) => event.preventDefault()}
      onClick={() => speak(text)}
    >
      🔊 Озвучити
    </button>
  );
}
