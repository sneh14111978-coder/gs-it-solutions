"use client";

import * as React from "react";
import { ArrowDown } from "lucide-react";
import { LiquidGlassLogo } from "@/components/liquid-glass-logo";
import { SoapBubbleButton } from "@/components/soap-bubble";

export function LogoIntroSection() {
  React.useEffect(() => {
    if (typeof window !== "undefined") {
      if ("scrollRestoration" in window.history) {
        window.history.scrollRestoration = "manual";
      }
      if (!window.location.hash) {
        window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
      }
    }
  }, []);

  return (
    <section
      id="intro"
      aria-label="GS IT Solutions Brand Intro"
      className="relative flex min-h-screen w-full flex-col items-center justify-center overflow-hidden bg-black pt-[var(--header-h)]"
    >
      <div className="w-full">
        <LiquidGlassLogo
          logo="/logo.png"
          mark="logo"
          text="GS IT SOLUTIONS"
          ending="wordmark"
          theme="dark"
          background="#000000"
          backgroundImage="/assets/intro-wallpaper.png"
          logoColor="original"
          textColor="#0ea5e9"
          tile={false}
          depth={2.9}
          logoSize={640}
          fontSize={96}
          markGap={0.18}
          className="w-full"
          style={{ height: "calc(100vh - var(--header-h))", minHeight: 460 }}
        />
      </div>

      <div className="absolute bottom-6 z-10">
        <SoapBubbleButton
          type="button"
          onClick={() => document.getElementById("hero")?.scrollIntoView({ behavior: "smooth" })}
          className="text-sm font-semibold text-white"
        >
          <span className="inline-flex items-center gap-2">
            <span>Enter Website</span>
            <ArrowDown className="h-4 w-4 animate-bounce" />
          </span>
        </SoapBubbleButton>
      </div>
    </section>
  );
}
