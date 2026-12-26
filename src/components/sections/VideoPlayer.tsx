"use client";

import * as React from "react";
import { Pause, Play, Volume2, VolumeX } from "lucide-react";
import { cn } from "@/lib/utils";

const fmt = (s: number) => {
  if (!Number.isFinite(s)) return "0:00";
  const m = Math.floor(s / 60);
  return `${m}:${Math.floor(s % 60).toString().padStart(2, "0")}`;
};

/**
 * Poster first; the <video> element (and its network request) is only created after the first click.
 * Muted by default, minimal custom controls, pauses automatically when scrolled out of view.
 */
export function VideoPlayer({ src, poster, title, fallback }: { src: string; poster: string; title: string; fallback: string }) {
  const wrapRef = React.useRef<HTMLDivElement>(null);
  const videoRef = React.useRef<HTMLVideoElement>(null);
  const [started, setStarted] = React.useState(false);
  const [playing, setPlaying] = React.useState(false);
  const [muted, setMuted] = React.useState(true);
  const [time, setTime] = React.useState(0);
  const [duration, setDuration] = React.useState(0);
  const [error, setError] = React.useState(false);

  // Auto-play once mounted after the click.
  React.useEffect(() => {
    if (started) videoRef.current?.play().catch(() => undefined);
  }, [started]);

  // Pause when out of view.
  React.useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) videoRef.current?.pause();
    }, { threshold: 0.25 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const toggle = () => {
    const v = videoRef.current;
    if (!v) return;
    if (v.paused) void v.play();
    else v.pause();
  };

  return (
    <div ref={wrapRef} className="relative aspect-video w-full overflow-hidden rounded-media border border-border bg-ink shadow-lift">
      {!started ? (
        <button
          type="button"
          onClick={() => setStarted(true)}
          className="group absolute inset-0 block h-full w-full"
          aria-label={`Play video: ${title}`}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={poster} alt="" loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]" />
          <span className="absolute inset-0 grid place-items-center bg-black/10 transition group-hover:bg-black/20">
            <span className="grid h-20 w-20 place-items-center rounded-full bg-white text-primary shadow-lift transition group-hover:scale-110 group-active:scale-95">
              <Play aria-hidden="true" className="ml-1 h-8 w-8 fill-current" />
            </span>
          </span>
          <span className="absolute bottom-4 left-4 rounded-full bg-black/45 px-4 py-1.5 text-small font-semibold text-white backdrop-blur">{title}</span>
        </button>
      ) : (
        <>
          <video
            ref={videoRef}
            src={src}
            poster={poster}
            muted={muted}
            playsInline
            preload="metadata"
            loop
            className={cn("h-full w-full object-cover", error && "hidden")}
            onPlay={() => setPlaying(true)}
            onPause={() => setPlaying(false)}
            onTimeUpdate={(e) => setTime(e.currentTarget.currentTime)}
            onLoadedMetadata={(e) => setDuration(e.currentTarget.duration)}
            onError={() => setError(true)}
            onClick={toggle}
            aria-label={title}
          />
          {error ? (
            <div className="absolute inset-0 grid place-items-center bg-inverse p-8 text-center text-inverse-foreground">
              <p className="max-w-sm text-small text-inverse-foreground/80">{fallback}</p>
            </div>
          ) : (
            <div className="absolute inset-x-0 bottom-0 flex items-center gap-3 bg-gradient-to-t from-black/70 to-transparent p-4 text-white">
              <button type="button" onClick={toggle} aria-label={playing ? "Pause" : "Play"} className="grid h-10 w-10 place-items-center rounded-full bg-white/15 backdrop-blur hover:bg-white/25">
                {playing ? <Pause aria-hidden="true" className="h-5 w-5" /> : <Play aria-hidden="true" className="ml-0.5 h-5 w-5" />}
              </button>
              <input
                type="range"
                min={0}
                max={duration || 0}
                step={0.1}
                value={time}
                aria-label="Seek"
                onChange={(e) => {
                  const v = videoRef.current;
                  if (v) v.currentTime = Number(e.target.value);
                }}
                className="h-1 flex-1 cursor-pointer accent-[#FF4B2B]"
              />
              <span className="min-w-[5.5rem] text-right text-small tabular-nums" aria-live="off">
                {fmt(time)} / {fmt(duration)}
              </span>
              <button
                type="button"
                onClick={() => setMuted((m) => !m)}
                aria-label={muted ? "Unmute" : "Mute"}
                aria-pressed={!muted}
                className="grid h-10 w-10 place-items-center rounded-full bg-white/15 backdrop-blur hover:bg-white/25"
              >
                {muted ? <VolumeX aria-hidden="true" className="h-5 w-5" /> : <Volume2 aria-hidden="true" className="h-5 w-5" />}
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
}
