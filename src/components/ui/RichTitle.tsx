import { Fragment } from "react";

/** Italic accent used for the 1–2 emphasised words in headlines. */
export function Em({ children }: { children: React.ReactNode }) {
  return <em className="font-serif font-medium italic text-accent">{children}</em>;
}

/** Turns "Every call is a *consult* lost" into text with an emphasised word. */
export function RichTitle({ text }: { text: string }) {
  const parts = text.split(/\*(.+?)\*/g);
  return (
    <>
      {parts.map((part, i) =>
        i % 2 === 1 ? <Em key={i}>{part}</Em> : <Fragment key={i}>{part}</Fragment>,
      )}
    </>
  );
}
