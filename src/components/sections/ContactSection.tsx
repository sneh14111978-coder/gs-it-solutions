"use client";

import * as React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { shopData } from "@/lib/shopData";
import { leadSchema, type LeadValues } from "@/lib/lead-schema";
import { Container } from "@/components/ui/Container";
import { Turnstile } from "@/components/Turnstile";
import {
  Phone,
  MessageCircle,
  Mail,
  MapPin,
  Clock,
  ExternalLink,
  Send,
  Loader2,
  CheckCircle2,
  Sparkles,
  AlertCircle,
} from "lucide-react";
import { motion } from "framer-motion";

export function ContactSection() {
  const { shop } = shopData;
  const [status, setStatus] = React.useState<"idle" | "submitting" | "success" | "error">("idle");
  const [waUrl, setWaUrl] = React.useState<string | null>(null);
  const [turnstileToken, setTurnstileToken] = React.useState<string | null>(null);
  const [resetKey, setResetKey] = React.useState(0);
  const [tokenError, setTokenError] = React.useState(false);
  const needsToken = Boolean(process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY);

  const {
    register,
    handleSubmit,
    watch,
    reset,
    formState: { errors },
  } = useForm<LeadValues>({
    resolver: zodResolver(leadSchema),
    defaultValues: {
      intent: "demo",
      name: "",
      email: "",
      message: "",
      consent: true,
      website: "",
    },
  });

  const intent = watch("intent");

  const onSubmit = async (values: LeadValues) => {
    if (needsToken && !turnstileToken) {
      setTokenError(true);
      return;
    }
    setTokenError(false);
    setStatus("submitting");

    try {
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...values,
          turnstileToken: turnstileToken ?? undefined,
        }),
      });

      if (!res.ok) throw new Error(String(res.status));
      const data = (await res.json()) as { delivered?: boolean };
      const text = `Hello ${shop.name}, I am ${values.name} (${values.email}).\n${values.message ?? ""}`;
      setWaUrl(data.delivered === false ? `https://wa.me/${shop.whatsappNumber}?text=${encodeURIComponent(text)}` : null);
      setStatus("success");
      reset();
    } catch {
      setStatus("error");
      setResetKey((k) => k + 1);
    }
  };

  return (
    <section id="contact" className="py-20 lg:py-28 bg-paper">
      <Container>
        {/* Section Heading */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-primary/30 bg-primary/10 px-4 py-1 text-xs font-bold uppercase tracking-widest text-primary">
            <Sparkles className="h-3.5 w-3.5" />
            Direct Communication
          </span>
          <h2 className="mt-3 font-display text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-ink">
            Visit, Call, or <span className="text-primary">Message Us</span>
          </h2>
          <p className="mt-3 text-sm sm:text-base text-muted">
            Visit our shop opposite Astmangal Mahadev Mandir on Science City Road, or send an inquiry below. We respond swiftly during shop hours.
          </p>
        </div>

        <div className="grid gap-10 lg:grid-cols-12">
          {/* Left Column: Direct Contact Channels & Map */}
          <div className="lg:col-span-5 space-y-4">
            {/* Instant WhatsApp Priority Card */}
            <a
              href={shop.social.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              id="contact-whatsapp-btn"
              className="flex items-center gap-4 rounded-3xl bg-[#25D366] p-5 text-white shadow-soft transition-all duration-300 hover:bg-[#22c55e] hover:shadow-lift hover:-translate-y-0.5 group"
            >
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white/20 transition-transform group-hover:scale-105">
                <MessageCircle className="h-6 w-6" />
              </div>
              <div className="min-w-0 flex-1">
                <span className="text-[0.7rem] uppercase font-bold tracking-wider opacity-90 block">
                  Instant Reply · WhatsApp
                </span>
                <span className="text-lg sm:text-xl font-black font-display tracking-tight">
                  {shop.whatsappDisplay}
                </span>
              </div>
              <span className="text-xs bg-white/25 px-2.5 py-1 rounded-full font-bold">Chat Now</span>
            </a>

            {/* Direct Phone Call Card */}
            <a
              href={`tel:${shop.phoneRaw}`}
              id="contact-call-btn"
              className="flex items-center gap-4 rounded-3xl border border-border bg-surface p-5 transition-all duration-300 hover:border-primary/50 hover:shadow-soft hover:-translate-y-0.5 group"
            >
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-primary/10 text-primary transition-transform group-hover:scale-105">
                <Phone className="h-6 w-6" />
              </div>
              <div className="min-w-0 flex-1">
                <span className="text-[0.7rem] uppercase font-bold tracking-wider text-muted block">
                  Direct Call (10 AM – 8 PM)
                </span>
                <span className="text-lg sm:text-xl font-black font-display text-ink group-hover:text-primary transition-colors">
                  {shop.phoneDisplay}
                </span>
              </div>
              <span className="text-xs border border-border px-2.5 py-1 rounded-full font-semibold text-muted">Call</span>
            </a>

            {/* Email Card */}
            <a
              href={`mailto:${shop.email}`}
              className="flex items-center gap-4 rounded-3xl border border-border bg-surface p-5 transition-all duration-300 hover:border-primary/50 hover:shadow-soft hover:-translate-y-0.5"
            >
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                <Mail className="h-6 w-6" />
              </div>
              <div className="min-w-0 flex-1">
                <span className="text-[0.7rem] uppercase font-bold tracking-wider text-muted block">
                  Official Email
                </span>
                <span className="text-sm sm:text-base font-bold text-ink truncate block">
                  {shop.email}
                </span>
              </div>
            </a>

            {/* Shop Address Card */}
            <a
              href={shop.social.googleMaps}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-start gap-4 rounded-3xl border border-border bg-surface p-5 transition-all duration-300 hover:border-primary/50 hover:shadow-soft hover:-translate-y-0.5 group"
            >
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-red-500/10 text-red-500 mt-0.5">
                <MapPin className="h-6 w-6" />
              </div>
              <div>
                <span className="text-[0.7rem] uppercase font-bold tracking-wider text-muted block">
                  Physical Storefront
                </span>
                <p className="mt-0.5 text-xs sm:text-sm font-bold text-ink leading-snug">
                  {shop.fullAddress || `${shop.address}, ${shop.city} – ${shop.pincode}`}
                </p>
                <span className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-primary group-hover:underline">
                  Directions on Google Maps <ExternalLink className="h-3 w-3" />
                </span>
              </div>
            </a>

            {/* Business Hours Card */}
            <div className="flex items-start gap-4 rounded-3xl border border-border bg-surface p-5">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-amber-400/15 text-amber-600 dark:text-amber-400 mt-0.5">
                <Clock className="h-6 w-6" />
              </div>
              <div>
                <span className="text-[0.7rem] uppercase font-bold tracking-wider text-muted block">
                  Operating Hours
                </span>
                <p className="mt-0.5 text-sm font-bold text-ink">{shop.hours.weekdays}</p>
                <p className="text-xs text-muted">{shop.hours.sunday}</p>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Lead / Inquiry Form & Google Map */}
          <div className="lg:col-span-7 flex flex-col gap-6">
            {/* Form Container */}
            <div className="rounded-3xl border border-border bg-surface p-6 sm:p-8 shadow-soft">
              <div className="border-b border-border pb-4 mb-6">
                <h3 className="font-display text-xl sm:text-2xl font-black text-ink">
                  Send an Inquiry or Service Request
                </h3>
                <p className="mt-1 text-xs sm:text-sm text-muted">
                  Fill in your requirements. Our hardware technicians will get back to you promptly.
                </p>
              </div>

              {status === "success" ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="py-10 text-center"
                >
                  <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-500 mb-4">
                    <CheckCircle2 className="h-8 w-8" />
                  </div>
                  <h4 className="font-display text-2xl font-bold text-ink">{waUrl ? "One More Step" : "Inquiry Received!"}</h4>
                  <p className="mt-2 text-sm text-muted max-w-md mx-auto">
                    {waUrl
                      ? "Tap the button below and press send in WhatsApp so that we receive your message."
                      : "Thank you. We have received your message and will contact you via WhatsApp or phone shortly."}
                  </p>
                  {waUrl && (
                    <a
                      href={waUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-6 mr-3 inline-block rounded-xl bg-[#25D366] px-5 py-2 text-xs font-bold text-white"
                    >
                      Send on WhatsApp
                    </a>
                  )}
                  <button
                    type="button"
                    onClick={() => setStatus("idle")}
                    className="mt-6 rounded-xl bg-primary px-5 py-2 text-xs font-bold text-primary-foreground transition hover:bg-primary/90"
                  >
                    Send Another Message
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-4">
                  {/* Honeypot field */}
                  <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
                    <label>
                      Website
                      <input type="text" tabIndex={-1} autoComplete="off" {...register("website")} />
                    </label>
                  </div>

                  {/* Intent Selection */}
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-muted mb-2">
                      Inquiry Category
                    </label>
                    <div className="grid grid-cols-2 gap-2" role="radiogroup">
                      <label
                        className={`flex cursor-pointer items-center justify-center rounded-xl border p-2.5 text-xs font-bold transition text-center ${
                          intent === "demo"
                            ? "border-primary bg-primary/10 text-primary ring-1 ring-primary/30"
                            : "border-border bg-paper text-muted hover:border-primary/40 hover:text-ink"
                        }`}
                      >
                        <input type="radio" value="demo" className="sr-only" {...register("intent")} />
                        <span>Repair / Hardware Purchase</span>
                      </label>
                      <label
                        className={`flex cursor-pointer items-center justify-center rounded-xl border p-2.5 text-xs font-bold transition text-center ${
                          intent === "partner"
                            ? "border-primary bg-primary/10 text-primary ring-1 ring-primary/30"
                            : "border-border bg-paper text-muted hover:border-primary/40 hover:text-ink"
                        }`}
                      >
                        <input type="radio" value="partner" className="sr-only" {...register("intent")} />
                        <span>Corporate AMC / CCTV Setup</span>
                      </label>
                    </div>
                  </div>

                  {/* Name & Email Grid */}
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="contact-name" className="block text-xs font-bold uppercase tracking-wider text-muted mb-1.5">
                        Your Name *
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        placeholder="e.g. Rahul Patel"
                        className="w-full rounded-xl border border-border bg-paper px-4 py-2.5 text-sm text-ink placeholder:text-muted focus:border-primary focus:outline-none"
                        {...register("name")}
                      />
                      {errors.name && (
                        <p className="mt-1 text-xs text-danger font-medium">{errors.name.message}</p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="contact-email" className="block text-xs font-bold uppercase tracking-wider text-muted mb-1.5">
                        Your Email *
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        placeholder="e.g. rahul@example.com"
                        className="w-full rounded-xl border border-border bg-paper px-4 py-2.5 text-sm text-ink placeholder:text-muted focus:border-primary focus:outline-none"
                        {...register("email")}
                      />
                      {errors.email && (
                        <p className="mt-1 text-xs text-danger font-medium">{errors.email.message}</p>
                      )}
                    </div>
                  </div>

                  {/* Message Field */}
                  <div>
                    <label htmlFor="contact-message" className="block text-xs font-bold uppercase tracking-wider text-muted mb-1.5">
                      Your Message / Problem Description *
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      placeholder="e.g. Laptop screen is flickering / need 512GB SSD upgrade quote for Dell Latitude..."
                      className="w-full rounded-xl border border-border bg-paper px-4 py-2.5 text-sm text-ink placeholder:text-muted focus:border-primary focus:outline-none resize-y"
                      {...register("message")}
                    />
                    {errors.message && (
                      <p className="mt-1 text-xs text-danger font-medium">{errors.message.message}</p>
                    )}
                  </div>

                  {/* Consent checkbox */}
                  <label className="flex items-start gap-2.5 cursor-pointer pt-1">
                    <input
                      type="checkbox"
                      className="mt-1 h-4 w-4 rounded border-border accent-primary shrink-0"
                      {...register("consent")}
                    />
                    <span className="text-xs text-muted">
                      I agree to be contacted by GS IT SOLUTIONS regarding this service inquiry.
                    </span>
                  </label>
                  {errors.consent && (
                    <p className="text-xs text-danger font-medium">{errors.consent.message}</p>
                  )}

                  {/* Turnstile / Bot Protection */}
                  <Turnstile
                    onToken={(t) => {
                      setTurnstileToken(t);
                      if (t) setTokenError(false);
                    }}
                    resetKey={resetKey}
                  />

                  {tokenError && (
                    <p className="text-xs text-danger flex items-center gap-1">
                      <AlertCircle className="h-3.5 w-3.5" /> Please complete the security verification before submitting.
                    </p>
                  )}

                  {status === "error" && (
                    <p className="text-xs text-danger flex items-center gap-1">
                      <AlertCircle className="h-3.5 w-3.5" /> Could not send message. Please try again or WhatsApp us directly.
                    </p>
                  )}

                  {/* Submit Button */}
                  <div className="pt-2">
                    <button
                      type="submit"
                      disabled={status === "submitting"}
                      className="flex w-full items-center justify-center gap-2 rounded-xl bg-primary py-3.5 text-sm font-bold text-primary-foreground shadow-md shadow-sky-500/20 transition hover:bg-sky-500 disabled:opacity-60"
                    >
                      {status === "submitting" ? (
                        <>
                          <Loader2 className="h-4 w-4 animate-spin" />
                          <span>Sending Inquiry...</span>
                        </>
                      ) : (
                        <>
                          <Send className="h-4 w-4" />
                          <span>Send Inquiry</span>
                        </>
                      )}
                    </button>
                  </div>
                </form>
              )}
            </div>

            {/* Google Maps Embed Stage */}
            <div className="overflow-hidden rounded-3xl border border-border bg-slate-900 shadow-soft relative min-h-[280px]">
              <iframe
                title="GS IT SOLUTIONS location on Google Maps"
                loading="lazy"
                allowFullScreen
                referrerPolicy="no-referrer-when-downgrade"
                className="h-full min-h-[280px] w-full border-0"
                src={`https://maps.google.com/maps?q=${encodeURIComponent(shop.mapEmbedQuery)}&t=&z=16&ie=UTF8&iwloc=&output=embed`}
              />
              <a
                href={shop.social.googleMaps}
                target="_blank"
                rel="noopener noreferrer"
                className="absolute bottom-3 right-3 flex items-center gap-1.5 rounded-full bg-slate-950/90 backdrop-blur-md border border-white/20 px-3.5 py-1.5 text-xs font-bold text-white shadow-lg transition hover:bg-primary"
              >
                <ExternalLink className="h-3.5 w-3.5" />
                <span>Open in Google Maps</span>
              </a>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
