import Link from "next/link";
import css from "./page.module.css";

const LINKS = [
  { href: "/words", label: "Слова" },
  { href: "/questions", label: "Питання" },
];

export default function Home() {
  return (
    <main>
      <nav className={css.nav}>
        {LINKS.map(({ href, label }) => (
          <Link key={href} href={href} className={css.link}>
            {label}
          </Link>
        ))}
      </nav>
    </main>
  );
}
