import type { CSSProperties } from "react";
import css from "./Snow.module.css";

const SNOWFLAKES = Array.from({ length: 30 }, (_, i) => ({
  left: (i * 37) % 100,
  size: 10 + ((i * 7) % 14),
  duration: 10 + ((i * 5) % 11),
  delay: -((i * 13) % 20),
  drift: ((i * 29) % 80) - 40,
}));

export default function Snow() {
  return (
    <div className={css.snow} aria-hidden="true">
      {SNOWFLAKES.map(({ left, size, duration, delay, drift }, i) => (
        <span
          key={i}
          className={css.flake}
          style={
            {
              left: `${left}%`,
              fontSize: size,
              animationDuration: `${duration}s`,
              animationDelay: `${delay}s`,
              "--drift": `${drift}px`,
            } as CSSProperties
          }
        >
          {"❄\uFE0E"}
        </span>
      ))}
    </div>
  );
}
