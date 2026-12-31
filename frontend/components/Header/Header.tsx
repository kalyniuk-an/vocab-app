"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import css from "./Header.module.css";

const LINKS = [
  { href: "/", label: "Головна" },
  { href: "/words", label: "Слова" },
  { href: "/questions", label: "Питання" },
];

const ADMIN_LINK = { href: "/admin/suggestions", label: "Перевірка" };

export default function Header({ isAdmin }: { isAdmin: boolean }) {
  const pathname = usePathname();
  const links = isAdmin ? [...LINKS, ADMIN_LINK] : LINKS;

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <header className={css.header}>
      <nav className={css.nav} aria-label="Головне меню">
        <ul className={css.list}>
          {links.map(({ href, label }) => (
            <li key={href}>
              <Link
                href={href}
                className={css.link}
                aria-current={isActive(href) ? "page" : undefined}
              >
                {label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
