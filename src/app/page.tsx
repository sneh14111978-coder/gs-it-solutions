import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { LogoIntroSection } from "@/components/sections/LogoIntroSection";
import { ShopHero } from "@/components/sections/ShopHero";
import { ProductsSection } from "@/components/sections/ProductsSection";
import { ProductShowcase } from "@/components/sections/ProductShowcase";
import { InteractiveShowcase } from "@/components/sections/InteractiveShowcase";
import { WorkingVideoSection } from "@/components/sections/WorkingVideoSection";
import { AboutSection } from "@/components/sections/AboutSection";
import { TestimonialsSection } from "@/components/sections/TestimonialsSection";
import { FaqSection } from "@/components/sections/FaqSection";
import { ContactSection } from "@/components/sections/ContactSection";
import { WhatsAppFloat } from "@/components/WhatsAppFloat";
import { shopData } from "@/lib/shopData";
import type { Metadata } from "next";

const { shop } = shopData;

export const metadata: Metadata = {
  title: `${shop.name} | Laptop, Desktop, CCTV & IT Hardware Repair in Ahmedabad`,
  description: shop.description,
  keywords: [
    "laptop repair Ahmedabad",
    "refurbished laptop Ahmedabad",
    "GS IT Solutions Science City Ahmedabad",
    "computer repair Science City Road",
    "CCTV installation Ahmedabad",
    "motherboard chip level repair",
    "SSD upgrade Ahmedabad",
    "custom gaming PC Ahmedabad",
    "data recovery Ahmedabad",
  ].join(", "),
  openGraph: {
    title: `${shop.name} — ${shop.tagline}`,
    description: shop.description,
    type: "website",
  },
};

export default function HomePage() {
  return (
    <>
      <Header />
      <main id="main">
        <LogoIntroSection />
        <ShopHero />
        <div className="dark bg-[#0e0e0e] text-[#f5f1ea]">
          <ProductShowcase />
          <ProductsSection />
          <InteractiveShowcase />
          <WorkingVideoSection />
          <AboutSection />
          <TestimonialsSection />
          <FaqSection />
          <ContactSection />
        </div>
      </main>
      <Footer />
      <WhatsAppFloat />
    </>
  );
}
