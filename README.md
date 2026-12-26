# Pearly: marketing site

Single-page B2B SaaS landing page with a conversational multi-step lead form. Built with Next.js 14 (App Router), TypeScript, Tailwind CSS, Radix primitives (shadcn/ui-style components), Framer Motion, React Hook Form + Zod.

"Pearly" is a fictional placeholder product (an AI front desk for orthodontic clinics). Swap the name and copy in one file: `src/lib/content.ts`.

## Quick start

```bash
npm install
cp .env.example .env.local
npm run dev        # http://localhost:3000
npm run typecheck
npm run build && npm start
```

Requires Node 18.18+.

## Environment variables

| Variable | Required | Purpose |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Yes (prod) | Canonical URL, sitemap, OpenGraph, JSON-LD |
| `NEXT_PUBLIC_TURNSTILE_SITE_KEY` | Recommended | Cloudflare Turnstile widget on the last form step |
| `TURNSTILE_SECRET_KEY` | Recommended | Server-side Turnstile verification in `/api/lead` |
| `LEAD_WEBHOOK_URL` | Recommended | Where leads are POSTed as JSON (CRM, Zapier, Make, n8n, Slack workflow). If empty, leads are only logged to the server console |
| `LEAD_WEBHOOK_SECRET` | Optional | Sent as `X-Webhook-Secret` so your webhook can authenticate requests |
| `NEXT_PUBLIC_GA_ID` | Optional | Google Analytics ID, loaded only after Analytics consent |

Leave the Turnstile keys empty in local dev and the check is skipped. For testing, Cloudflare publishes always-pass keys (site `1x00000000000000000000AA`, secret `1x0000000000000000000000000000000AA`).

Webhook payload:

```json
{ "intent": "demo", "name": "Alex", "email": "alex@clinic.com", "message": "...", "consent": true, "source": "marketing-site", "receivedAt": "2026-10-04T10:00:00.000Z" }
```

## Project structure

```
src/
  app/
    layout.tsx            fonts, metadata, theme + consent providers, skip link
    page.tsx              page composition
    globals.css           design tokens (light/dark), base styles
    api/lead/route.ts     validation, honeypot, rate limit, Turnstile, webhook
    sitemap.ts robots.ts opengraph-image.tsx
    privacy/ terms/       placeholder legal pages (replace with reviewed text)
  lib/
    content.ts            ALL placeholder copy
    lead-schema.ts        Zod schema shared by client and server
    consent.ts            consent cookie read/write
    utils.ts
  components/
    ui/                   Container, Section, Button, Card, Accordion, Reveal, Counter, PricingToggle, RichTitle
    sections/             Hero, ProofStrip, Problem, HowItWorks, VideoPlayer, Features, Showcase,
                          ROICalculator, Testimonials, Pricing, FAQ, StepForm, Marquee
    consent/              ConsentProvider, CookieBanner (+ preferences modal), Analytics
    Header Footer Logo ThemeToggle Turnstile JsonLd LegalPage
public/media/poster.svg   video poster placeholder
```

## Customizing

- **Copy and numbers:** `src/lib/content.ts`. Headlines accept `*word*` to render an italic accent word.
- **Colours:** CSS variables at the top of `src/app/globals.css`. Tailwind reads them through `tailwind.config.ts`, so `bg-primary`, `text-ink`, `bg-primary/10` and so on follow automatically. Dark mode uses the `class` strategy (`next-themes`, system preference by default).
- **Fonts:** Bricolage Grotesque (display), Fraunces italic (emphasis), Inter (body), loaded with `next/font` and `display: swap`.
- **Demo video:** drop an MP4 at `public/media/demo.mp4` and replace `public/media/poster.svg`. The `<video>` element is only created after the visitor clicks play.
- **ROI assumptions:** `roi.assumptions` in `content.ts` (share of missed calls that are new-patient inquiries, recovery rate, conversion rate).
- **Pricing:** annual price is shown per month as `monthly × 10 / 12` ("2 months free").
- **Logo / mascot:** `components/Logo.tsx` and the `Success` component in `StepForm.tsx`.

## Consent and privacy

- Banner offers Accept, Reject and Customize (category toggles, Necessary locked on). The choice is stored in the `pearly_consent` cookie for 180 days.
- Analytics loads only after the Analytics category is accepted. Add marketing pixels in `components/consent/Analytics.tsx`, gated on `consent.marketing`.
- The theme toggle stores the visitor's explicit light/dark choice in `localStorage` (a user-requested UI setting). If your legal team wants this gated behind the Preferences category, wrap the `ThemeProvider` storage accordingly.
- "Cookie settings" in the footer reopens the preferences modal.
- Text in `/privacy` and `/terms` is placeholder. Have counsel review before launch.

## Accessibility notes

- Skip link, semantic landmarks, visible focus rings, `prefers-reduced-motion` respected (CSS and Framer Motion).
- Form errors are announced through `aria-live` regions; radio pills, tabs, accordion, dialog and switch use Radix or native semantics.
- **Contrast:** white text on `#FF4B2B` is 3.3:1. That passes WCAG AA only for large text, so primary buttons use a bold 18.7px label. Small accent *text* on light backgrounds uses `--primary-text` (`#C8321A`, about 5:1). If you need white body-size text on the accent, darken `--primary` to about `#E03A1A`.

## Deploy to Vercel

1. Push the repo to GitHub, GitLab or Bitbucket.
2. In Vercel choose **Add New → Project**, import the repo. The Next.js preset is detected automatically (build `next build`, no output directory needed).
3. Add the environment variables above under **Settings → Environment Variables** (Production and Preview).
4. Deploy, then set `NEXT_PUBLIC_SITE_URL` to your final domain and redeploy so canonical URLs, the sitemap and OpenGraph tags are correct.
5. Optional: connect your domain, and add Cloudflare Turnstile hostnames for it.

## Production hardening checklist

- Replace the in-memory rate limiter in `/api/lead` with Upstash Redis or Vercel KV (serverless instances do not share memory).
- Add a Content-Security-Policy that allows `challenges.cloudflare.com` and `googletagmanager.com`.
- Replace placeholder stats, testimonials and legal text with real, verified content.
