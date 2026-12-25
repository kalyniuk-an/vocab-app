"use client";

import { speak } from "@/lib/speak";

interface SpeakButtonProps {
  text: string;
}

export default function SpeakButton({ text }: SpeakButtonProps) {
  const handleClick = () => {
    speak(text);
  };

  return (
    <button type="button" onClick={handleClick} aria-label={`Speak ${text}`}>
      🔊
    </button>
  );
}
