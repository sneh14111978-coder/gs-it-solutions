import { cn } from "@/lib/utils";

export function Container({
  className,
  wide = false,
  children,
}: {
  className?: string;
  wide?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div className={cn("mx-auto w-full px-5 sm:px-8", wide ? "max-w-wide" : "max-w-content", className)}>
      {children}
    </div>
  );
}
