"use client";

import * as React from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { Search, X, MessageCircle, ArrowRight, Tag, Shield, Clock } from "lucide-react";
import { shopData, getProductWhatsAppUrl, type Product } from "@/lib/shopData";

interface ProductSearchModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function ProductSearchModal({ open, onOpenChange }: ProductSearchModalProps) {
  const [query, setQuery] = React.useState("");
  const inputRef = React.useRef<HTMLInputElement>(null);
  const [products, setProducts] = React.useState<Product[]>(shopData.products);

  // Sync products when modal opens
  React.useEffect(() => {
    if (open) {
      fetch("/api/products")
        .then((res) => res.json())
        .then((data) => {
          if (data.ok && Array.isArray(data.products)) {
            setProducts(data.products);
          }
        })
        .catch(() => {});
    }
  }, [open]);

  // Focus input when modal opens
  React.useEffect(() => {
    if (open) {
      setTimeout(() => inputRef.current?.focus(), 50);
    } else {
      setQuery("");
    }
  }, [open]);

  // Global Ctrl+K / Cmd+K shortcut
  React.useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        onOpenChange(!open);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [open, onOpenChange]);

  const filteredProducts = React.useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return products.slice(0, 5); // show featured by default

    return products.filter((p) => {
      const matchName = p.name.toLowerCase().includes(q);
      const matchCat = p.category.toLowerCase().includes(q);
      const matchDesc = p.shortDescription.toLowerCase().includes(q) || p.fullDescription.toLowerCase().includes(q);
      const matchFeatures = p.features.some((f) => f.toLowerCase().includes(q));
      const matchSpecs = p.specs.some((s) => s.value.toLowerCase().includes(q) || s.label.toLowerCase().includes(q));
      return matchName || matchCat || matchDesc || matchFeatures || matchSpecs;
    });
  }, [query, products]);

  const handleSelectProduct = (productId: string) => {
    onOpenChange(false);
    const el = document.getElementById("products");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-[70] bg-black/60 backdrop-blur-md animate-[fade-in_0.15s_ease-out]" />
        <Dialog.Content className="fixed left-1/2 top-20 z-[75] w-[92vw] max-w-2xl -translate-x-1/2 overflow-hidden rounded-2xl border border-border bg-surface shadow-2xl animate-[fade-in_0.2s_ease-out] focus:outline-none">
          <Dialog.Title className="sr-only">Search GS IT Solutions Products & Services</Dialog.Title>
          <Dialog.Description className="sr-only">
            Search laptops, gaming PCs, chip-level repairs, CCTV, and accessories
          </Dialog.Description>

          {/* Search Input Bar */}
          <div className="relative flex items-center border-b border-border px-4 py-3.5">
            <Search className="h-5 w-5 text-muted shrink-0" aria-hidden="true" />
            <input
              ref={inputRef}
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search laptops, repairs, CCTV, SSDs, RAM..."
              className="w-full bg-transparent px-3 py-1 text-base text-ink placeholder:text-muted focus:outline-none"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery("")}
                className="rounded-full p-1 text-muted hover:text-ink transition mr-2"
                aria-label="Clear search"
              >
                <X className="h-4 w-4" />
              </button>
            )}
            <Dialog.Close className="rounded-lg p-1 text-muted hover:bg-paper hover:text-ink transition" aria-label="Close search">
              <span className="hidden sm:inline-block rounded border border-border px-1.5 py-0.5 text-[0.7rem] font-medium text-muted">
                ESC
              </span>
              <X className="h-5 w-5 sm:hidden" />
            </Dialog.Close>
          </div>

          {/* Search Results list */}
          <div className="max-h-[60vh] overflow-y-auto p-3 divide-y divide-border/60">
            {filteredProducts.length > 0 ? (
              <div className="space-y-2">
                <div className="flex items-center justify-between px-2 py-1 text-xs font-semibold text-muted">
                  <span>{query ? `Found ${filteredProducts.length} result(s)` : "Featured Products & Services"}</span>
                  <span className="text-[0.7rem]">Press ESC to close</span>
                </div>
                {filteredProducts.map((p) => (
                  <div
                    key={p.id}
                    className="group flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-xl p-3 transition hover:bg-paper"
                  >
                    <div className="flex items-start gap-3 min-w-0">
                      <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-lg bg-slate-900 border border-border">
                        <img src={p.image} alt={p.name} className="h-full w-full object-cover" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-2">
                          <span className="rounded bg-primary/10 px-1.5 py-0.5 text-[0.68rem] font-semibold text-primary">
                            {p.category}
                          </span>
                          {p.badge && (
                            <span className="rounded bg-amber-500/15 px-1.5 py-0.5 text-[0.68rem] font-bold text-amber-600 dark:text-amber-400">
                              {p.badge}
                            </span>
                          )}
                        </div>
                        <h4 className="mt-1 text-sm font-bold text-ink line-clamp-1 group-hover:text-primary transition-colors">
                          {p.name}
                        </h4>
                        <p className="text-xs text-muted line-clamp-1">{p.shortDescription}</p>
                      </div>
                    </div>

                    <div className="flex items-center justify-between sm:justify-end gap-2.5 shrink-0 pl-16 sm:pl-0">
                      <div className="text-right">
                        <span className="font-display text-sm font-bold text-primary">{p.price}</span>
                        {p.originalPrice && (
                          <span className="ml-1 text-xs text-muted line-through">{p.originalPrice}</span>
                        )}
                      </div>
                      <a
                        href={getProductWhatsAppUrl(p)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 rounded-lg bg-[#25D366] px-2.5 py-1.5 text-xs font-bold text-white shadow-sm hover:bg-[#22c55e] transition"
                        title="Inquire on WhatsApp"
                      >
                        <MessageCircle className="h-3.5 w-3.5" />
                        Inquire
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="py-12 text-center text-muted">
                <Search className="mx-auto h-8 w-8 text-muted/50 mb-2" />
                <p className="font-semibold text-ink">No products found matching &ldquo;{query}&rdquo;</p>
                <p className="mt-1 text-xs">Try searching for &quot;laptop&quot;, &quot;repair&quot;, &quot;screen&quot;, &quot;CCTV&quot;, or &quot;gaming&quot;.</p>
              </div>
            )}
          </div>

          {/* Quick Footer in Modal */}
          <div className="flex items-center justify-between border-t border-border bg-paper/60 px-4 py-2.5 text-xs text-muted">
            <span className="flex items-center gap-1">
              <Shield className="h-3.5 w-3.5 text-primary" /> Genuine Parts & Shop Warranty
            </span>
            <span className="flex items-center gap-1">
              <Clock className="h-3.5 w-3.5 text-primary" /> Same-Day Turnaround Available
            </span>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}

