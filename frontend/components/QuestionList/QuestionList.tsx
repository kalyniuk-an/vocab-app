import Link from "next/link";
import type { Question, Topic } from "@/types/question";
import css from "./QuestionList.module.css";

const TOPICS: { value: Topic; label: string }[] = [
  { value: "html-css", label: "HTML/CSS" },
  { value: "javascript", label: "JavaScript" },
  { value: "react", label: "React" },
  { value: "nodejs", label: "Node.js" },
];

const getQuestions = async (topic?: Topic): Promise<Question[]> => {
  const query = topic ? `?topic=${topic}` : "";
  const res = await fetch(`${process.env.API_URL}/questions${query}`, {
    cache: "no-store",
  });
  if (!res.ok) throw new Error("Failed to load questions");
  return res.json();
};

interface QuestionListProps {
  topic?: string | string[];
}

export default async function QuestionList({ topic }: QuestionListProps) {
  const activeTopic = TOPICS.find(({ value }) => value === topic)?.value;
  const questions = await getQuestions(activeTopic);

  return (
    <section>
      <nav className={css.filters}>
        <Link
          href="/questions"
          className={activeTopic ? css.filter : css.active}
        >
          Усі
        </Link>
        {TOPICS.map(({ value, label }) => (
          <Link
            key={value}
            href={`/questions?topic=${value}`}
            className={activeTopic === value ? css.active : css.filter}
          >
            {label}
          </Link>
        ))}
      </nav>

      {questions.length === 0 ? (
        <p>Питань поки немає</p>
      ) : (
        <ol className={css.list}>
          {questions.map((question) => (
            <li key={question._id}>
              <Link href={`/questions/${question._id}`}>{question.text}</Link>
            </li>
          ))}
        </ol>
      )}
    </section>
  );
}
