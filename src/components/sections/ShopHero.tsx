"use client";

import * as React from "react";
import { shopData } from "@/lib/shopData";
import { Container } from "@/components/ui/Container";
import {
  Phone,
  MessageCircle,
  Star,
  Clock,
  Shield,
  Cpu,
  Wrench,
  MapPin,
  ChevronRight,
  ArrowRight,
  Sparkles,
  CheckCircle,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

// Hero visual tabs showcasing real inventory
const heroShowcases = [
  {
    id: "gaming",
    tabLabel: "Custom Gaming Rigs",
    title: "Custom High-FPS Gaming & Workstations",
    tagline: "Intel 14th Gen / AMD Ryzen · RTX 40-Series · Liquid Cooling",
    price: "From ₹42,000",
    image: "/assets/real/custom-pc-parts.jpg",
    specs: ["Stress-Tested with 3DMark", "3-Year Brand Component Warranty", "ARGB Tempered Glass"],
    targetHref: "#products",
  },
  {
    id: "laptops",
    tabLabel: "Business Laptops",
    title: "Certified Grade-A Refurbished Laptops",
    tagline: "Dell Latitude · Lenovo ThinkPad · HP EliteBook · Win 11 Pro",
    price: "From ₹19,500",
    image: "/assets/real/hp-laptops.jpg",
    specs: ["28-Point Hardware Audit", "Up to 6 Months Warranty", "Core i5/i7 + NVMe SSD"],
    targetHref: "#products",
  },
  {
    id: "repair",
    tabLabel: "Chip-Level Repair",
    title: "Advanced IC & Motherboard Rework",
    tagline: "Infrared BGA Stations · No-Fix No-Fee · Save ₹15,000+",
    price: "From ₹1,200",
    image: "/assets/real/pc-repair-internal.jpg",
    specs: ["Free Diagnostic", "Liquid Spillage Recovery", "90-Day Service Warranty"],
    targetHref: "#services",
  },
  {
    id: "cctv",
    tabLabel: "CCTV Security",
    title: "4-Camera Prama & CP Plus Setup",
    tagline: "Full HD ColorVu Night Vision · 1TB Drive · Mobile App",
    price: "From ₹12,999",
    image: "/assets/real/cpplus-cctv.jpg",
    specs: ["Complete Fitting Included", "2-Year On-Site Brand Warranty", "Remote Phone Live-View"],
    targetHref: "#products",
  },
];

function AmbientGlow() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      {/* Dynamic gradient orbs */}
      <motion.div
        animate={{ scale: [1, 1.15, 1], opacity: [0.18, 0.28, 0.18] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -top-40 -right-20 h-[650px] w-[650px] rounded-full bg-sky-500/30 blur-[130px]"
      />
      <motion.div
        animate={{ scale: [1, 1.25, 1], opacity: [0.12, 0.22, 0.12] }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut", delay: 2 }}
        className="absolute top-1/3 -left-32 h-[550px] w-[550px] rounded-full bg-blue-600/25 blur-[120px]"
      />
      <motion.div
        animate={{ scale: [1, 1.1, 1], opacity: [0.1, 0.18, 0.1] }}
        transition={{ duration: 9, repeat: Infinity, ease: "easeInOut", delay: 4 }}
        className="absolute -bottom-20 right-1/4 h-[450px] w-[450px] rounded-full bg-indigo-500/20 blur-[110px]"
      />
      {/* High-tech matrix grid */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(56,189,248,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(56,189,248,0.03)_1px,transparent_1px)] bg-[size:56px_56px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_40%,#000_70%,transparent_100%)]" />
    </div>
  );
}

const trustIconMap: Record<string, React.ReactNode> = {
  Clock: <Clock className="h-5 w-5" />,
  ShieldCheck: <Shield className="h-5 w-5" />,
  Cpu: <Cpu className="h-5 w-5" />,
  Wrench: <Wrench className="h-5 w-5" />,
};

export function ShopHero() {
  const { shop, trustHighlights } = shopData;
  const [activeTab, setActiveTab] = React.useState(0);
  const currentHero = heroShowcases[activeTab];

  return (
    <section
      id="hero"
      data-theme="dark"
      className="relative min-h-[92vh] overflow-hidden bg-slate-950 pt-[calc(var(--header-h)+20px)] pb-14 text-white"
    >
      <AmbientGlow />

      <Container className="relative z-10">
        {/* Top Announcement Pill */}
        <div className="flex justify-center">
          <motion.div
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 rounded-full border border-sky-400/30 bg-sky-500/10 px-4 py-1.5 text-xs sm:text-sm font-medium text-sky-300 backdrop-blur-md shadow-sm"
          >
            <Sparkles className="h-3.5 w-3.5 text-sky-400 shrink-0" />
            <span className="font-bold tracking-wide text-white">{shop.name}</span>
            <span className="hidden xs:inline text-sky-400/50">•</span>
            <span className="hidden xs:inline font-semibold text-sky-200">Science City, Ahmedabad</span>
          </motion.div>
        </div>

        {/* Hero Main Header Content */}
        <div className="mx-auto mt-6 max-w-4xl text-center">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-display text-[clamp(2.4rem,6vw,4.8rem)] font-black leading-[1.06] tracking-tight text-white"
          >
            Premium Hardware.{" "}
            <br className="hidden sm:inline" />
            <span id="hero-headline-highlight" className="bg-gradient-to-r from-sky-400 via-blue-400 to-indigo-300 bg-clip-text text-transparent">
              Precision IT Repairs.
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mx-auto mt-5 max-w-2xl text-base sm:text-lg text-slate-300 leading-relaxed"
          >
            Welcome to <strong className="text-white font-semibold">{shop.name}</strong>. Ahmedabad&apos;s trusted center for certified refurbished business laptops, custom-assembled gaming rigs, chip-level motherboard restoration, and enterprise CCTV surveillance.
          </motion.p>

          {/* Social Proof Star Rating */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="mt-4 flex items-center justify-center gap-2.5 text-sm"
          >
            <div className="flex text-amber-400" aria-label={`Rated ${shop.rating} out of 5 stars`}>
              {[1, 2, 3, 4, 5].map((star) => (
                <Star key={star} className="h-4 w-4 fill-amber-400" />
              ))}
            </div>
            <span className="font-bold text-white">{shop.rating} / 5.0</span>
            <a
              href={shop.social.googleMaps}
              target="_blank"
              rel="noopener noreferrer"
              className="text-slate-400 hover:text-sky-300 transition text-xs sm:text-sm underline-offset-4 hover:underline"
            >
              (Verified Google Reviews)
            </a>
          </motion.div>

          {/* Call to Actions */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.35 }}
            className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3.5"
          >
            <motion.a
              href="#products"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="group flex w-full sm:w-auto items-center justify-center gap-2 rounded-xl bg-primary px-7 py-3.5 text-base font-bold text-primary-foreground shadow-lg shadow-sky-500/25 transition-all hover:bg-sky-500 hover:shadow-sky-500/40"
            >
              <span>Explore Products &amp; Upgrades</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </motion.a>

            <motion.a
              href={shop.social.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              id="hero-whatsapp-btn"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="group flex w-full sm:w-auto items-center justify-center gap-2 rounded-xl bg-[#25D366] px-7 py-3.5 text-base font-bold text-white shadow-lg shadow-emerald-500/20 transition-all hover:bg-[#22c55e] hover:shadow-emerald-500/30"
            >
              <MessageCircle className="h-5 w-5" />
              <span>Instant WhatsApp Quote</span>
            </motion.a>

            <motion.a
              href="#contact"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="flex w-full sm:w-auto items-center justify-center gap-2 rounded-xl border border-white/20 bg-white/5 px-6 py-3.5 text-base font-semibold text-slate-200 backdrop-blur-md transition hover:border-white/40 hover:bg-white/10"
            >
              <span>Contact Us</span>
            </motion.a>
          </motion.div>
        </div>

        {/* Hero Interactive Showcase Stage (Apple-inspired tech window) */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.45 }}
          className="mx-auto mt-12 max-w-5xl"
        >
          {/* Category Tabs */}
          <div className="flex flex-wrap items-center justify-center gap-1.5 sm:gap-2 mb-4" role="tablist">
            {heroShowcases.map((showcase, idx) => (
              <button
                key={showcase.id}
                id={`hero-tab-${idx}`}
                role="tab"
                type="button"
                aria-selected={activeTab === idx}
                onClick={() => setActiveTab(idx)}
                className={`flex items-center gap-2 rounded-full px-4 py-2 text-xs sm:text-sm font-semibold transition-all ${
                  activeTab === idx
                    ? "bg-sky-500 text-white shadow-md shadow-sky-500/30 ring-1 ring-sky-300"
                    : "border border-white/10 bg-white/5 text-slate-300 hover:border-white/25 hover:bg-white/10"
                }`}
              >
                <Sparkles className="h-3.5 w-3.5 text-sky-200" />
                {showcase.tabLabel}
              </button>
            ))}
          </div>

          {/* Showcase Display Card */}
          <div className="relative overflow-hidden rounded-3xl border border-white/15 bg-slate-900/80 p-4 sm:p-7 shadow-2xl backdrop-blur-xl">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentHero.id}
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.35 }}
                className="grid gap-6 md:grid-cols-12 items-center"
              >
                {/* Visual Image Preview */}
                <div className="relative md:col-span-7 overflow-hidden rounded-2xl bg-slate-950 aspect-[16/10] border border-white/10 group">
                  <img
                    src={currentHero.image}
                    alt={currentHero.title}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent" />
                  <div className="absolute bottom-3.5 left-4 right-4 flex items-center justify-between">
                    <span className="rounded-full bg-slate-950/80 px-3 py-1 text-xs font-bold text-sky-300 backdrop-blur-md border border-sky-400/30">
                      GS IT Authenticated
                    </span>
                  </div>
                </div>

                {/* Details Column */}
                <div className="md:col-span-5 flex flex-col justify-between py-1">
                  <div>
                    <span className="text-xs font-bold uppercase tracking-wider text-sky-400">
                      Featured Technology
                    </span>
                    <h3 className="mt-1 font-display text-2xl sm:text-3xl font-extrabold text-white leading-tight">
                      {currentHero.title}
                    </h3>
                    <p className="mt-2 text-sm text-slate-300 leading-relaxed font-medium">
                      {currentHero.tagline}
                    </p>

                    <ul className="mt-4 space-y-2">
                      {currentHero.specs.map((spec) => (
                        <li key={spec} className="flex items-center gap-2 text-xs sm:text-sm text-slate-200">
                          <CheckCircle className="h-4 w-4 text-emerald-400 shrink-0" />
                          <span>{spec}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-6 flex items-center gap-3 pt-4 border-t border-white/10">
                    <a
                      href={currentHero.targetHref}
                      className="inline-flex items-center gap-1.5 rounded-xl bg-white/10 px-4 py-2 text-xs sm:text-sm font-bold text-white transition hover:bg-white/20 border border-white/15"
                    >
                      <span>View Category</span>
                      <ChevronRight className="h-3.5 w-3.5" />
                    </a>
                    <a
                      href={shop.social.whatsapp}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-xl bg-[#25D366] px-4 py-2 text-xs sm:text-sm font-bold text-white transition hover:bg-[#22c55e]"
                    >
                      <MessageCircle className="h-3.5 w-3.5" />
                      <span>Inquire Now</span>
                    </a>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </motion.div>

        {/* Quick Numbers Banner */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="mx-auto mt-12 grid max-w-4xl grid-cols-1 gap-4 border-t border-white/10 pt-8 sm:grid-cols-3"
        >
          {[
            { value: shop.yearsInService, label: "Years Serving Ahmedabad" },
            { value: `${shop.rating} ★`, label: "Customer Satisfaction" },
            { value: "90 Days", label: "Repair Warranty" },
          ].map(({ value, label }) => (
            <div key={label} className="text-center">
              <p className="font-display text-2xl sm:text-3xl font-black text-sky-400">{value}</p>
              <p className="mt-1 text-xs text-slate-400 font-medium">{label}</p>
            </div>
          ))}
        </motion.div>
      </Container>

      {/* Trust Highlights Strip */}
      <div className="relative z-10 mt-12 border-t border-white/10 bg-slate-900/60 backdrop-blur-md">
        <Container>
          <div className="grid grid-cols-2 gap-4 py-4 md:grid-cols-4">
            {trustHighlights.map((item) => (
              <div key={item.title} className="flex items-center gap-3 py-1">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-sky-500/15 text-sky-400 border border-sky-400/20">
                  {trustIconMap[item.icon] ?? <Wrench className="h-5 w-5" />}
                </span>
                <div>
                  <p className="text-sm font-bold text-white">{item.title}</p>
                  <p className="text-xs text-slate-400 leading-snug">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </div>
    </section>
  );
}
