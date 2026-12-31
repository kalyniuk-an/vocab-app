"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { review } from "@/lib/api/actions";
import type { ReviewStatus } from "@/types/suggestion";
import css from "./ReviewButtons.module.css";

export default function ReviewButtons({ id }: { id: string }) {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const [hasError, setHasError] = useState(false);

  const handleReview = async (status: ReviewStatus) => {
    setIsLoading(true);
    const isSaved = await review(id, status).catch(() => false);
    setHasError(!isSaved);
    setIsLoading(false);
    router.refresh();
  };

  return (
    <div className={css.buttons}>
      <button
        type="button"
        disabled={isLoading}
        onClick={() => handleReview("approved")}
      >
        Схвалити
      </button>
      <button
        type="button"
        disabled={isLoading}
        onClick={() => handleReview("rejected")}
      >
        Відхилити
      </button>
      {hasError && <span role="alert">Не вдалося зберегти рішення</span>}
    </div>
  );
}
