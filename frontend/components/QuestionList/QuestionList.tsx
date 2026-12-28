import Link from "next/link";
import type { Question } from "@/types/question";
import css from "./QuestionList.module.css";

interface QuestionListProps {
  questions: Question[];
}

export default function QuestionList({ questions }: QuestionListProps) {
  if (questions.length === 0) return <p>Питань поки немає</p>;

  const answeredCount = questions.filter(({ hasAnswer }) => hasAnswer).length;

  return (
    <section>
      <p>
        З відповіддю: {answeredCount} з {questions.length}
      </p>

      <ol className={css.list}>
        {questions.map(({ _id, text, hasAnswer }) => (
          <li key={_id}>
            <Link href={`/questions/${_id}`}>{text}</Link>
            {hasAnswer && <span className={css.badge}>✓ є відповідь</span>}
          </li>
        ))}
      </ol>
    </section>
  );
}
