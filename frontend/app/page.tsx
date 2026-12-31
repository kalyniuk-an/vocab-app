import Link from "next/link";
import css from "./page.module.css";

const SECTIONS = [
  {
    href: "/words",
    title: "Слова",
    text: "Власний словник: слово, транскрипція, переклад і вимова.",
  },
  {
    href: "/questions",
    title: "Питання",
    text: "Питання зі співбесід за темами: HTML/CSS, JavaScript, React, Node.js.",
  },
];

const STEPS = [
  "Вибери тему і відкрий питання з позначкою «✓ є відповідь».",
  "Прочитай відповідь українською та англійською.",
  "Виділи незнайоме слово, щоб почути вимову або побачити переклад зі словника.",
  "Якщо слова у словнику немає, додай його в розділі «Слова».",
];

export default function Home() {
  return (
    <main className={css.main}>
      <h1>Підготовка до співбесіди англійською</h1>
      <p>
        Тут можна повторювати технічні питання і водночас вчити англійські слова
        з відповідей.
      </p>

      <nav aria-label="Розділи">
        <ul className={css.sections}>
          {SECTIONS.map(({ href, title, text }) => (
            <li key={href}>
              <Link href={href} className={css.card}>
                <h2>{title}</h2>
                <p>{text}</p>
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      <section>
        <h2>Як це працює</h2>
        <ol className={css.steps}>
          {STEPS.map((step) => (
            <li key={step}>{step}</li>
          ))}
        </ol>
      </section>
      <section>
        <h2>Запропонуй свою відповідь</h2>
        <p>
          Знаєш відповідь на питання або хочеш покращити наявну? Відкрий питання
          і завантаж файл у форматі .md. Після перевірки відповідь з’явиться на
          сайті.
        </p>
        <Link href="/questions" className={css.more}>
          Вибрати питання →
        </Link>
      </section>
    </main>
  );
}
