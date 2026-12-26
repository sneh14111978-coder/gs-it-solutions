import { marquee } from "@/lib/content";

/** Large outlined ticker. Pauses on hover/focus; static under prefers-reduced-motion (see globals.css). */
export function Marquee() {
  const row = (hidden: boolean) => (
    <ul className="flex shrink-0 items-center" aria-hidden={hidden || undefined}>
      {marquee.map((t) => (
        <li key={t} className="flex items-center">
          <span className="outline-text whitespace-nowrap px-8 font-display text-[clamp(3rem,9vw,7rem)] font-extrabold uppercase leading-none tracking-tight">{t}</span>
          <span className="text-[clamp(2rem,5vw,4rem)] text-primary" aria-hidden="true">✺</span>
        </li>
      ))}
    </ul>
  );
  return (
    <div className="group overflow-hidden border-y border-border bg-paper py-8 md:py-10" role="region" aria-label="Tagline">
      <div className="flex w-max animate-marquee group-hover:[animation-play-state:paused] motion-reduce:animate-none">
        {row(false)}
        {row(true)}
      </div>
    </div>
  );
}
