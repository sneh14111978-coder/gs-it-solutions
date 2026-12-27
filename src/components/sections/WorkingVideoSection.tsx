"use client";

import * as React from "react";
import { Container } from "@/components/ui/Container";
import { Video } from "lucide-react";

const workingVideos = [
  {
    src: "/media/working-video-1.mp4",
    title: "Live Hardware & Laptop Repair Lab",
    description: "Real-time diagnostics, chip-level repair, and workstation testing at GS IT Solutions.",
  },
  {
    src: "/media/working-video-2.mp4",
    title: "GS IT Solutions Workshop in Action",
    description: "Precision component servicing, upgrades, and quality checks before delivery.",
  },
  {
    src: "/media/working-video-3.mp4",
    title: "Custom PC & Hardware Assembly",
    description: "Live hardware assembly, diagnostics, and workstation setup at our Science City lab.",
  },
];

export function WorkingVideoSection() {
  return (
    <section
      id="working-video"
      aria-labelledby="working-video-heading"
      className="relative py-20 md:py-28 border-t border-border/50 bg-surface/40"
    >
      <Container wide>
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-primary/25 bg-primary/10 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-primary">
            <Video className="h-3.5 w-3.5" />
            Inside Our Workshop
          </span>
          <h2
            id="working-video-heading"
            className="mt-4 font-display text-3xl font-black tracking-tight text-ink sm:text-4xl"
          >
            Our Working <span className="text-primary">Videos</span>
          </h2>
          <p className="mt-3 text-sm text-muted sm:text-base">
            Watch our technicians handle real laptop repairs, hardware diagnostics, and system builds in our Ahmedabad lab.
          </p>
        </div>

        <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {workingVideos.map((item) => (
            <div
              key={item.src}
              className="overflow-hidden rounded-2xl border border-border bg-paper shadow-soft transition hover:shadow-lift"
            >
              <div className="relative aspect-video w-full bg-slate-950">
                <video
                  src={item.src}
                  controls
                  playsInline
                  preload="metadata"
                  className="h-full w-full object-contain"
                >
                  Your browser does not support the video tag.
                </video>
              </div>
              <div className="p-5">
                <h3 className="font-display text-lg font-bold text-ink">
                  {item.title}
                </h3>
                <p className="mt-1 text-sm text-muted">{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
