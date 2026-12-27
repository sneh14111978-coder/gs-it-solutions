"use client";

import { FluidTyping } from "@/components/fluid-typing";

export function FluidBackground() {
  return (
    <div
      className="fixed inset-0 z-0 h-screen w-screen overflow-hidden"
      aria-hidden="true"
    >
      <FluidTyping
        text={[
          "Text over a fluid background.",
          "Animated with React Drops.",
        ]}
        theme="auto"
        className="h-full w-full"
      />
    </div>
  );
}
