import { notFound } from "next/navigation";
import { connection } from "next/server";
import ReviewButtons from "@/components/ReviewButtons/ReviewButtons";
import { getAnswer, getSuggestions } from "@/lib/api/serverApi";
import css from "./page.module.css";

export default async function SuggestionsPage() {
  await connection();
  if (!process.env.ADMIN_KEY) notFound();

  const suggestions = await getSuggestions();
  const items = await Promise.all(
    suggestions.map(async (suggestion) => ({
      ...suggestion,
      currentAnswer: await getAnswer(suggestion.questionId._id),
    })),
  );

  return (
    <main>
      <h1>На перевірці: {items.length}</h1>

      {items.map(({ _id, questionId, content, currentAnswer }) => (
        <article key={_id} className={css.item}>
          <h2>{questionId.text}</h2>
          <div className={css.columns}>
            {currentAnswer && (
              <details>
                <summary className={css.summary}>Поточна відповідь</summary>
                <pre className={css.text}>{currentAnswer.content}</pre>
              </details>
            )}

            <section>
              <h3>{currentAnswer ? "Пропозиція" : "Нова відповідь"}</h3>
              <pre className={css.text}>{content}</pre>
            </section>
          </div>
          <ReviewButtons id={_id} />
        </article>
      ))}
    </main>
  );
}
