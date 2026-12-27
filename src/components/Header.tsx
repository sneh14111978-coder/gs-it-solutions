"use client";

import * as React from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { Menu, X, Phone, MessageCircle, Search, ShieldCheck, Plus } from "lucide-react";
import { shopData } from "@/lib/shopData";
import { cn } from "@/lib/utils";
import { Logo } from "./Logo";
import { ThemeToggle } from "./ThemeToggle";
import { ProductSearchModal } from "./ProductSearchModal";

const navItems = [
  { label: "Home", href: "#intro" },
  { label: "Showcase", href: "#showcase" },
  { label: "Products & Services", href: "#products" },
  { label: "Videos", href: "#working-video" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

export function Header() {
  const [scrolled, setScrolled] = React.useState(false);
  const [open, setOpen] = React.useState(false);
  const [searchOpen, setSearchOpen] = React.useState(false);
  const { shop } = shopData;

  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-all duration-300 backdrop-blur-xl",
          scrolled
            ? "border-b border-white/25 bg-paper/45 backdrop-blur-2xl shadow-soft"
            : "border-b border-white/20 bg-white/10 dark:bg-slate-950/15 shadow-[0_4px_30px_rgba(0,0,0,0.08)]",
        )}
      >
        {/* Top subtle status bar */}
        <div className="hidden md:flex items-center justify-between border-b border-white/5 bg-slate-950/60 px-6 py-1 text-[0.72rem] text-slate-300">
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1.5 font-medium text-sky-400">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
              Open Mon-Sat: 10:00 AM – 8:00 PM
            </span>
            <span className="text-white/40">|</span>
            <span className="text-slate-300">Science City, Ahmedabad</span>
          </div>
          <div className="flex items-center gap-3">
            <span className="flex items-center gap-1 text-slate-300">
              <ShieldCheck className="h-3.5 w-3.5 text-sky-400" />
              90-Day Warranty on Chip-Level Repairs
            </span>
            <span className="text-white/40">|</span>
            <a
              href={`tel:${shop.phoneRaw}`}
              className="font-semibold text-sky-400 hover:text-sky-300 transition"
            >
              Direct Help: {shop.phoneDisplay}
            </a>
          </div>
        </div>

        <nav
          aria-label="Primary"
          className="mx-auto flex h-[var(--header-h)] w-full max-w-wide items-center justify-between gap-3 px-4 sm:px-8"
        >
          {/* Logo */}
          <a
            href="#intro"
            aria-label="GS IT SOLUTIONS home"
            className="rounded-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
          >
            <Logo />
          </a>

          {/* Desktop Nav Links */}
          <ul className="hidden items-center gap-1 lg:flex">
            {navItems.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className={cn(
                    "rounded-full px-3.5 py-1.5 text-[0.875rem] font-medium transition-colors hover:bg-primary/15 hover:text-primary",
                    scrolled ? "text-ink" : "text-white",
                  )}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>

          {/* Right Action Controls */}
          <div className="flex items-center gap-2">
            {/* Quick Search Button */}
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              className="flex items-center gap-2 rounded-full border border-border bg-surface/70 px-3 py-1.5 text-xs font-medium text-muted transition hover:border-primary hover:text-ink hover:shadow-sm"
              aria-label="Search products and services (Ctrl+K)"
            >
              <Search className="h-3.5 w-3.5 text-primary" />
              <span className="hidden sm:inline">Search...</span>
              <kbd className="hidden sm:inline-block rounded border border-border bg-paper px-1.5 py-0.5 text-[0.65rem] font-mono font-medium text-muted">
                ⌘K
              </kbd>
            </button>

            {/* Add Product Shortcut */}
            <a
              href="/admin/add-product"
              className="hidden md:inline-flex items-center gap-1 rounded-full border border-primary/30 bg-primary/10 px-3 py-1.5 text-xs font-bold text-primary transition hover:bg-primary hover:text-primary-foreground shadow-sm"
              title="Add a new product with image and details"
            >
              <Plus className="h-3.5 w-3.5" />
              <span>Add Product</span>
            </a>

            <ThemeToggle />

            {/* Call Now */}
            <a
              href={`tel:${shop.phoneRaw}`}
              id="header-call-btn"
              className="hidden items-center gap-1.5 rounded-full border border-border bg-surface/80 px-3.5 py-1.5 text-xs font-bold text-ink transition hover:border-primary hover:text-primary sm:flex"
            >
              <Phone className="h-3.5 w-3.5 text-primary" />
              <span>Call</span>
            </a>

            {/* WhatsApp CTA */}
            <a
              href={shop.social.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              id="header-whatsapp-btn"
              className="flex items-center gap-1.5 rounded-full bg-[#25D366] px-3.5 sm:px-4 py-1.5 text-xs font-bold text-white shadow-sm transition hover:bg-[#22c55e] hover:shadow-md"
            >
              <MessageCircle className="h-3.5 w-3.5" />
              <span className="hidden xs:inline">WhatsApp</span>
            </a>

            {/* Mobile hamburger */}
            <Dialog.Root open={open} onOpenChange={setOpen}>
              <Dialog.Trigger
                className="grid h-9 w-9 place-items-center rounded-full border border-border bg-surface/80 lg:hidden text-ink"
                aria-label="Open menu"
              >
                <Menu aria-hidden="true" className="h-4 w-4" />
              </Dialog.Trigger>
              <Dialog.Portal>
                <Dialog.Overlay className="fixed inset-0 z-[55] bg-black/60 backdrop-blur-sm animate-[fade-in_0.15s_ease-out]" />
                <Dialog.Content className="fixed inset-y-0 right-0 z-[60] flex w-full max-w-sm flex-col bg-paper px-6 py-6 shadow-2xl animate-[fade-in_0.2s_ease-out]">
                  <Dialog.Title className="sr-only">Mobile Navigation Menu</Dialog.Title>
                  <Dialog.Description className="sr-only">Site navigation links and contact shortcuts</Dialog.Description>

                  <div className="flex items-center justify-between pb-4 border-b border-border">
                    <Logo />
                    <Dialog.Close
                      className="grid h-9 w-9 place-items-center rounded-full border border-border text-ink hover:bg-surface transition"
                      aria-label="Close menu"
                    >
                      <X aria-hidden="true" className="h-4 w-4" />
                    </Dialog.Close>
                  </div>

                  {/* Search bar inside mobile drawer */}
                  <div className="mt-4">
                    <button
                      type="button"
                      onClick={() => {
                        setOpen(false);
                        setSearchOpen(true);
                      }}
                      className="flex w-full items-center justify-between rounded-xl border border-border bg-surface px-4 py-2.5 text-sm text-muted"
                    >
                      <span className="flex items-center gap-2">
                        <Search className="h-4 w-4 text-primary" />
                        Search laptops, repairs, CCTV...
                      </span>
                      <kbd className="rounded bg-paper px-1.5 py-0.5 text-xs">Search</kbd>
                    </button>
                  </div>

                  <ul className="mt-6 flex flex-1 flex-col gap-1 overflow-y-auto">
                    {navItems.map((item) => (
                      <li key={item.href}>
                        <a
                          href={item.href}
                          onClick={() => setOpen(false)}
                          className="flex items-center justify-between border-b border-border/50 py-3 text-lg font-bold text-ink transition hover:text-primary"
                        >
                          <span>{item.label}</span>
                          <span className="text-xs text-muted">→</span>
                        </a>
                      </li>
                    ))}
                    <li>
                      <a
                        href="/admin/add-product"
                        onClick={() => setOpen(false)}
                        className="flex items-center justify-between border-b border-border/50 py-3 text-lg font-bold text-primary transition hover:underline"
                      >
                        <span className="flex items-center gap-2">
                          <Plus className="h-5 w-5" />
                          Add New Product
                        </span>
                        <span className="text-xs text-primary">New</span>
                      </a>
                    </li>
                  </ul>

                  <div className="mt-auto flex flex-col gap-2.5 pt-4 border-t border-border">
                    <a
                      href={shop.social.whatsapp}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => setOpen(false)}
                      className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#25D366] py-3 text-sm font-bold text-white shadow-md hover:bg-[#22c55e] transition"
                    >
                      <MessageCircle className="h-4 w-4" />
                      Chat on WhatsApp
                    </a>
                    <a
                      href={`tel:${shop.phoneRaw}`}
                      onClick={() => setOpen(false)}
                      className="flex w-full items-center justify-center gap-2 rounded-xl border border-primary/40 bg-primary/5 py-3 text-sm font-bold text-primary hover:bg-primary/10 transition"
                    >
                      <Phone className="h-4 w-4" />
                      {shop.phoneDisplay}
                    </a>
                  </div>
                </Dialog.Content>
              </Dialog.Portal>
            </Dialog.Root>
          </div>
        </nav>
      </header>

      {/* Global Product Search Modal */}
      <ProductSearchModal open={searchOpen} onOpenChange={setSearchOpen} />
    </>
  );
}
