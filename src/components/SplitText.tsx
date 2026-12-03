import type { CSSProperties } from "react";

type SplitTextProps = {
  text: string;
  delay?: number;
  className?: string;
};

/** A lightweight, accessible split-character reveal for display headlines. */
export default function SplitText({ text, delay = 0, className = "" }: SplitTextProps) {
  return (
    <span className={"split-text " + className} aria-hidden="true">
      {Array.from(text).map((character, index) => (
        <span
          className="split-char"
          key={character + "-" + index}
          style={{
            "--char-index": index,
            "--split-delay": delay + "ms",
          } as CSSProperties}
        >
          {character === " " ? " " : character}
        </span>
      ))}
    </span>
  );
}