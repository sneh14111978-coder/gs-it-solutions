"use client";

import * as React from "react";
import { shopData } from "@/lib/shopData";
import { Container } from "@/components/ui/Container";
import { ChevronDown, HelpCircle, MessageCircle, Phone, Sparkles } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

function FaqItem({
  q,
  a,
  index,
  isOpen,
  onToggle,
}: {
  q: string;
  a: string;
  index: number;
  isOpen: boolean;
  onToggle: () => void;
}) {
  return (
    <div className="border-b border-border/80 last:border-none transition-colors">
      <button
        type="button"
        aria-expanded={isOpen}
        onClick={onToggle}
        className="flex w-full items-start justify-between gap-4 py-5 text-left transition-colors group"
      >
        <div className="flex items-start gap-3.5">
          <span className="font-mono text-xs font-bold text-primary mt-1 shrink-0">
            0{index + 1}
          </span>
          <span className="font-display text-base sm:text-lg font-bold text-ink group-hover:text-primary transition-colors">
            {q}
          </span>
        </div>
        <div
          className={`grid h-8 w-8 shrink-0 place-items-center rounded-full border border-border bg-surface transition-all duration-300 ${
            isOpen ? "rotate-180 border-primary bg-primary/10 text-primary" : "text-muted group-hover:border-primary/40"
          }`}
        >
          <ChevronDown className="h-4 w-4" />
        </div>
      </button>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="overflow-hidden"
          >
            <p className="pb-6 pl-8 sm:pl-9 text-sm sm:text-base text-muted leading-relaxed">
              {a}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export function FaqSection() {
  const { faq, shop } = shopData;
  const [openIdx, setOpenIdx] = React.useState<number | null>(0);

  return (
    <section id="faq" className="py-20 lg:py-28 bg-surface border-b border-border/80">
      <Container className="max-w-4xl">
        {/* Section Heading */}
        <div className="text-center mb-12">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-primary/30 bg-primary/10 px-4 py-1 text-xs font-bold uppercase tracking-widest text-primary">
            <Sparkles className="h-3.5 w-3.5" />
            Frequently Asked Questions
          </span>
          <h2 className="mt-3 font-display text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-ink">
            Got Questions? <span className="text-primary">We Have Answers</span>
          </h2>
          <p className="mt-3 text-sm sm:text-base text-muted max-w-xl mx-auto">
            Everything you need to know about our repair timelines, warranties, genuine parts, and shop procedures.
          </p>
        </div>

        {/* Accordion Container */}
        <div className="rounded-3xl border border-border bg-paper p-5 sm:p-8 shadow-soft">
          {faq.map((item, i) => (
            <FaqItem
              key={item.q}
              q={item.q}
              a={item.a}
              index={i}
              isOpen={openIdx === i}
              onToggle={() => setOpenIdx(openIdx === i ? null : i)}
            />
          ))}
        </div>

        {/* Still have questions banner */}
        <div className="mt-10 flex flex-col sm:flex-row items-center justify-between gap-4 rounded-2xl border border-border bg-paper p-6 shadow-soft">
          <div className="flex items-center gap-3.5">
            <div className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-primary/10 text-primary">
              <HelpCircle className="h-6 w-6" />
            </div>
            <div>
              <p className="font-bold text-ink text-sm sm:text-base">Have a question not listed here?</p>
              <p className="text-xs text-muted">Speak directly with our technicians right now.</p>
            </div>
          </div>

          <div className="flex items-center gap-2.5 w-full sm:w-auto">
            <a
              href={shop.social.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="flex flex-1 sm:flex-initial items-center justify-center gap-2 rounded-xl bg-[#25D366] px-4 py-2.5 text-xs font-bold text-white shadow-sm transition hover:bg-[#22c55e]"
            >
              <MessageCircle className="h-4 w-4" />
              <span>WhatsApp Us</span>
            </a>
            <a
              href={`tel:${shop.phoneRaw}`}
              className="flex flex-1 sm:flex-initial items-center justify-center gap-2 rounded-xl border border-border bg-surface px-4 py-2.5 text-xs font-bold text-ink transition hover:border-primary hover:text-primary"
            >
              <Phone className="h-4 w-4 text-primary" />
              <span>Call Shop</span>
            </a>
          </div>
        </div>
      </Container>
    </section>
  );
}
