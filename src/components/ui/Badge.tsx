import { cn } from "@/lib/utils";

interface BadgeProps {
  children: React.ReactNode;
  className?: string;
}

export function Badge({ children, className }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-3 py-1 text-sm font-medium",
        "bg-brand-100 text-brand-800",
        "dark:bg-brand-900/30 dark:text-brand-300",
        className
      )}
    >
      {children}
    </span>
  );
}
