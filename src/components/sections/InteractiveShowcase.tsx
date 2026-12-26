"use client";

import * as React from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ChevronLeft,
  ChevronRight,
  MessageCircle,
  Phone,
  Shield,
  Clock,
  CheckCircle2,
  Maximize2,
  Sparkles,
  ArrowUpRight,
} from "lucide-react";
import { Container } from "@/components/ui/Container";
import { shopData, getProductWhatsAppUrl, type Product } from "@/lib/shopData";

// Curated showcase categories mapping to products in data.json
const showcaseCategoryMap: { label: string; productId: string; tag: string }[] = [
  { label: "Laptops", productId: "refurb-business-laptop", tag: "Certified Business Grade" },
  { label: "Gaming PCs", productId: "custom-gaming-workstation-pc", tag: "Custom High-FPS Builds" },
  { label: "Desktop & AMC", productId: "it-amc-maintenance-service", tag: "Workstations & Office Support" },
  { label: "CCTV & Security", productId: "cctv-camera-security-kit", tag: "Smart Surveillance Kits" },
  { label: "Computer Accessories", productId: "computer-accessories-networking", tag: "Peripherals & Wi-Fi 6" },
  { label: "Chip-Level Repairs", productId: "motherboard-chip-level-repair", tag: "IC & Motherboard Diagnostics" },
];

