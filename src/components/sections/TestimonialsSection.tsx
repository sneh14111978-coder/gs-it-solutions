"use client";

import * as React from "react";
import { shopData, type Testimonial } from "@/lib/shopData";
import { Container } from "@/components/ui/Container";
import { Star, Quote, CheckCircle, ExternalLink, Sparkles, Send } from "lucide-react";
import { motion } from "framer-motion";

const serviceOptions = [
  "Laptop & Computer Repair",
  "Refurbished Business Laptop",
  "Custom Gaming / Office PC",
  "Prama & CP Plus CCTV",
  "Printer Sales & Repair",
  "Video Door Phone (VDP)",
  "Biometric Attendance Machine",
  "Automated Boom Barrier",
  "Data Recovery",
  "SSD / RAM Upgrade",
];

export function TestimonialsSection() {
  const { testimonials: initialTestimonials, shop } = shopData;
  const [reviews, setReviews] = React.useState<Testimonial[]>(initialTestimonials);
  const [avgRating, setAvgRating] = React.useState<number>(shop.rating);
  const [totalCount, setTotalCount] = React.useState<number>(shop.reviewCount);

  const [showForm, setShowForm] = React.useState(false);
  const [name, setName] = React.useState("");
  const [location, setLocation] = React.useState("");
  const [service, setService] = React.useState(serviceOptions[0]);
  const [rating, setRating] = React.useState(5);
  const [hoverRating, setHoverRating] = React.useState<number | null>(null);
  const [quote, setQuote] = React.useState("");
  const [submitting, setSubmitting] = React.useState(false);
  const [feedback, setFeedback] = React.useState<{ type: "ok" | "err"; text: string } | null>(null);

  React.useEffect(() => {
    fetch("/api/reviews")
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => {
        if (d?.testimonials) setReviews(d.testimonials);
        if (typeof d?.rating === "number") setAvgRating(d.rating);
        if (typeof d?.reviewCount === "number") setTotalCount(d.reviewCount);
      })
      .catch(() => {});
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFeedback(null);
    setSubmitting(true);
    try {
      const res = await fetch("/api/reviews", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, location, service, rating, quote }),
      });
      const data = await res.json();
      if (!res.ok) {
        setFeedback({ type: "err", text: data.error || "Could not submit review." });
      } else {
        setReviews(data.testimonials);
        setAvgRating(data.rating);
        setTotalCount(data.reviewCount);
        setName("");
        setLocation("");
        setQuote("");
        setRating(5);
        setFeedback({ type: "ok", text: "Thank you! Your review has been published." });
        setShowForm(false);
      }
    } catch {
      setFeedback({ type: "err", text: "Network error. Please try again." });
    } finally {
      setSubmitting(false);
    }
  };

  const activeStars = hoverRating ?? rating;

  return (
    <section id="testimonials" className="py-20 lg:py-28 bg-paper">
      <Container>
        {/* Section Heading */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-primary/30 bg-primary/10 px-4 py-1 text-xs font-bold uppercase tracking-widest text-primary">
            <Sparkles className="h-3.5 w-3.5" />
            Google Reviews &amp; Customer Ratings
          </span>
          <h2 className="mt-3 font-display text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-ink">
            Trusted by <span className="text-primary">Ahmedabad</span>
          </h2>
          <div className="mt-4 flex flex-wrap items-center justify-center gap-2.5 text-sm">
            <div className="flex text-amber-400" aria-hidden="true">
              {[1, 2, 3, 4, 5].map((i) => (
                <Star key={i} className="h-4 w-4 fill-amber-400" />
              ))}
            </div>
            <span className="font-display font-extrabold text-ink">{avgRating} / 5.0</span>
            <span className="text-muted">
              {totalCount > 0
                ? `from ${totalCount} Customer Review${totalCount === 1 ? "" : "s"}`
                : "Verified on Google Reviews"}
            </span>
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <a
              href={shop.social.googleMaps}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-5 py-2.5 text-xs sm:text-sm font-bold text-ink transition hover:border-primary hover:text-primary"
            >
              <span>View on Google</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>

          {feedback && (
            <p
              className={`mt-4 text-xs sm:text-sm font-semibold ${
                feedback.type === "ok" ? "text-emerald-400" : "text-red-400"
              }`}
            >
              {feedback.text}
            </p>
          )}
        </div>

        {/* Interactive Customer Review Form */}
        {showForm && (
          <form
            onSubmit={handleSubmit}
            className="mx-auto mb-12 max-w-2xl rounded-3xl border border-primary/30 bg-surface p-6 sm:p-8 shadow-soft space-y-4"
          >
            <h3 className="font-display text-xl font-bold text-ink">
              Share Your Experience with GS IT Solutions
            </h3>

            {/* Star Rating Picker */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-muted mb-2">
                Your Rating
              </label>
              <div className="flex items-center gap-1.5">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    type="button"
                    onClick={() => setRating(star)}
                    onMouseEnter={() => setHoverRating(star)}
                    onMouseLeave={() => setHoverRating(null)}
                    aria-label={`Rate ${star} stars`}
                    className="p-1 transition-transform hover:scale-110"
                  >
                    <Star
                      className={`h-7 w-7 ${
                        star <= activeStars
                          ? "fill-amber-400 text-amber-400"
                          : "text-muted/40"
                      }`}
                    />
                  </button>
                ))}
                <span className="ml-2 text-xs font-bold text-ink">{activeStars} / 5 Stars</span>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="review-name" className="block text-xs font-semibold text-muted mb-1">
                  Your Name *
                </label>
                <input
                  id="review-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Rajesh Patel"
                  className="w-full rounded-xl border border-border bg-paper px-3.5 py-2.5 text-sm text-ink placeholder:text-muted focus:border-primary focus:outline-none"
                />
              </div>
              <div>
                <label htmlFor="review-location" className="block text-xs font-semibold text-muted mb-1">
                  Area / City
                </label>
                <input
                  id="review-location"
                  type="text"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  placeholder="Science City, Ahmedabad"
                  className="w-full rounded-xl border border-border bg-paper px-3.5 py-2.5 text-sm text-ink placeholder:text-muted focus:border-primary focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label htmlFor="review-service" className="block text-xs font-semibold text-muted mb-1">
                Product / Service Used
              </label>
              <select
                id="review-service"
                value={service}
                onChange={(e) => setService(e.target.value)}
                className="w-full rounded-xl border border-border bg-paper px-3.5 py-2.5 text-sm text-ink focus:border-primary focus:outline-none"
              >
                {serviceOptions.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="review-quote" className="block text-xs font-semibold text-muted mb-1">
                Your Review *
              </label>
              <textarea
                id="review-quote"
                required
                rows={3}
                value={quote}
                onChange={(e) => setQuote(e.target.value)}
                placeholder="Tell others about your experience with our hardware or service..."
                className="w-full rounded-xl border border-border bg-paper px-3.5 py-2.5 text-sm text-ink placeholder:text-muted focus:border-primary focus:outline-none"
              />
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="inline-flex items-center gap-2 rounded-xl bg-primary px-6 py-2.5 text-sm font-bold text-primary-foreground transition hover:bg-sky-500 disabled:opacity-60"
            >
              <Send className="h-4 w-4" />
              <span>{submitting ? "Submitting..." : "Publish Review"}</span>
            </button>
          </form>
        )}

        {/* Testimonials Cards Grid (Reviews) */}
        {reviews.length > 0 && (
        <div className="grid gap-6 md:grid-cols-2">
          {reviews.map((t, i) => (
            <motion.article
              key={`${t.name}-${i}`}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: Math.min(i, 4) * 0.08, duration: 0.35 }}
              className="relative flex flex-col justify-between overflow-hidden rounded-3xl border border-border bg-surface p-7 shadow-soft transition-all duration-300 hover:border-primary/40 hover:shadow-lift"
            >
              <Quote className="absolute right-6 top-6 h-10 w-10 text-primary/10 pointer-events-none" />

              <div>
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

                <p className="text-sm sm:text-base leading-relaxed text-ink/90 font-medium italic">
                  &ldquo;{t.quote}&rdquo;
                </p>
              </div>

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
        )}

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
            <span>Read All Reviews on Google ({avgRating} ★)</span>
            <ExternalLink className="h-3.5 w-3.5 text-muted" />
          </a>
        </div>
      </Container>
    </section>
  );
}
