"use client";

import * as React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { CalendarCheck, PhoneCall } from "lucide-react";
import { cta, hero } from "@/lib/content";
import { cn } from "@/lib/utils";
import { ButtonLink } from "@/components/ui/Button";
import { Em } from "@/components/ui/RichTitle";

export function Hero() {
  return (
    <section id="top" aria-labelledby="hero-title" className="relative overflow-hidden bg-paper pb-28 pt-[calc(var(--header-h)+3rem)] md:pb-32 md:pt-[calc(var(--header-h)+5rem)]">
      {/* soft accent glow */}
      <div aria-hidden="true" className="pointer-events-none absolute -right-32 -top-32 h-[520px] w-[520px] rounded-full bg-primary/15 blur-3xl" />
      <div aria-hidden="true" className="pointer-events-none absolute -bottom-40 -left-24 h-[420px] w-[420px] rounded-full bg-primary/10 blur-3xl" />

      <div className="relative mx-auto grid w-full max-w-wide items-center gap-14 px-5 sm:px-8 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <motion.h1
            id="hero-title"
            className="text-balance text-h1"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          >
            {hero.headline.before}
            <Em>{hero.headline.emphasis}</Em>
            {hero.headline.after}
          </motion.h1>

          <motion.p
            className="mt-7 max-w-xl text-[1.1875rem] leading-relaxed text-muted"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: "easeOut", delay: 0.1 }}
          >
            {hero.sub}
          </motion.p>

          <motion.div
            className="mt-9 flex flex-wrap gap-3"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: "easeOut", delay: 0.2 }}
          >
            <ButtonLink href="#contact" size="lg" arrow>
              {cta.primary}
            </ButtonLink>
            <ButtonLink href="#how-it-works" size="lg" variant="outline">
              {cta.sample}
            </ButtonLink>
          </motion.div>

          <motion.ul
            className="mt-7 flex flex-wrap gap-x-5 gap-y-2 text-small text-muted"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.35 }}
            aria-label="Highlights"
          >
            {hero.trust.map((t, i) => (
              <li key={t} className="flex items-center gap-5">
                {t}
                {i < hero.trust.length - 1 && <span aria-hidden="true">·</span>}
              </li>
            ))}
          </motion.ul>
        </div>

        <div className="lg:col-span-5">
          <TranscriptMock />
        </div>
      </div>

      <a
        href="#results"
        className="absolute bottom-8 left-5 hidden items-center gap-3 text-[0.7rem] font-semibold uppercase tracking-[0.3em] text-muted transition hover:text-ink sm:left-8 sm:flex"
      >
        <span className="relative block h-12 w-px overflow-hidden bg-ink/15" aria-hidden="true">
          <span className="absolute inset-0 block origin-top animate-scrollcue bg-primary" />
        </span>
        Scroll
      </a>
    </section>
  );
}

/** Animated call-transcript mock: messages appear one by one, then loop. */
function TranscriptMock() {
  const reduce = useReducedMotion();
  const lines = hero.transcript;
  const [shown, setShown] = React.useState(reduce ? lines.length : 0);

  React.useEffect(() => {
    if (reduce) {
      setShown(lines.length);
      return;
    }
    const id = setInterval(() => {
      setShown((s) => (s >= lines.length + 2 ? 0 : s + 1));
    }, 1900);
    return () => clearInterval(id);
  }, [reduce, lines.length]);

  const typing = !reduce && shown < lines.length && lines[shown]?.who === "pearly";
  const booked = shown >= lines.length;

  return (
    <motion.div
      initial={{ opacity: 0, y: 30, rotate: 1 }}
      animate={{ opacity: 1, y: 0, rotate: 0 }}
      transition={{ duration: 0.7, ease: "easeOut", delay: 0.2 }}
      className="relative"
    >
      <div className="rounded-media border border-border bg-surface p-5 shadow-lift sm:p-6" role="img" aria-label="Example call: Pearly books a braces consult for a caller in under two minutes.">
        <div className="flex items-center justify-between border-b border-border pb-4">
          <div className="flex items-center gap-3">
            <span className="grid h-10 w-10 place-items-center rounded-full bg-primary/15 text-accent">
              <PhoneCall aria-hidden="true" className="h-5 w-5" />
            </span>
            <div>
              <p className="font-display font-bold leading-tight">Incoming call</p>
              <p className="text-small text-muted">+1 (555) 014-2290</p>
            </div>
          </div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-success/15 px-3 py-1 text-[0.8rem] font-semibold text-success">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-success" aria-hidden="true" />
            {hero.chips.answered}
          </span>
        </div>

        <div className="min-h-[19rem] space-y-3 py-5" aria-hidden="true">
          {lines.slice(0, shown).map((l, i) => (
            <motion.div
              key={`${l.who}-${i}`}
              initial={reduce ? false : { opacity: 0, y: 10, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.35, ease: "easeOut" }}
              className={cn("flex", l.who === "pearly" ? "justify-end" : "justify-start")}
            >
              <p
                className={cn(
                  "max-w-[85%] rounded-2xl px-4 py-2.5 text-[0.95rem] leading-snug",
                  l.who === "pearly" ? "rounded-br-md bg-primary text-primary-foreground" : "rounded-bl-md bg-ink/[0.06]",
                )}
              >
                {l.text}
              </p>
            </motion.div>
          ))}
          {typing && (
            <div className="flex justify-end">
              <span className="flex gap-1 rounded-2xl rounded-br-md bg-primary/20 px-4 py-3">
                {[0, 1, 2].map((d) => (
                  <span key={d} className="h-1.5 w-1.5 animate-bounce rounded-full bg-accent" style={{ animationDelay: `${d * 120}ms` }} />
                ))}
              </span>
            </div>
          )}
        </div>

        <div
          className={cn(
            "flex items-center gap-3 rounded-2xl border border-dashed px-4 py-3 transition-all duration-500",
            booked ? "border-success/50 bg-success/10" : "border-border opacity-50",
          )}
        >
          <CalendarCheck aria-hidden="true" className={cn("h-5 w-5", booked ? "text-success" : "text-muted")} />
          <p className="text-[0.95rem] font-semibold">{booked ? hero.chips.booked : "Waiting for a slot…"}</p>
        </div>
      </div>
    </motion.div>
  );
}
