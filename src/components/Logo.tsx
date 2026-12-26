import { cn } from "@/lib/utils";
import Image from "next/image";

interface LogoProps {
  className?: string;
  large?: boolean;
}

export function Logo({ className, large = false }: LogoProps) {
  return (
    <span className={cn("inline-flex items-center gap-2", className)}>
      <Image
        src="/logo.png"
        alt="GS IT SOLUTIONS"
        width={large ? 52 : 40}
        height={large ? 52 : 40}
        className="object-contain"
        priority
      />
      {large && (
        <span className="font-display text-xl font-black tracking-tight leading-none">
          GS <span className="text-primary">IT</span>
        </span>
      )}
    </span>
  );
}
