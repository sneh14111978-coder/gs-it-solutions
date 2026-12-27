import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Fraunces, Inter } from "next/font/google";
import { ThemeProvider } from "next-themes";
import shopData from "@/lib/shopData";
const { shop } = shopData;
import { site } from "@/lib/content";
import { ConsentProvider } from "@/components/consent/ConsentProvider";
import { CookieBanner } from "@/components/consent/CookieBanner";
import { Analytics } from "@/components/consent/Analytics";
import { JsonLd } from "@/components/JsonLd";
import "./globals.css";

const display = Bricolage_Grotesque({ subsets: ["latin"], variable: "--font-display", display: "swap" });
const serif = Fraunces({ subsets: ["latin"], style: ["italic"], variable: "--font-serif", display: "swap" });
const sans = Inter({ subsets: ["latin"], variable: "--font-sans", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${shop.name} | ${shop.tagline}`, template: `%s | ${shop.name}` },
  description: shop.description,
  applicationName: shop.name,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: shop.name,
    title: `${shop.name} | ${shop.tagline}`,
    description: shop.description,
    url: site.url,
    images: [{ url: "/logo.png", width: 800, height: 600, alt: shop.name }],
  },
  twitter: {
    card: "summary_large_image",
    title: `${shop.name} | ${shop.tagline}`,
    description: shop.description,
    images: ["/logo.png"],
  },
  robots: { index: true, follow: true },
  icons: { icon: "/icon.png", apple: "/icon.png", shortcut: "/icon.png" },
};

export const viewport: Viewport = {
  themeColor: "#0284c7",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning className={`${display.variable} ${serif.variable} ${sans.variable}`}>
      <head>
        <JsonLd />
      </head>
      <body>
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem={false} disableTransitionOnChange>
          <ConsentProvider>
            <a
              href="#main"
              className="sr-only z-[100] rounded-full bg-primary px-5 py-3 font-bold text-primary-foreground focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
            >
              Skip to content
            </a>
            {children}
            <CookieBanner />
            <Analytics />
          </ConsentProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
