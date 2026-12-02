type GrowLettersProps = {
  text: string;
  className?: string;
  /** Delay between letters, in ms. */
  stagger?: number;
  /** Full cycle length (pop plus pause), in ms. */
  cycle?: number;
};

/**
 * Each letter swells and settles in turn, right to left, then pauses and repeats.
 * Pure CSS (see `letter-pop` in globals.css); disabled under reduced motion.
 */
export default function GrowLetters({
  text,
  className,
  stagger = 130,
  cycle = 3200,
}: GrowLettersProps) {
  const letters = Array.from(text);
  const last = letters.length - 1;

  return (
    // inline-block + nowrap: inline-block letters are line-break points otherwise
    <span
      className={`inline-block whitespace-nowrap ${className ?? ""}`}
      aria-label={text}
    >
      {letters.map((ch, i) => (
        <span
          key={i}
          aria-hidden="true"
          className="inline-block origin-bottom motion-safe:animate-[letter-pop_var(--cycle)_ease-in-out_infinite]"
          style={
            {
              "--cycle": `${cycle}ms`,
              animationDelay: `${(last - i) * stagger}ms`,
            } as React.CSSProperties
          }
        >
          {ch}
        </span>
      ))}
    </span>
  );
}
