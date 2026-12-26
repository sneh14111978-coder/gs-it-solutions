"use client";

import * as React from "react";
import { shopData, getOfferWhatsAppUrl, type Offer } from "@/lib/shopData";
import { Container } from "@/components/ui/Container";
import { MessageCircle, Tag, Sparkles, Copy, Check, Gift, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

function OfferCard({ offer, index }: { offer: Offer; index: number }) {
  const [copied, setCopied] = React.useState(false);

  const handleCopy = () => {
    navigator.clipboard?.writeText(offer.couponCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2200);
  };

  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1, duration: 0.4 }}
      className="group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-white/15 bg-gradient-to-b from-white/10 to-white/[0.03] p-6 sm:p-7 backdrop-blur-xl shadow-2xl transition-all duration-300 hover:-translate-y-1 hover:border-sky-400/50 hover:shadow-sky-500/10"
    >
      {/* Top Banner Accent */}
      <div className="absolute -right-12 -top-12 h-36 w-36 rounded-full bg-sky-500/20 blur-2xl group-hover:bg-sky-400/30 transition-all pointer-events-none" />

      <div>
        {/* Header Badges */}
        <div className="flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-400/20 border border-amber-400/30 px-3 py-1 text-xs font-black text-amber-300">
            <Tag className="h-3.5 w-3.5" />
            {offer.discount}
          </span>
          <span className="rounded-full bg-white/10 px-2.5 py-0.5 text-[0.7rem] font-bold uppercase tracking-wider text-slate-300 border border-white/10">
            {offer.badge}
          </span>
        </div>

        {/* Offer Title & Subtitle */}
        <h3 className="mt-4 font-display text-xl sm:text-2xl font-extrabold text-white leading-snug">
          {offer.title}
        </h3>
        <p className="mt-1 text-xs sm:text-sm font-semibold text-sky-300">
          {offer.subtitle}
        </p>

        <p className="mt-3 text-xs sm:text-sm text-slate-300 leading-relaxed">
          {offer.description}
        </p>

        {/* Interactive Coupon Box */}
        <div className="mt-6 flex items-center justify-between rounded-xl border border-white/15 bg-black/40 p-3 backdrop-blur-md">
          <div>
            <span className="text-[0.68rem] uppercase tracking-wider text-slate-400 font-bold block">
              Coupon Code
            </span>
            <span className="font-mono text-base font-black tracking-wider text-amber-300">
              {offer.couponCode}
            </span>
          </div>

          <button
            type="button"
            onClick={handleCopy}
            className="flex items-center gap-1.5 rounded-lg border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-white/20 active:scale-95"
            aria-label={`Copy coupon code ${offer.couponCode}`}
          >
            {copied ? (
              <>
                <Check className="h-3.5 w-3.5 text-emerald-400" />
                <span className="text-emerald-300 font-bold">Copied!</span>
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5 text-slate-300" />
                <span>Copy</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Claim Button */}
      <div className="mt-6 pt-4 border-t border-white/10">
        <a
          href={getOfferWhatsAppUrl(offer)}
          target="_blank"
          rel="noopener noreferrer"
          className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#25D366] py-3 text-xs sm:text-sm font-bold text-white shadow-md shadow-emerald-500/20 transition hover:bg-[#22c55e] hover:shadow-lg"
        >
          <MessageCircle className="h-4 w-4" />
          <span>{offer.whatsappCta}</span>
          <ArrowRight className="h-3.5 w-3.5" />
        </a>
      </div>
    </motion.article>
  );
}

export function OffersSection() {
  const { offers, shop } = shopData;

  return (
    <section id="offers" className="relative overflow-hidden py-20 lg:py-28 bg-gradient-to-br from-slate-950 via-blue-950 to-slate-950 text-white">
      {/* Ambient background particles/glow */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <motion.div
          animate={{ x: [0, 30, 0], y: [0, -25, 0], scale: [1, 1.15, 1], opacity: [0.15, 0.25, 0.15] }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -top-32 -left-32 h-[480px] w-[480px] rounded-full bg-sky-500/25 blur-[120px]"
        />
        <motion.div
          animate={{ x: [0, -30, 0], y: [0, 25, 0], scale: [1, 1.2, 1], opacity: [0.1, 0.2, 0.1] }}
          transition={{ duration: 14, repeat: Infinity, ease: "easeInOut", delay: 2 }}
          className="absolute -bottom-32 -right-32 h-[480px] w-[480px] rounded-full bg-amber-500/20 blur-[120px]"
        />
      </div>

      <Container className="relative z-10">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-400/30 bg-amber-400/10 px-4 py-1 text-xs font-bold uppercase tracking-widest text-amber-300">
            <Gift className="h-3.5 w-3.5" />
            Exclusive Shop Promotions
          </span>
          <h2 className="mt-3 font-display text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-white">
            Special Deals & <span className="bg-gradient-to-r from-amber-300 to-orange-400 bg-clip-text text-transparent">Discounts</span>
          </h2>
          <p className="mt-3 text-sm sm:text-base text-slate-300">
            Limited-time promotional pricing for students, creators, and businesses in Ahmedabad. Mention code during walk-in or claim via WhatsApp.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {offers.map((offer, i) => (
            <OfferCard key={offer.id} offer={offer} index={i} />
          ))}
        </div>
      </Container>
    </section>
  );
}
