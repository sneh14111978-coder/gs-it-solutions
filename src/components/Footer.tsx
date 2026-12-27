"use client";

import * as React from "react";
import { shopData } from "@/lib/shopData";
import { Logo } from "./Logo";
import { Container } from "./ui/Container";
import { useConsent } from "./consent/ConsentProvider";
import { Phone, MessageCircle, Mail, MapPin, Clock, Star, ShieldCheck, ArrowUpRight } from "lucide-react";

export function Footer() {
  const { openPreferences } = useConsent();
  const { shop } = shopData;
  const linkClass = "rounded-sm text-inverse-foreground/75 transition-colors hover:text-primary";

  const footerNav = [
    { label: "Home", href: "#hero" },
    { label: "Hardware Showcase", href: "#showcase" },
    { label: "Products Catalog", href: "#products" },
    { label: "Technical Services", href: "#products" },
    { label: "About GS IT", href: "#about" },
    { label: "FAQ", href: "#faq" },
    { label: "Contact Us", href: "#contact" },
  ];

  const serviceLinks = [
    "Certified Refurbished Laptops",
    "Motherboard Chip-Level Repair",
    "Screen & Display Replacement",
    "SSD & RAM Performance Upgrades",
    "Prama & CP Plus CCTV Surveillance",
    "Custom Gaming & Workstation Assembly",
    "Professional Cleanroom Data Recovery",
    "Corporate IT AMC Maintenance",
  ];

  return (
    <footer className="relative bg-inverse pb-12 pt-16 text-inverse-foreground md:pt-20 border-t border-inverse-foreground/10">
      <Container wide>
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Brand & Identity Column */}
          <div className="lg:col-span-4">
            <Logo className="text-inverse-foreground" large />
            <p className="mt-4 max-w-sm text-sm text-inverse-foreground/75 leading-relaxed">
              Ahmedabad&apos;s trusted center for high-performance certified laptops, chip-level motherboard restoration, custom PC assembly, CCTV surveillance systems, and genuine IT hardware. Serving Science City, Ahmedabad since {shop.yearEstablished}.
            </p>

            {/* Rating pill */}
            <div className="mt-5 flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-400/15 border border-amber-400/30 px-3 py-1 text-xs font-black text-amber-300">
                <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                {shop.rating} / 5.0 Google Rating
              </span>
              <a
                href={shop.social.googleMaps}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs text-inverse-foreground/60 hover:text-primary transition"
              >
                Verified Google Reviews
              </a>
            </div>

            {/* Social Links */}
            <div className="mt-6 flex items-center gap-3">
              <a
                href={shop.social.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="grid h-10 w-10 place-items-center rounded-full bg-[#25D366] text-white transition hover:scale-110 shadow-md"
              >
                <MessageCircle className="h-5 w-5" />
              </a>
              <a
                href={shop.social.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="grid h-10 w-10 place-items-center rounded-full border border-inverse-foreground/20 text-inverse-foreground/80 transition hover:border-primary hover:text-primary hover:scale-105"
              >
                <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24"><path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" /></svg>
              </a>
              <a
                href={shop.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="grid h-10 w-10 place-items-center rounded-full border border-inverse-foreground/20 text-inverse-foreground/80 transition hover:border-pink-500 hover:text-pink-400 hover:scale-105"
              >
                <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" /></svg>
              </a>
              <a
                href={shop.social.googleMaps}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Google Maps"
                className="grid h-10 w-10 place-items-center rounded-full border border-inverse-foreground/20 text-inverse-foreground/80 transition hover:border-red-400 hover:text-red-400 hover:scale-105"
              >
                <MapPin className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Quick Nav Column */}
          <nav aria-label="Footer navigation" className="lg:col-span-2">
            <h2 className="font-sans text-xs font-bold uppercase tracking-[0.14em] text-inverse-foreground/60">
              Navigation
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {footerNav.map((item) => (
                <li key={item.href}>
                  <a href={item.href} className={linkClass}>
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Services Column */}
          <div className="lg:col-span-3">
            <h2 className="font-sans text-xs font-bold uppercase tracking-[0.14em] text-inverse-foreground/60">
              Hardware & Services
            </h2>
            <ul className="mt-4 space-y-2.5 text-xs sm:text-sm text-inverse-foreground/75">
              {serviceLinks.map((s) => (
                <li key={s}>
                  <a href="#products" className={linkClass}>
                    {s}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Store Coordinates */}
          <div className="lg:col-span-3">
            <h2 className="font-sans text-xs font-bold uppercase tracking-[0.14em] text-inverse-foreground/60">
              Shop Coordinates
            </h2>
            <ul className="mt-4 space-y-3.5 text-xs sm:text-sm">
              <li>
                <a
                  href={`tel:${shop.phoneRaw}`}
                  className="flex items-start gap-2.5 text-inverse-foreground/80 transition hover:text-primary"
                >
                  <Phone className="mt-0.5 h-4 w-4 text-primary shrink-0" />
                  <span className="font-bold">{shop.phoneDisplay}</span>
                </a>
              </li>
              <li>
                <a
                  href={shop.social.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-2.5 text-inverse-foreground/80 transition hover:text-[#25D366]"
                >
                  <MessageCircle className="mt-0.5 h-4 w-4 text-[#25D366] shrink-0" />
                  <span className="font-bold">WhatsApp: {shop.whatsappDisplay}</span>
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${shop.email}`}
                  className="flex items-start gap-2.5 text-inverse-foreground/80 transition hover:text-primary"
                >
                  <Mail className="mt-0.5 h-4 w-4 text-primary shrink-0" />
                  <span>{shop.email}</span>
                </a>
              </li>
              <li>
                <a
                  href={shop.social.googleMaps}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-2.5 text-inverse-foreground/80 transition hover:text-primary group"
                >
                  <MapPin className="mt-0.5 h-4 w-4 text-red-400 shrink-0" />
                  <span className="leading-snug">
                    {shop.fullAddress || `${shop.address}, ${shop.city} – ${shop.pincode}`}
                  </span>
                </a>
              </li>
              <li>
                <div className="flex items-start gap-2.5 text-inverse-foreground/70">
                  <Clock className="mt-0.5 h-4 w-4 text-amber-400 shrink-0" />
                  <div>
                    <p className="font-medium">{shop.hours.weekdays}</p>
                    <p className="text-xs text-inverse-foreground/50">{shop.hours.sunday}</p>
                  </div>
                </div>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Strip */}
        <div className="mt-12 flex flex-col gap-3 border-t border-inverse-foreground/15 pt-6 text-xs text-inverse-foreground/60 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {shop.name} ({shop.legalName}). All rights reserved. Science City, Ahmedabad.
          </p>
          <div className="flex items-center gap-4">
            <a href="/privacy" className="hover:text-primary transition">
              Privacy Policy
            </a>
            <span>•</span>
            <a href="/terms" className="hover:text-primary transition">
              Terms of Service
            </a>
            <span>•</span>
            <button
              type="button"
              onClick={openPreferences}
              className="hover:text-primary transition text-left"
            >
              Cookie Settings
            </button>
          </div>
        </div>
      </Container>
    </footer>
  );
}
