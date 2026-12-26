"use client";

import * as React from "react";
import { shopData } from "@/lib/shopData";
import { Container } from "@/components/ui/Container";
import { Star, Quote, CheckCircle, ExternalLink, Sparkles } from "lucide-react";
import { motion } from "framer-motion";

export function TestimonialsSection() {
  const { testimonials, shop } = shopData;

  return (
    <section id="testimonials" className="py-20 lg:py-28 bg-paper">
      <Container>
        {/* Section Heading */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-primary/30 bg-primary/10 px-4 py-1 text-xs font-bold uppercase tracking-widest text-primary">
            <Sparkles className="h-3.5 w-3.5" />
            Verified Customer Reviews
          </span>
          <h2 className="mt-3 font-display text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-ink">
            Trusted by <span className="text-primary">Ahmedabad</span>
          </h2>
          <div className="mt-4 flex items-center justify-center gap-2.5 text-sm">
            <div className="flex text-amber-400" aria-hidden="true">
              {[1, 2, 3, 4, 5].map((i) => (
                <Star key={i} className="h-4 w-4 fill-amber-400" />
              ))}
            </div>
            <span className="font-display font-extrabold text-ink">{shop.rating} / 5.0</span>
            <span className="text-muted">from {shop.reviewCount}+ Google Reviews</span>
          </div>
        </div>

        {/* Testimonials Cards Grid */}
        <div className="grid gap-6 md:grid-cols-2">
          {testimonials.map((t, i) => (
            <motion.article
              key={t.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.35 }}
              className="relative flex flex-col justify-between overflow-hidden rounded-3xl border border-border bg-surface p-7 shadow-soft transition-all duration-300 hover:border-primary/40 hover:shadow-lift"
            >
              <Quote className="absolute right-6 top-6 h-10 w-10 text-primary/10 pointer-events-none" />

              <div>
                {/* 5-Star Row & Service Tag */}
                <div className="flex items-center justify-between gap-2 mb-4">
                  <div className="flex text-amber-400" aria-label={`${t.rating} out of 5 stars`}>
                    {Array.from({ length: t.rating }).map((_, j) => (
                      <Star key={j} className="h-4 w-4 fill-amber-400 text-amber-400" />
                    ))}
                  </div>
                  <span className="rounded-full bg-primary/10 px-2.5 py-0.5 text-xs font-semibold text-primary">
                    {t.service}
                  </span>
                </div>

                {/* Quote Text */}
                <p className="text-sm sm:text-base leading-relaxed text-ink/90 font-medium italic">
                  &ldquo;{t.quote}&rdquo;
                </p>
              </div>

              {/* Author Info */}
              <div className="mt-6 pt-4 border-t border-border flex items-center justify-between text-xs">
                <div>
                  <div className="flex items-center gap-1.5 font-bold text-ink text-sm">
                    <span>{t.name}</span>
                    <span title="Verified Customer">
                      <CheckCircle className="h-3.5 w-3.5 text-emerald-500 shrink-0" />
                    </span>
                  </div>
                  <p className="text-muted text-xs mt-0.5">{t.location}</p>
                </div>
                <span className="text-muted font-medium">{t.date}</span>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Google Reviews Direct Link Button */}
        <div className="mt-12 text-center">
          <a
            href={shop.social.googleMaps}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-6 py-3 font-bold text-xs sm:text-sm text-ink transition hover:border-primary hover:text-primary shadow-soft"
          >
            <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor">
              <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
              <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
              <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
              <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
            </svg>
            <span>Read All 184+ Reviews on Google Maps</span>
            <ExternalLink className="h-3.5 w-3.5 text-muted" />
          </a>
        </div>
      </Container>
    </section>
  );
}
