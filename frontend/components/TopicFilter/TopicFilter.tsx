import Link from "next/link";
import { TOPICS, type Topic } from "@/lib/topics";
import css from "./TopicFilter.module.css";

interface TopicFilterProps {
  activeTopic?: Topic;
}

export default function TopicFilter({ activeTopic }: TopicFilterProps) {
  const items = [
    { value: undefined, label: "Усі", href: "/questions" },
    ...TOPICS.map(({ value, label }) => ({
      value,
      label,
      href: `/questions?topic=${value}`,
    })),
  ];

  return (
    <nav className={css.filters} aria-label="Теми">
      {items.map(({ value, label, href }) => (
        <Link
          key={href}
          href={href}
          className={css.link}
          aria-current={value === activeTopic ? "page" : undefined}
        >
          {label}
        </Link>
      ))}
    </nav>
  );
}
