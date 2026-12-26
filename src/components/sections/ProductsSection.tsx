"use client";

import * as React from "react";
import { shopData, getProductWhatsAppUrl, type Product } from "@/lib/shopData";
import { Container } from "@/components/ui/Container";
import {
  MessageCircle,
  X,
  Clock,
  Shield,
  ChevronRight,
  Sparkles,
  CheckCircle2,
  Phone,
  Search,
  SlidersHorizontal,
  Plus,
  Edit3,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

function ProductModal({ product, onClose }: { product: Product; onClose: () => void }) {
  React.useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-[80] flex items-end sm:items-center justify-center p-0 sm:p-4"
      role="dialog"
      aria-modal
      aria-label={product.name}
    >
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="absolute inset-0 bg-black/70 backdrop-blur-sm"
        onClick={onClose}
      />
      <motion.div
        initial={{ opacity: 0, y: 50, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 40, scale: 0.96 }}
        transition={{ duration: 0.28, ease: "easeOut" }}
        className="relative z-10 w-full max-h-[92vh] overflow-y-auto rounded-t-3xl sm:rounded-2xl border border-border bg-surface shadow-2xl sm:max-w-3xl focus:outline-none"
      >
        {/* Header Visual */}
        <div className="relative h-60 sm:h-72 w-full overflow-hidden rounded-t-3xl sm:rounded-t-2xl bg-slate-950">
          <img src={product.image} alt={product.name} className="h-full w-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent pointer-events-none" />
          <button
            onClick={onClose}
            className="absolute right-4 top-4 grid h-10 w-10 place-items-center rounded-full bg-black/60 text-white backdrop-blur-md transition hover:bg-black/90 border border-white/20"
            aria-label="Close details"
          >
            <X className="h-5 w-5" />
          </button>
          <div className="absolute left-4 top-4 flex flex-wrap gap-2">
            <span className="rounded-full bg-primary px-3 py-1 text-xs font-bold text-primary-foreground shadow-md">
              {product.category}
            </span>
            {product.badge && (
              <span className="rounded-full bg-amber-500 px-3 py-1 text-xs font-bold text-white shadow-md">
                {product.badge}
              </span>
            )}
          </div>
          <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-white text-xs">
            <span className="flex items-center gap-1.5 rounded-full bg-black/60 backdrop-blur-md px-3 py-1 border border-white/10">
              <Clock className="h-3.5 w-3.5 text-sky-400" />
              {product.turnaround}
            </span>
            <span className="flex items-center gap-1.5 rounded-full bg-black/60 backdrop-blur-md px-3 py-1 border border-white/10">
              <Shield className="h-3.5 w-3.5 text-emerald-400" />
              {product.warranty}
            </span>
          </div>
        </div>

        {/* Content Body */}
        <div className="p-6 sm:p-8">
          <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 pb-4 border-b border-border">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-primary">
                Hardware & Service Catalog
              </span>
              <h2 className="mt-1 text-2xl sm:text-3xl font-display font-extrabold text-ink leading-snug">
                {product.name}
              </h2>
            </div>
            <div className="sm:text-right shrink-0">
              <span className="text-xs text-muted block uppercase font-semibold">Price</span>
              <div className="flex items-baseline gap-2 sm:justify-end">
                <span className="text-3xl font-black text-primary font-display">{product.price}</span>
                {product.originalPrice && (
                  <span className="text-sm text-muted line-through">{product.originalPrice}</span>
                )}
              </div>
              {product.priceUnit && (
                <p className="text-xs text-muted font-medium">{product.priceUnit}</p>
              )}
            </div>
          </div>

          <p className="mt-4 text-base text-muted leading-relaxed">{product.fullDescription}</p>

          <div className="mt-6 grid sm:grid-cols-2 gap-6 pt-4 border-t border-border">
            {/* Features */}
            <div>
              <h3 className="text-xs font-bold uppercase tracking-wider text-ink mb-3 flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-primary" /> Key Features & Capabilities
              </h3>
              <ul className="space-y-2">
                {product.features.map((f) => (
                  <li key={f} className="flex items-start gap-2 text-xs sm:text-sm text-muted">
                    <ChevronRight className="h-4 w-4 shrink-0 mt-0.5 text-primary" />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Specifications */}
            <div>
              <h3 className="text-xs font-bold uppercase tracking-wider text-ink mb-3 flex items-center gap-1.5">
                <SlidersHorizontal className="h-4 w-4 text-primary" /> Specifications & Coverage
              </h3>
              <dl className="rounded-xl border border-border bg-paper p-3.5 space-y-2 text-xs">
                {product.specs.map((s) => (
                  <div key={s.label} className="flex justify-between gap-2 border-b border-border/50 pb-1.5 last:border-none">
                    <dt className="text-muted shrink-0">{s.label}</dt>
                    <dd className="font-semibold text-ink text-right">{s.value}</dd>
                  </div>
                ))}
              </dl>
              <div className="mt-4 flex flex-wrap gap-2 text-xs">
                <span className="inline-flex items-center gap-1 rounded-full bg-primary/10 px-3 py-1 font-semibold text-primary">
                  <Clock className="h-3.5 w-3.5" /> {product.turnaround}
                </span>
                <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/10 px-3 py-1 font-semibold text-emerald-700 dark:text-emerald-400">
                  <Shield className="h-3.5 w-3.5" /> {product.warranty}
                </span>
              </div>
            </div>
          </div>

          {/* Action CTAs */}
          <div className="mt-8 flex flex-col sm:flex-row gap-3 pt-6 border-t border-border">
            <a
              href={getProductWhatsAppUrl(product)}
              target="_blank"
              rel="noopener noreferrer"
              className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#25D366] py-3.5 text-base font-bold text-white shadow-lg shadow-emerald-500/20 transition hover:bg-[#22c55e]"
            >
              <MessageCircle className="h-5 w-5" />
              <span>Inquire / Order on WhatsApp · {product.price}</span>
            </a>
            <a
              href={`tel:${shopData.shop.phoneRaw}`}
              className="flex items-center justify-center gap-2 rounded-xl border border-border bg-paper px-6 py-3.5 text-sm font-bold text-ink transition hover:border-primary hover:text-primary"
            >
              <Phone className="h-4 w-4 text-primary" />
              <span>Call Shop</span>
            </a>
            <a
              href={`/admin/add-product?edit=${encodeURIComponent(product.id)}`}
              className="flex items-center justify-center gap-1.5 rounded-xl border border-border bg-paper px-4 py-3.5 text-xs font-bold text-muted hover:text-primary hover:border-primary transition"
              title="Edit product details & photo (Owner & Staff)"
            >
              <Edit3 className="h-4 w-4" />
              <span>Edit</span>
            </a>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

function ProductCard({ product }: { product: Product }) {
  const [open, setOpen] = React.useState(false);

  return (
    <>
      <motion.article
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.35 }}
        className="group relative flex flex-col overflow-hidden rounded-2xl border border-border bg-surface shadow-soft transition-all duration-300 hover:-translate-y-1.5 hover:border-primary/50 hover:shadow-lift"
      >
        {/* Product Image Stage */}
        <div className="relative h-48 sm:h-52 overflow-hidden bg-slate-950">
          <img
            src={product.image}
            alt={product.name}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none" />

          {/* Category & Badge */}
          <div className="absolute left-3 top-3 flex flex-wrap gap-1.5">
            <span className="rounded-full bg-slate-900/80 backdrop-blur-md px-2.5 py-0.5 text-[0.7rem] font-bold text-white border border-white/10">
              {product.category}
            </span>
            {product.badge && (
              <span className="rounded-full bg-primary px-2.5 py-0.5 text-[0.7rem] font-bold text-primary-foreground shadow-sm">
                {product.badge}
              </span>
            )}
          </div>

          {/* Turnaround Pill */}
          <div className="absolute bottom-2.5 left-3 right-3 flex items-center justify-between text-[0.72rem] text-white">
            <span className="flex items-center gap-1 rounded-md bg-black/60 backdrop-blur-md px-2 py-0.5">
              <Clock className="h-3 w-3 text-sky-400" />
              {product.turnaround.split("(")[0].trim()}
            </span>
            <span className="flex items-center gap-1 rounded-md bg-black/60 backdrop-blur-md px-2 py-0.5">
              <Shield className="h-3 w-3 text-emerald-400" />
              {product.warranty}
            </span>
          </div>
        </div>

        {/* Content Body */}
        <div className="flex flex-1 flex-col p-5">
          <h3 className="font-display text-lg font-bold text-ink leading-snug line-clamp-2 group-hover:text-primary transition-colors">
            {product.name}
          </h3>

          <p className="mt-2 text-xs sm:text-sm text-muted line-clamp-2 leading-relaxed">
            {product.shortDescription}
          </p>

          {/* Specs / Features preview */}
          <div className="mt-3 space-y-1">
            {product.features.slice(0, 2).map((feat) => (
              <p key={feat} className="flex items-center gap-1.5 text-[0.75rem] text-muted truncate">
                <ChevronRight className="h-3 w-3 text-primary shrink-0" />
                <span className="truncate">{feat}</span>
              </p>
            ))}
          </div>

          {/* Pricing & Actions */}
          <div className="mt-auto pt-4 border-t border-border flex items-end justify-between gap-3">
            <div>
              <div className="flex items-baseline gap-1.5">
                <span className="font-display text-xl font-extrabold text-primary">
                  {product.price}
                </span>
                {product.originalPrice && (
                  <span className="text-xs text-muted line-through font-medium">
                    {product.originalPrice}
                  </span>
                )}
              </div>
              {product.priceUnit && (
                <span className="text-[0.7rem] text-muted block">{product.priceUnit}</span>
              )}
            </div>

            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => setOpen(true)}
                className="rounded-xl border border-border bg-paper px-3 py-1.5 text-xs font-bold text-ink transition hover:border-primary hover:text-primary"
              >
                Details
              </button>
              <a
                href={getProductWhatsAppUrl(product)}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1 rounded-xl bg-[#25D366] px-3 py-1.5 text-xs font-bold text-white shadow-sm transition hover:bg-[#22c55e]"
                title="Inquire on WhatsApp"
              >
                <MessageCircle className="h-3.5 w-3.5" />
                <span>WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      </motion.article>

      <AnimatePresence>
        {open && <ProductModal product={product} onClose={() => setOpen(false)} />}
      </AnimatePresence>
    </>
  );
}

export function ProductsSection() {
  const [products, setProducts] = React.useState<Product[]>(shopData.products);
  const [categories, setCategories] = React.useState<string[]>(shopData.categories);
  const [activeCategory, setActiveCategory] = React.useState("All");
  const [searchFilter, setSearchFilter] = React.useState("");

  // Sync with /api/products so newly added products show up immediately
  React.useEffect(() => {
    fetch("/api/products")
      .then((res) => res.json())
      .then((data) => {
        if (data.ok && Array.isArray(data.products)) {
          setProducts(data.products);
          if (Array.isArray(data.categories)) {
            setCategories(data.categories);
          }
        }
      })
      .catch(() => {});
  }, []);

  const filtered = React.useMemo(() => {
    return products.filter((p) => {
      const matchCat = activeCategory === "All" || p.category === activeCategory;
      const matchSearch =
        !searchFilter ||
        p.name.toLowerCase().includes(searchFilter.toLowerCase()) ||
        p.shortDescription.toLowerCase().includes(searchFilter.toLowerCase());
      return matchCat && matchSearch;
    });
  }, [products, activeCategory, searchFilter]);

  return (
    <section id="products" className="py-20 lg:py-28 bg-paper">
      <Container>
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-primary/30 bg-primary/10 px-4 py-1 text-xs font-bold uppercase tracking-widest text-primary">
            <Sparkles className="h-3.5 w-3.5" />
            Verified Hardware Catalog
          </span>
          <h2 className="mt-3 font-display text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-ink">
            Computers, Laptops & <span className="text-primary">IT Services</span>
          </h2>
          <p className="mt-3 text-sm sm:text-base text-muted">
            All laptops pass a rigorous 28-point inspection. All chip-level repairs include a 90-day shop warranty. Upfront transparent pricing with no hidden charges.
          </p>
        </div>

        {/* Filter & Search Bar */}
        <div className="mb-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
          {/* Category Filter Pills */}
          <div className="flex flex-wrap items-center gap-1.5 sm:gap-2" role="tablist" aria-label="Filter products">
            {categories.map((cat) => {
              const count = cat === "All" ? products.length : products.filter((p) => p.category === cat).length;
              return (
                <button
                  key={cat}
                  role="tab"
                  aria-selected={activeCategory === cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs sm:text-sm font-semibold transition-all ${
                    activeCategory === cat
                      ? "bg-primary text-primary-foreground shadow-md shadow-primary/20 ring-1 ring-primary/40"
                      : "border border-border bg-surface text-muted hover:border-primary/40 hover:text-ink"
                  }`}
                >
                  <span>{cat}</span>
                  <span className={`text-[0.68rem] px-1.5 py-0.2 rounded-full ${activeCategory === cat ? "bg-white/20 text-white" : "bg-paper text-muted"}`}>
                    {count}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Right actions: Search + Add Product */}
          <div className="flex items-center gap-2.5 w-full md:w-auto">
            <div className="relative flex-1 md:w-60 shrink-0">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted" />
              <input
                type="text"
                value={searchFilter}
                onChange={(e) => setSearchFilter(e.target.value)}
                placeholder="Filter by keyword..."
                className="w-full rounded-full border border-border bg-surface pl-9 pr-8 py-1.5 text-xs text-ink placeholder:text-muted focus:border-primary focus:outline-none"
              />
              {searchFilter && (
                <button
                  type="button"
                  onClick={() => setSearchFilter("")}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted hover:text-ink"
                  aria-label="Clear filter"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </div>

            <a
              href="/admin/add-product"
              className="inline-flex items-center gap-1.5 rounded-full bg-primary/10 border border-primary/30 px-3.5 py-1.5 text-xs font-bold text-primary transition hover:bg-primary hover:text-primary-foreground shadow-sm shrink-0"
              title="Add a new product to your catalog"
            >
              <Plus className="h-3.5 w-3.5" />
              <span>Add Product</span>
            </a>
          </div>
        </div>

        {/* Product Cards Grid */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="py-16 text-center text-muted border border-dashed border-border rounded-2xl bg-surface">
            <p className="text-base font-semibold text-ink">No items match your criteria.</p>
            <p className="mt-1 text-xs">Try selecting &quot;All&quot; or clearing your search filter.</p>
            <button
              onClick={() => {
                setActiveCategory("All");
                setSearchFilter("");
              }}
              className="mt-4 rounded-full bg-primary px-4 py-2 text-xs font-bold text-primary-foreground"
            >
              Reset Filters
            </button>
          </div>
        )}
      </Container>
    </section>
  );
}
