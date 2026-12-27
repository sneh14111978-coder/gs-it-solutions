"use client";

import * as React from "react";
import { shopData } from "@/lib/shopData";
import { Container } from "@/components/ui/Container";
import { motion } from "framer-motion";
import {
  CheckCircle2,
  MapPin,
  Phone,
  MessageCircle,
  Star,
  ShieldCheck,
  Wrench,
  Award,
  Sparkles,
  ExternalLink,
} from "lucide-react";

export function AboutSection() {
  const { about, shop } = shopData;

  return (
    <section id="about" className="py-20 lg:py-28 bg-surface border-b border-border/80">
      <Container>
        <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
          {/* Left Column: Visual Story Stage */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-6 relative"
          >
            <div className="relative overflow-hidden rounded-3xl bg-slate-950 aspect-[4/3] border border-border shadow-lift group">
              <img
                src="/logo.png"
                alt="GS IT SOLUTIONS, Science City, Ahmedabad"
                className="h-full w-full object-contain p-10 transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent pointer-events-none" />

              {/* In-photo Badge */}
              <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-white text-xs">
                <span className="flex items-center gap-1.5 rounded-full bg-black/60 backdrop-blur-md px-3 py-1 font-semibold border border-white/10">
                  <MapPin className="h-3.5 w-3.5 text-red-400" />
                  Science City, Ahmedabad
                </span>
                <span className="rounded-full bg-primary px-3 py-1 font-black text-primary-foreground shadow-md">
                  Est. {shop.yearEstablished}
                </span>
              </div>
            </div>

            {/* Quick Metrics Bar under visual */}
            <div className="mt-6 grid grid-cols-2 gap-3">
              <a
                href={shop.social.googleMaps}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-2xl border border-border bg-paper p-4 flex items-center justify-center gap-3 hover:border-primary/50 transition"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber-400/15 text-amber-500 border border-amber-400/30">
                  <Star className="h-5 w-5 fill-amber-400 text-amber-400" />
                </div>
                <div>
                  <p className="font-display font-black text-lg text-ink leading-tight">
                    {shop.rating} / 5.0
                  </p>
                  <p className="text-xs text-muted font-medium">
                    Google Verified Reviews
                  </p>
                </div>
              </a>
              <div className="rounded-2xl border border-border bg-paper p-4 text-center">
                <p className="font-display text-2xl sm:text-3xl font-black text-primary">
                  {shop.yearsInService}
                </p>
                <p className="text-xs text-muted font-medium mt-1">Years Serving Ahmedabad</p>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Narrative & 4 Pillars */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-6"
          >
            <span className="inline-flex items-center gap-1.5 rounded-full border border-primary/30 bg-primary/10 px-3.5 py-1 text-xs font-bold uppercase tracking-widest text-primary">
              <Sparkles className="h-3.5 w-3.5" />
              Who We Are
            </span>

            <h2 className="mt-3 font-display text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-ink leading-tight">
              {about.title}
            </h2>

            <p className="mt-2 text-sm sm:text-base font-semibold text-primary">
              {about.subtitle}
            </p>

            <p className="mt-4 text-sm sm:text-base text-muted leading-relaxed">
              {about.story}
            </p>

            {/* 4 Pillars Grid */}
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {about.points.map((pt) => (
                <div
                  key={pt.title}
                  className="rounded-2xl border border-border bg-paper p-4 transition-all hover:border-primary/40 hover:shadow-soft"
                >
                  <div className="flex items-center gap-2 text-ink font-bold text-sm">
                    <CheckCircle2 className="h-4 w-4 text-primary shrink-0" />
                    <span>{pt.title}</span>
                  </div>
                  <p className="mt-1.5 text-xs text-muted leading-relaxed">
                    {pt.description}
                  </p>
                </div>
              ))}
            </div>

            {/* Direct Contact CTAs */}
            <div className="mt-8 flex flex-col sm:flex-row gap-3 pt-6 border-t border-border">
              <a
                href={shop.social.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 rounded-xl bg-[#25D366] px-5 py-3 text-sm font-bold text-white shadow-md transition hover:bg-[#22c55e]"
              >
                <MessageCircle className="h-4 w-4" />
                <span>Chat on WhatsApp</span>
              </a>
              <a
                href={`tel:${shop.phoneRaw}`}
                className="flex items-center justify-center gap-2 rounded-xl border border-border bg-paper px-5 py-3 text-sm font-bold text-ink transition hover:border-primary hover:text-primary"
              >
                <Phone className="h-4 w-4 text-primary" />
                <span>{shop.phoneDisplay}</span>
              </a>
            </div>

            {/* Location Link */}
            <a
              href={shop.social.googleMaps}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 flex items-start gap-2 text-xs sm:text-sm text-muted hover:text-primary transition group"
            >
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
              <span>{shop.fullAddress || `${shop.address}, ${shop.city} – ${shop.pincode}`}</span>
              <ExternalLink className="h-3.5 w-3.5 shrink-0 opacity-60 group-hover:opacity-100" />
            </a>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
