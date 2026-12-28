import Markdown from "react-markdown";
import remarkGfm from "remark-gfm";
import type { Answer as AnswerData } from "@/types/answer";
import css from "./Answer.module.css";

const getAnswer = async (questionId: string): Promise<AnswerData | null> => {
  const res = await fetch(
    `${process.env.API_URL}/questions/${questionId}/answer`,
    { cache: "no-store" },
  );

  if (res.status === 404) return null;
  if (!res.ok) throw new Error("Failed to load answer");
  return res.json();
};

interface AnswerProps {
  questionId: string;
}

export default async function Answer({ questionId }: AnswerProps) {
  const answer = await getAnswer(questionId);

  if (!answer) return <p>Відповіді поки немає</p>;

  return (
    <article className={css.answer}>
      <Markdown remarkPlugins={[remarkGfm]}>{answer.content}</Markdown>
    </article>
  );
}
