"use client";

import * as React from "react";
import { useTheme } from "next-themes";
import { SoapBubbleMaterial } from "@/components/soap-bubble";

export function SiteBubbleShell({ children }: { children: React.ReactNode }) {
  const pageRef = React.useRef<HTMLDivElement>(null);
  const { resolvedTheme } = useTheme();
  const isDark = resolvedTheme === "dark";

  return (
    <div ref={pageRef} data-theme={isDark ? "dark" : "light"} className="relative min-h-screen">
      <SoapBubbleMaterial
        backdrop={pageRef}
        iridescence={isDark ? 2 : 0.5}
        oilCoverage={isDark ? 1 : 0.73}
        oilEdgeFade={isDark ? 1 : 2.33}
        clearCenter={isDark ? 0.73 : 0.57}
        windowLength={1.3}
        windowMargin={0.85}
        windowBend={0.75}
        windowSize={0.75}
        windowWidth={0.8}
        windowGradient={0.96}
        windowHead={0.7}
        windowTail={0.6}
        glintSize={1.65}
        glintIntensity={0}
        glintDistance={-0.45}
        glintHeight={0.65}
        windowIntensity={0.85}
        windowTwin={false}
        bottomShadeColor="#ffffff"
      >
        {children}
      </SoapBubbleMaterial>
    </div>
  );
}
