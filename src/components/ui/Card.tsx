import * as React from "react";
import { cn } from "@/lib/utils";

/** Hover lift + shadow. Keyboard focus (focus-within) mirrors hover. */
export const Card = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement> & { interactive?: boolean }>(
  ({ className, interactive = true, ...props }, ref) => (
    <div
      ref={ref}
      className={cn(
        "rounded-card border border-border bg-surface shadow-soft",
        interactive &&
          "transition duration-300 ease-out hover:-translate-y-1 hover:shadow-lift focus-within:-translate-y-1 focus-within:shadow-lift",
        className,
      )}
      {...props}
    />
  ),
);
Card.displayName = "Card";