export function InteractiveShowcase() {
  const { products, shop } = shopData;

  // Resolve products for showcase
  const showcaseItems = React.useMemo(() => {
    return showcaseCategoryMap
      .map((item) => {
        const prod = products.find((p) => p.id === item.productId);
        if (!prod) return null;
        return {
          ...prod,
          categoryLabel: item.label,
          tagline: item.tag,
        };
      })
      .filter(Boolean) as (Product & { categoryLabel: string; tagline: string })[];
  }, [products]);

  const [currentIndex, setCurrentIndex] = React.useState(0);
  const [direction, setDirection] = React.useState(0);
  const [expandedSpecs, setExpandedSpecs] = React.useState(false);

  const currentItem = showcaseItems[currentIndex];

  const paginate = (newDirection: number) => {
    setDirection(newDirection);
    setExpandedSpecs(false);
    setCurrentIndex((prev) => {
      let next = prev + newDirection;
      if (next < 0) next = showcaseItems.length - 1;
      if (next >= showcaseItems.length) next = 0;
      return next;
    });
  };

  const selectIndex = (index: number) => {
    if (index === currentIndex) return;
    setDirection(index > currentIndex ? 1 : -1);
    setExpandedSpecs(false);
    setCurrentIndex(index);
  };

  // Keyboard navigation
  React.useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") paginate(-1);
      if (e.key === "ArrowRight") paginate(1);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const slideVariants = {
    enter: (dir: number) => ({
      x: dir > 0 ? 80 : -80,
      opacity: 0,
      scale: 0.96,
    }),
    center: {
      x: 0,
      opacity: 1,
      scale: 1,
      transition: { duration: 0.4, ease: [0.16, 1, 0.3, 1] },
    },
    exit: (dir: number) => ({
      x: dir > 0 ? -80 : 80,
      opacity: 0,
      scale: 0.96,
      transition: { duration: 0.3, ease: [0.16, 1, 0.3, 1] },
    }),
  };

  if (!currentItem) return null;

  return (
    <section id="showcase" className="relative overflow-hidden bg-surface py-20 lg:py-28 border-b border-border/80">
      {/* Background ambient lighting */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <div className="absolute top-1/4 -right-40 h-[480px] w-[480px] rounded-full bg-primary/10 blur-[120px]" />
        <div className="absolute -bottom-20 -left-40 h-[480px] w-[480px] rounded-full bg-sky-500/10 blur-[120px]" />
      </div>

      <Container className="relative z-10">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-primary/30 bg-primary/10 px-3.5 py-1 text-xs font-bold uppercase tracking-widest text-primary">
              <Sparkles className="h-3.5 w-3.5" />
              Interactive Hardware Showcase
            </span>
            <h2 className="mt-3 font-display text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-ink">
              Engineered for <span className="text-primary">Performance & Reliability</span>
            </h2>
            <p className="mt-2 text-sm sm:text-base text-muted max-w-2xl">
              Explore our core catalog — from certified business laptops to custom 4K editing setups and enterprise surveillance.
            </p>
          </div>

          {/* Slide Navigation Controls */}
          <div className="flex items-center gap-3 shrink-0">
            <span className="font-mono text-sm font-bold text-muted">
              <span className="text-primary">0{currentIndex + 1}</span> / 0{showcaseItems.length}
            </span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => paginate(-1)}
                className="grid h-10 w-10 place-items-center rounded-full border border-border bg-paper text-ink transition hover:border-primary hover:text-primary hover:shadow-sm"
                aria-label="Previous product"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={() => paginate(1)}
                className="grid h-10 w-10 place-items-center rounded-full border border-border bg-paper text-ink transition hover:border-primary hover:text-primary hover:shadow-sm"
                aria-label="Next product"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>
          </div>
        </div>

        {/* Category Pills Navigation */}
        <div className="flex items-center gap-2 overflow-x-auto pb-4 no-scrollbar mb-8" role="tablist">
          {showcaseItems.map((item, idx) => (
            <button
              key={item.id}
              role="tab"
              type="button"
              aria-selected={currentIndex === idx}
              onClick={() => selectIndex(idx)}
              className={`flex items-center gap-2 shrink-0 rounded-full px-4 py-2 text-xs sm:text-sm font-semibold transition-all ${
                currentIndex === idx
                  ? "bg-primary text-primary-foreground shadow-md shadow-primary/25 ring-2 ring-primary/40"
                  : "border border-border bg-paper text-muted hover:border-primary/40 hover:text-ink"
              }`}
            >
              <span>{item.categoryLabel}</span>
            </button>
          ))}
        </div>

        {/* Main Stage Display Card */}
        <div className="relative rounded-3xl border border-border bg-paper p-5 sm:p-8 lg:p-10 shadow-soft overflow-hidden">
          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={currentItem.id}
              custom={direction}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              className="grid gap-8 lg:grid-cols-12 items-center"
            >
              {/* Product Visual */}
              <div className="lg:col-span-7">
                <div className="relative overflow-hidden rounded-2xl bg-slate-950 aspect-[16/10] sm:aspect-[16/9] border border-border group shadow-lift">
                  <img
                    src={currentItem.image}
                    alt={currentItem.name}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent pointer-events-none" />

                  {/* Badges on image */}
                  <div className="absolute top-4 left-4 flex flex-wrap gap-2">
                    {currentItem.badge && (
                      <span className="rounded-full bg-primary px-3 py-1 text-xs font-bold text-primary-foreground shadow-md">
                        {currentItem.badge}
                      </span>
                    )}
                    <span className="rounded-full bg-slate-900/80 backdrop-blur-md px-3 py-1 text-xs font-semibold text-slate-200 border border-white/15">
                      {currentItem.tagline}
                    </span>
                  </div>

                  {/* Bottom bar on image */}
                  <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-white text-xs">
                    <span className="flex items-center gap-1.5 rounded-lg bg-black/60 backdrop-blur-md px-3 py-1 font-medium">
                      <Clock className="h-3.5 w-3.5 text-sky-400" />
                      {currentItem.turnaround}
                    </span>
                    <span className="flex items-center gap-1.5 rounded-lg bg-black/60 backdrop-blur-md px-3 py-1 font-medium">
                      <Shield className="h-3.5 w-3.5 text-emerald-400" />
                      {currentItem.warranty}
                    </span>
                  </div>
                </div>

                {/* Thumbnails Strip */}
                <div className="mt-4 flex gap-2.5 overflow-x-auto no-scrollbar py-1">
                  {showcaseItems.map((item, idx) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => selectIndex(idx)}
                      className={`relative h-14 w-20 shrink-0 overflow-hidden rounded-xl border transition-all ${
                        currentIndex === idx
                          ? "border-primary ring-2 ring-primary/40 scale-105"
                          : "border-border opacity-60 hover:opacity-100"
                      }`}
                      aria-label={`View ${item.categoryLabel}`}
                    >
                      <img src={item.image} alt={item.name} className="h-full w-full object-cover" />
                    </button>
                  ))}
                </div>
              </div>

              {/* Product Information & Actions */}
              <div className="lg:col-span-5 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-bold uppercase tracking-wider text-primary">
                      {currentItem.category}
                    </span>
                    <span className="rounded-full bg-emerald-500/10 px-2.5 py-0.5 text-xs font-bold text-emerald-600 dark:text-emerald-400">
                      In Stock / Available
                    </span>
                  </div>

                  <h3 className="mt-2 font-display text-2xl sm:text-3xl font-extrabold text-ink leading-snug">
                    {currentItem.name}
                  </h3>

                  {/* Pricing Box */}
                  <div className="mt-4 flex items-baseline gap-3 rounded-2xl border border-border bg-surface p-4">
                    <div>
                      <span className="text-xs uppercase tracking-wider text-muted font-semibold block">
                        Direct Shop Price
                      </span>
                      <span className="font-display text-3xl font-black text-primary">
                        {currentItem.price}
                      </span>
                      {currentItem.priceUnit && (
                        <span className="ml-1.5 text-xs text-muted font-medium">({currentItem.priceUnit})</span>
                      )}
                    </div>
                    {currentItem.originalPrice && (
                      <div className="ml-auto text-right">
                        <span className="text-xs text-muted block">Regular Price</span>
                        <span className="text-sm font-semibold text-muted line-through">
                          {currentItem.originalPrice}
                        </span>
                      </div>
                    )}
                  </div>

                  <p className="mt-4 text-sm sm:text-base text-muted leading-relaxed">
                    {currentItem.shortDescription}
                  </p>

                  {/* Key Highlights */}
                  <div className="mt-5 space-y-2.5">
                    {currentItem.features.slice(0, 4).map((feature) => (
                      <div key={feature} className="flex items-start gap-2.5 text-xs sm:text-sm text-ink">
                        <CheckCircle2 className="h-4 w-4 shrink-0 text-primary mt-0.5" />
                        <span>{feature}</span>
                      </div>
                    ))}
                  </div>

                  {/* Collapsible Full Specs Drawer */}
                  {expandedSpecs && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      className="mt-4 rounded-xl border border-border bg-surface p-3.5 space-y-2 text-xs"
                    >
                      <p className="font-bold uppercase tracking-wider text-muted text-[0.7rem]">
                        Technical Specifications
                      </p>
                      <dl className="space-y-1.5">
                        {currentItem.specs.map((s) => (
                          <div key={s.label} className="flex justify-between gap-2 border-b border-border/50 pb-1 last:border-none">
                            <dt className="text-muted shrink-0">{s.label}:</dt>
                            <dd className="font-semibold text-ink text-right">{s.value}</dd>
                          </div>
                        ))}
                      </dl>
                      <p className="pt-2 text-[0.75rem] text-muted leading-relaxed border-t border-border">
                        {currentItem.fullDescription}
                      </p>
                    </motion.div>
                  )}

                  <button
                    type="button"
                    onClick={() => setExpandedSpecs(!expandedSpecs)}
                    className="mt-3 inline-flex items-center gap-1 text-xs font-bold text-primary hover:underline"
                  >
                    <span>{expandedSpecs ? "Hide Detailed Specs" : "View Complete Specs & Components"}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </button>
                </div>

                {/* Primary Enquiry CTAs */}
                <div className="mt-8 flex flex-col sm:flex-row gap-3 pt-6 border-t border-border">
                  <a
                    href={getProductWhatsAppUrl(currentItem)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#25D366] px-5 py-3.5 text-sm font-bold text-white shadow-md shadow-emerald-500/20 transition hover:bg-[#22c55e] hover:shadow-lg"
                  >
                    <MessageCircle className="h-4 w-4" />
                    <span>Inquire on WhatsApp</span>
                  </a>
                  <a
                    href={`tel:${shop.phoneRaw}`}
                    className="flex items-center justify-center gap-2 rounded-xl border border-border bg-surface px-5 py-3.5 text-sm font-bold text-ink transition hover:border-primary hover:text-primary"
                  >
                    <Phone className="h-4 w-4 text-primary" />
                    <span>Call Shop</span>
                  </a>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </Container>
    </section>
  );
}

