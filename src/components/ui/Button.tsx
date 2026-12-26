import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * Primary label is bold and ≥18.7px so white-on-#FF4B2B (3.3:1) meets WCAG AA for "large text".
 * Hover: scale 1.02 + arrow nudges right. Active: scale .98. Focus: 2px offset ring in primary.
 */
const buttonVariants = cva(
  "group inline-flex select-none items-center justify-center gap-2 whitespace-nowrap rounded-pill font-semibold transition duration-200 ease-out hover:scale-[1.02] active:scale-[0.98] disabled:pointer-events-none disabled:opacity-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary",
  {
    variants: {
      variant: {
        primary:
          "bg-primary font-bold text-primary-foreground shadow-[0_8px_24px_-8px_rgb(var(--primary-rgb)/0.7)] hover:shadow-[0_12px_32px_-8px_rgb(var(--primary-rgb)/0.8)]",
        ink: "bg-ink text-paper hover:shadow-soft",
        outline: "border border-ink/25 bg-transparent text-ink hover:border-ink hover:bg-ink/5",
        ghost: "bg-transparent text-ink hover:bg-ink/5",
        inverse: "bg-inverse-foreground text-inverse hover:shadow-soft",
        "outline-inverse": "border border-inverse-foreground/30 text-inverse-foreground hover:border-inverse-foreground hover:bg-white/5",
      },
      size: {
        sm: "h-10 px-5 text-small",
        md: "h-12 px-6 text-[1.0625rem]",
        lg: "h-14 px-8 text-[1.0625rem]",
      },
    },
    compoundVariants: [
      { variant: "primary", size: "sm", className: "text-[1.17rem] h-11 px-5" },
      { variant: "primary", size: "md", className: "text-[1.17rem]" },
      { variant: "primary", size: "lg", className: "text-[1.17rem]" },
    ],
    defaultVariants: { variant: "primary", size: "md" },
  },
);

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement>, VariantProps<typeof buttonVariants> {
  asChild?: boolean;
  arrow?: boolean;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, arrow = false, children, ...props }, ref) => {
    const classes = cn(buttonVariants({ variant, size }), className);
    if (asChild) {
      return (
        <Slot ref={ref} className={classes} {...props}>
          {children}
        </Slot>
      );
    }
    return (
      <button ref={ref} className={classes} {...props}>
        {children}
        {arrow && <ArrowRight aria-hidden="true" className="h-[1.1em] w-[1.1em] transition-transform duration-200 group-hover:translate-x-1" />}
      </button>
    );
  },
);
Button.displayName = "Button";

/** Anchor styled as a button (keeps real link semantics for in-page navigation). */
export function ButtonLink({
  href,
  className,
  variant,
  size,
  arrow,
  children,
  ...props
}: React.AnchorHTMLAttributes<HTMLAnchorElement> & VariantProps<typeof buttonVariants> & { href: string; arrow?: boolean }) {
  return (
    <a href={href} className={cn(buttonVariants({ variant, size }), className)} {...props}>
      {children}
      {arrow && <ArrowRight aria-hidden="true" className="h-[1.1em] w-[1.1em] transition-transform duration-200 group-hover:translate-x-1" />}
    </a>
  );
}

export { buttonVariants };
