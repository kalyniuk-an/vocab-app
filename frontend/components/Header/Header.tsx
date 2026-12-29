import Link from "next/link";
import css from "./Header.module.css";

export default function Header() {
  return (
    <header className={css.header}>
      <nav>
        <ul className={css.list}>
          <li>
            <Link href="/words" className={css.link}>
              word
            </Link>
          </li>
          <li>
            <Link href="/questions" className={css.link}>
              question
            </Link>
          </li>
        </ul>
      </nav>
    </header>
  );
}
