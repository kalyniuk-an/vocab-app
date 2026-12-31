import Markdown from "react-markdown";
import remarkGfm from "remark-gfm";
import UploadAnswer from "@/components/UploadAnswer/UploadAnswer";
import { getAnswer } from "@/lib/api/serverApi";
import SuggestAnswer from "../SuggestAnswer/SuggestAnswer";
import css from "./Answer.module.css";

interface AnswerProps {
  questionId: string;
}

export default async function Answer({ questionId }: AnswerProps) {
  const answer = await getAnswer(questionId);
  const isAdmin = Boolean(process.env.ADMIN_KEY);

  return (
    <>
      {isAdmin && (
        <UploadAnswer questionId={questionId} hasAnswer={Boolean(answer)} />
      )}

      {answer ? (
        <article className={css.answer}>
          <Markdown remarkPlugins={[remarkGfm]}>{answer.content}</Markdown>
        </article>
      ) : (
        <p>Відповіді поки немає</p>
      )}
      <SuggestAnswer questionId={questionId} hasAnswer={Boolean(answer)} />
    </>
  );
}
