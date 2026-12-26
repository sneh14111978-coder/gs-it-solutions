"use client";

import * as React from "react";
import { AnimatePresence, motion, useReducedMotion, type PanInfo } from "framer-motion";
import {
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  Clock,
  Shield,
  MessageCircle,
  ListChecks,
  Cpu,
  Sparkles,
} from "lucide-react";
import { Container } from "@/components/ui/Container";
import { cn } from "@/lib/utils";
import { shopData, buildWhatsAppUrl, type Product } from "@/lib/shopData";
import { getVariant, NEUTRAL_COLOR, type ColorOption, type FrameKind } from "@/lib/showcase-variants";

type PanelId = "features" | "specs" | "service";

const SWIPE_DISTANCE = 60;
const SWIPE_VELOCITY = 400;

export function ProductShowcase() {
  const { products } = shopData;
  const count = products.length;
  const reduce = useReducedMotion();

  const [{ index, dir }, setSlide] = React.useState({ index: 0, dir: 1 });
  const [colorByProduct, setColorByProduct] = React.useState<Record<string, string>>({});
  const [openPanel, setOpenPanel] = React.useState<PanelId | null>("features");
  const railRef = React.useRef<HTMLDivElement>(null);

  const product: Product = products[index];
  const variant = getVariant(product.id);
  const colors = variant.colors;
  const color: ColorOption =
    colors?.find((c) => c.id === colorByProduct[product.id]) ?? colors?.[0] ?? NEUTRAL_COLOR;

  const orderUrl = React.useMemo(() => {
    const base =
      product.whatsappMessage ||
      `Hello ${shopData.shop.name}, I am interested in: ${product.name} (${product.price}). Please share more details and availability.`;
    const msg = colors?.length ? `${base} Preferred colour: ${color.label}.` : base;
    return buildWhatsAppUrl(shopData.shop.whatsappNumber, msg);
  }, [product, colors, color.label]);

  const step = React.useCallback(
    (delta: number) => setSlide((s) => ({ index: (s.index + delta + count) % count, dir: delta >= 0 ? 1 : -1 })),
    [count],
  );
  const goTo = React.useCallback(
    (i: number) => setSlide((s) => (i === s.index ? s : { index: i, dir: i > s.index ? 1 : -1 })),
    [],
  );

  // Keep the active thumbnail visible in the rail without moving the page.
  React.useEffect(() => {
    const el = railRef.current?.querySelector<HTMLElement>('[aria-current="true"]');
    el?.scrollIntoView({ inline: "center", block: "nearest", behavior: reduce ? "auto" : "smooth" });
  }, [index, reduce]);

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      step(1);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      step(-1);
    }
  };

  const onDragEnd = (_: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    if (info.offset.x < -SWIPE_DISTANCE || info.velocity.x < -SWIPE_VELOCITY) step(1);
    else if (info.offset.x > SWIPE_DISTANCE || info.velocity.x > SWIPE_VELOCITY) step(-1);
  };

  const dist = reduce ? 0 : 56;
  const slideVariants = {
    enter: (d: number) => ({ opacity: 0, x: d * dist }),
    center: { opacity: 1, x: 0 },
    exit: (d: number) => ({ opacity: 0, x: d * -dist }),
  };
  const slideTransition = reduce ? { duration: 0.01 } : { duration: 0.45, ease: [0.22, 1, 0.36, 1] as const };

  const togglePanel = (id: PanelId) => setOpenPanel((cur) => (cur === id ? null : id));

  return (
    <section
      id="showcase"
      aria-labelledby="showcase-title"
      className="relative overflow-hidden bg-slate-950/70 py-20 text-white md:py-28"
    >
      <Container wide className="relative z-10">
        {/* Heading */}
        <div className="mx-auto mb-12 max-w-2xl text-center md:mb-16">
          <span className="inline-flex items-center gap-2 rounded-full border border-sky-400/30 bg-sky-500/10 px-4 py-1 text-xs font-bold uppercase tracking-widest text-sky-300">
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            Showcase
          </span>
          <h2 id="showcase-title" className="mt-4 font-display text-4xl font-black tracking-tight sm:text-5xl">
            Explore what we{" "}
            <span className="bg-gradient-to-r from-sky-400 via-blue-400 to-violet-400 bg-clip-text text-transparent">
              build &amp; fix
            </span>
          </h2>
          <p className="mt-4 text-white/70">
            Swipe through our most-asked services and hardware. Open a card for features, specs and warranty, then order
            in one tap on WhatsApp.
          </p>
        </div>

        <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:gap-16">
          {/* ---------------- Device carousel ---------------- */}
          <div className="flex flex-col items-center">
            <div
              role="group"
              aria-roledescription="carousel"
              aria-label="Product showcase. Use the left and right arrow keys, or swipe, to change product."
              tabIndex={0}
              onKeyDown={onKeyDown}
              className="relative max-w-full rounded-3xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-8 focus-visible:outline-sky-400"
            >
              {/* Glow */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-10 -z-10 rounded-full blur-3xl transition-[background] duration-700"
                style={{ background: `radial-gradient(closest-side, ${color.glow}, transparent)` }}
              />

              {/* Device frame follows the product type: laptop, desktop or tablet */}
              <Device kind={variant.frame} color={color}>
                {/* Swipe surface */}
                <motion.div
                  className="absolute inset-0 cursor-grab active:cursor-grabbing"
                  drag="x"
                  dragConstraints={{ left: 0, right: 0 }}
                  dragElastic={0.25}
                  dragSnapToOrigin
                  onDragEnd={onDragEnd}
                >
                  <AnimatePresence initial={false} custom={dir}>
                    <motion.div
                      key={product.id}
                      custom={dir}
                      variants={slideVariants}
                      initial="enter"
                      animate="center"
                      exit="exit"
                      transition={slideTransition}
                      className="absolute inset-0"
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={product.image}
                        alt={product.name}
                        draggable={false}
                        className="h-full w-full select-none object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-950/50 via-transparent to-transparent" />
                    </motion.div>
                  </AnimatePresence>
                </motion.div>
                {product.badge && (
                  <span className="pointer-events-none absolute left-3 top-3 rounded-full bg-sky-500 px-2.5 py-0.5 text-[0.7rem] font-bold text-white shadow">
                    {product.badge}
                  </span>
                )}
              </Device>
            </div>

            {/* Announce changes to screen readers */}
            <p className="sr-only" aria-live="polite">
              {`Showing ${index + 1} of ${count}: ${product.name}`}
            </p>

            {/* Controls */}
            <div className="mt-8 flex items-center gap-5">
              <button
                type="button"
                onClick={() => step(-1)}
                aria-label="Previous product"
                className="grid h-11 w-11 place-items-center rounded-full border border-white/20 bg-white/10 transition hover:bg-white/20 focus-visible:outline-sky-400"
              >
                <ChevronLeft className="h-5 w-5" aria-hidden="true" />
              </button>
              <p className="min-w-[4.5rem] text-center font-display text-sm font-semibold tabular-nums text-white/70">
                {String(index + 1).padStart(2, "0")} / {String(count).padStart(2, "0")}
              </p>
              <button
                type="button"
                onClick={() => step(1)}
                aria-label="Next product"
                className="grid h-11 w-11 place-items-center rounded-full border border-white/20 bg-white/10 transition hover:bg-white/20 focus-visible:outline-sky-400"
              >
                <ChevronRight className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            {/* Colour picker: only for products that come in several colours */}
            <div className="mt-8 min-h-[4.5rem] text-center">
              {colors && colors.length > 0 && (
                <fieldset>
                  <legend className="mx-auto text-xs font-semibold uppercase tracking-widest text-white/60">
                    Colour · <span className="text-white">{color.label}</span>
                  </legend>
                  <div role="radiogroup" aria-label="Available colours" className="mt-3 flex items-center justify-center gap-3">
                    {colors.map((c) => {
                      const selected = c.id === color.id;
                      return (
                        <button
                          key={c.id}
                          type="button"
                          role="radio"
                          aria-checked={selected}
                          aria-label={c.label}
                          title={c.label}
                          onClick={() => setColorByProduct((m) => ({ ...m, [product.id]: c.id }))}
                          className={cn(
                            "h-8 w-8 rounded-full border-2 transition duration-200 hover:scale-110 focus-visible:outline-sky-400",
                            selected ? "border-sky-400 ring-2 ring-sky-400/30 ring-offset-2 ring-offset-slate-950" : "border-white/30",
                          )}
                          style={{ background: `linear-gradient(145deg, ${c.from}, ${c.to})` }}
                        />
                      );
                    })}
                  </div>
                </fieldset>
              )}
            </div>
          </div>

          {/* ---------------- Details ---------------- */}
          <div className="min-w-0">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={product.id}
                initial={reduce ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduce ? { opacity: 0 } : { opacity: 0, y: -8 }}
                transition={{ duration: reduce ? 0.01 : 0.25 }}
              >
                <p className="text-xs font-semibold uppercase tracking-widest text-sky-300">{product.category}</p>
                <h3 className="mt-2 font-display text-3xl font-black leading-tight tracking-tight sm:text-4xl">
                  {product.name}
                </h3>
                <div className="mt-4 flex flex-wrap items-baseline gap-x-3 gap-y-1">
                  <span className="text-3xl font-black text-sky-300">{product.price}</span>
                  {product.originalPrice && (
                    <span className="text-white/50 line-through">{product.originalPrice}</span>
                  )}
                  {product.priceUnit && <span className="text-sm text-white/60">{product.priceUnit}</span>}
                </div>
                <p className="mt-4 max-w-xl leading-relaxed text-white/70">{product.fullDescription}</p>
              </motion.div>
            </AnimatePresence>

            {/* Expandable cards */}
            <div className="mt-8 space-y-3">
              <Panel
                id="features"
                title="Key features"
                icon={<ListChecks className="h-5 w-5" aria-hidden="true" />}
                open={openPanel === "features"}
                onToggle={() => togglePanel("features")}
                reduce={!!reduce}
              >
                <ul className="grid gap-2 sm:grid-cols-2">
                  {product.features.map((f) => (
                    <li key={f} className="flex items-start gap-2 text-sm text-white/80">
                      <ChevronRight className="mt-0.5 h-4 w-4 shrink-0 text-sky-400" aria-hidden="true" />
                      {f}
                    </li>
                  ))}
                </ul>
              </Panel>

              <Panel
                id="specs"
                title="Specifications"
                icon={<Cpu className="h-5 w-5" aria-hidden="true" />}
                open={openPanel === "specs"}
                onToggle={() => togglePanel("specs")}
                reduce={!!reduce}
              >
                <dl className="divide-y divide-white/10 text-sm">
                  {product.specs.map((s) => (
                    <div key={s.label} className="flex justify-between gap-4 py-2 first:pt-0 last:pb-0">
                      <dt className="shrink-0 text-white/60">{s.label}</dt>
                      <dd className="text-right font-medium">{s.value}</dd>
                    </div>
                  ))}
                </dl>
              </Panel>

              <Panel
                id="service"
                title="Turnaround & warranty"
                icon={<Shield className="h-5 w-5" aria-hidden="true" />}
                open={openPanel === "service"}
                onToggle={() => togglePanel("service")}
                reduce={!!reduce}
              >
                <div className="flex flex-wrap gap-3 text-sm font-semibold">
                  <span className="inline-flex items-center gap-2 rounded-full bg-sky-500/15 px-4 py-2 text-sky-200">
                    <Clock className="h-4 w-4" aria-hidden="true" /> {product.turnaround}
                  </span>
                  <span className="inline-flex items-center gap-2 rounded-full bg-emerald-500/15 px-4 py-2 text-emerald-200">
                    <Shield className="h-4 w-4" aria-hidden="true" /> {product.warranty}
                  </span>
                </div>
              </Panel>
            </div>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                href={orderUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-2xl bg-[#25D366] px-7 py-4 text-base font-bold text-white shadow-lg shadow-green-500/20 transition hover:bg-[#22c55e] focus-visible:outline-white"
              >
                <MessageCircle className="h-5 w-5" aria-hidden="true" />
                Order on WhatsApp · {product.price}
              </a>
              <a
                href="#products"
                className="inline-flex items-center justify-center gap-2 rounded-2xl border border-white/25 bg-white/10 px-7 py-4 text-base font-bold text-white backdrop-blur transition hover:bg-white/20 focus-visible:outline-sky-400"
              >
                Browse all products
              </a>
            </div>
          </div>
        </div>

        {/* ---------------- Thumbnail rail ---------------- */}
        <div
          ref={railRef}
          role="group"
          aria-label="All showcase products"
          className="no-scrollbar mt-14 flex snap-x snap-mandatory gap-3 overflow-x-auto px-1 py-2 md:justify-center"
        >
          {products.map((p, i) => {
            const active = i === index;
            return (
              <button
                key={p.id}
                type="button"
                onClick={() => goTo(i)}
                aria-label={p.name}
                aria-current={active ? "true" : undefined}
                className={cn(
                  "relative h-16 w-24 shrink-0 snap-center overflow-hidden rounded-xl border-2 transition duration-200 focus-visible:outline-sky-400 sm:h-20 sm:w-28",
                  active ? "border-sky-400 opacity-100" : "border-white/10 opacity-60 hover:opacity-100",
                )}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={p.image} alt="" draggable={false} className="h-full w-full object-cover" />
              </button>
            );
          })}
        </div>
      </Container>
    </section>
  );
}

function Panel({
  id,
  title,
  icon,
  open,
  onToggle,
  reduce,
  children,
}: {
  id: PanelId;
  title: string;
  icon: React.ReactNode;
  open: boolean;
  onToggle: () => void;
  reduce: boolean;
  children: React.ReactNode;
}) {
  const btnId = `showcase-${id}-btn`;
  const panelId = `showcase-${id}-panel`;
  return (
    <div
      className={cn(
        "overflow-hidden rounded-2xl border bg-white/5 backdrop-blur transition-colors",
        open ? "border-sky-400/40" : "border-white/10 hover:border-white/25",
      )}
    >
      <h4>
        <button
          id={btnId}
          type="button"
          aria-expanded={open}
          aria-controls={panelId}
          onClick={onToggle}
          className="flex w-full items-center gap-3 px-5 py-4 text-left font-display text-base font-bold focus-visible:outline-sky-400"
        >
          <span className="text-sky-400">{icon}</span>
          <span className="flex-1">{title}</span>
          <ChevronDown
            aria-hidden="true"
            className={cn("h-5 w-5 text-white/60 transition-transform duration-300", open && "rotate-180")}
          />
        </button>
      </h4>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            id={panelId}
            role="region"
            aria-labelledby={btnId}
            initial={reduce ? { opacity: 1 } : { height: 0, opacity: 0 }}
            animate={reduce ? { opacity: 1 } : { height: "auto", opacity: 1 }}
            exit={reduce ? { opacity: 0 } : { height: 0, opacity: 0 }}
            transition={{ duration: reduce ? 0.01 : 0.3, ease: "easeInOut" }}
            className="overflow-hidden"
          >
            <div className="px-5 pb-5">{children}</div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}


/* ------------------------------------------------------------------
   Device frames. `children` is the screen content (absolutely positioned).
   The chosen colour tints the laptop body / PC tower / tablet bezel.
   ------------------------------------------------------------------ */
function Device({ kind, color, children }: { kind: FrameKind; color: ColorOption; children: React.ReactNode }) {
  if (kind === "laptop") return <LaptopFrame color={color}>{children}</LaptopFrame>;
  if (kind === "desktop") return <DesktopFrame color={color}>{children}</DesktopFrame>;
  return <TabletFrame color={color}>{children}</TabletFrame>;
}

const body = (c: ColorOption, angle = 145) => `linear-gradient(${angle}deg, ${c.from}, ${c.to})`;

function LaptopFrame({ color, children }: { color: ColorOption; children: React.ReactNode }) {
  return (
    <div className="relative w-[min(86vw,460px)] px-[3%] pb-1">
      {/* Lid */}
      <div
        className="rounded-t-[1.1rem] p-[10px] shadow-2xl shadow-black/50 transition-[background] duration-500"
        style={{ background: body(color) }}
      >
        <div className="relative aspect-[16/10] overflow-hidden rounded-[0.55rem] bg-black ring-1 ring-black/70">
          {children}
          <span aria-hidden="true" className="pointer-events-none absolute left-1/2 top-1 h-1.5 w-1.5 -translate-x-1/2 rounded-full bg-black/80 ring-1 ring-white/10" />
        </div>
      </div>
      {/* Base */}
      <div
        aria-hidden="true"
        className="relative -mx-[3%] h-3.5 rounded-b-[1.2rem] rounded-t-[2px] shadow-lg shadow-black/40 transition-[background] duration-500"
        style={{ background: body(color, 180) }}
      >
        <div className="mx-auto h-1.5 w-1/5 rounded-b-md bg-black/25" />
      </div>
    </div>
  );
}

function DesktopFrame({ color, children }: { color: ColorOption; children: React.ReactNode }) {
  return (
    <div className="flex w-[min(90vw,520px)] items-end justify-center gap-[4%]">
      {/* Monitor */}
      <div className="w-[72%]">
        <div className="rounded-[0.8rem] bg-slate-800 p-[7px] shadow-2xl shadow-black/50 ring-1 ring-white/10">
          <div className="relative aspect-video overflow-hidden rounded-[0.4rem] bg-black">{children}</div>
        </div>
        <div aria-hidden="true" className="mx-auto h-5 w-[9%] bg-gradient-to-b from-slate-600 to-slate-800" />
        <div aria-hidden="true" className="mx-auto h-2 w-[34%] rounded-full bg-slate-700 shadow-lg shadow-black/50" />
      </div>
      {/* PC tower: shows the chosen case colour */}
      <div
        aria-hidden="true"
        className="relative mb-0 aspect-[1/2.3] w-[20%] rounded-[0.7rem] shadow-2xl shadow-black/50 ring-1 ring-black/30 transition-[background] duration-500"
        style={{ background: body(color) }}
      >
        <span className="absolute left-1/2 top-[7%] h-2.5 w-2.5 -translate-x-1/2 rounded-full bg-black/40 ring-1 ring-black/30" />
        <span className="absolute inset-x-[18%] top-[18%] h-[1px] bg-black/25" />
        <div
          className="absolute inset-x-[16%] top-[24%] h-[46%] rounded-sm opacity-40"
          style={{ backgroundImage: "repeating-linear-gradient(0deg, rgba(0,0,0,.55) 0 2px, transparent 2px 6px)" }}
        />
        <span className="absolute inset-x-[30%] bottom-[10%] h-[3px] rounded-full bg-sky-400 shadow-[0_0_8px_2px_rgba(56,189,248,0.7)]" />
      </div>
    </div>
  );
}

function TabletFrame({ color, children }: { color: ColorOption; children: React.ReactNode }) {
  return (
    <div
      className="relative w-[min(86vw,420px)] rounded-[1.8rem] p-[11px] shadow-2xl shadow-black/60 transition-[background] duration-500"
      style={{ background: body(color) }}
    >
      <div className="relative aspect-[4/3] overflow-hidden rounded-[1.2rem] bg-black ring-1 ring-black/70">
        {children}
        <span aria-hidden="true" className="pointer-events-none absolute left-1/2 top-1.5 h-1.5 w-1.5 -translate-x-1/2 rounded-full bg-black/80 ring-1 ring-white/10" />
      </div>
    </div>
  );
}
