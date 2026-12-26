import {
  ArrowRight,
  BarChart3,
  CalendarCheck,
  CalendarDays,
  Check,
  ChevronLeft,
  ChevronRight,
  Languages,
  Layers,
  LayoutDashboard,
  Menu,
  MessageSquareText,
  Moon,
  PhoneCall,
  PhoneMissed,
  Plug,
  Plus,
  ShieldCheck,
  SlidersHorizontal,
  Sun,
  Voicemail,
  X,
  type LucideIcon,
} from "lucide-react";

export const iconMap: Record<string, LucideIcon> = {
  ArrowRight,
  BarChart3,
  CalendarCheck,
  CalendarDays,
  Check,
  ChevronLeft,
  ChevronRight,
  Languages,
  Layers,
  LayoutDashboard,
  Menu,
  MessageSquareText,
  Moon,
  PhoneCall,
  PhoneMissed,
  Plug,
  Plus,
  ShieldCheck,
  SlidersHorizontal,
  Sun,
  Voicemail,
  X,
};

export function Icon({ name, className, ...rest }: { name: string; className?: string } & React.SVGProps<SVGSVGElement>) {
  const Cmp = iconMap[name] ?? Check;
  return <Cmp className={className} aria-hidden="true" {...(rest as object)} />;
}

/* Brand glyphs are inlined (Lucide dropped brand icons). Generic marks only. */
export function SocialIcon({ name, className }: { name: string; className?: string }) {
  const common = { className, "aria-hidden": true, viewBox: "0 0 24 24", fill: "currentColor" } as const;
  switch (name) {
    case "linkedin":
      return (
        <svg {...common}>
          <path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9.75h4V21H3V9.75Zm6.5 0h3.83v1.54h.05c.53-1 1.84-2.06 3.78-2.06 4.04 0 4.79 2.66 4.79 6.1V21h-4v-4.9c0-1.17-.02-2.67-1.63-2.67-1.63 0-1.88 1.27-1.88 2.58V21h-4V9.75Z" />
        </svg>
      );
    case "x":
      return (
        <svg {...common}>
          <path d="M17.53 3h3.06l-6.68 7.63L21.75 21h-6.15l-4.82-6.3L5.27 21H2.2l7.14-8.16L1.75 3h6.3l4.36 5.76L17.53 3Zm-1.07 16.2h1.7L7.1 4.7H5.28l11.18 14.5Z" />
        </svg>
      );
    case "instagram":
      return (
        <svg {...common}>
          <path d="M7.5 2h9A5.5 5.5 0 0 1 22 7.5v9a5.5 5.5 0 0 1-5.5 5.5h-9A5.5 5.5 0 0 1 2 16.5v-9A5.5 5.5 0 0 1 7.5 2Zm0 2A3.5 3.5 0 0 0 4 7.5v9A3.5 3.5 0 0 0 7.5 20h9a3.5 3.5 0 0 0 3.5-3.5v-9A3.5 3.5 0 0 0 16.5 4h-9ZM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10Zm0 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6Zm5.25-3.25a1.25 1.25 0 1 1 0 2.5 1.25 1.25 0 0 1 0-2.5Z" />
        </svg>
      );
    default:
      return (
        <svg {...common}>
          <path d="M21.6 7.2a2.5 2.5 0 0 0-1.76-1.77C18.27 5 12 5 12 5s-6.27 0-7.84.43A2.5 2.5 0 0 0 2.4 7.2C2 8.78 2 12 2 12s0 3.22.4 4.8a2.5 2.5 0 0 0 1.76 1.77C5.73 19 12 19 12 19s6.27 0 7.84-.43a2.5 2.5 0 0 0 1.76-1.77C22 15.22 22 12 22 12s0-3.22-.4-4.8ZM10 15V9l5.2 3L10 15Z" />
        </svg>
      );
  }
}
