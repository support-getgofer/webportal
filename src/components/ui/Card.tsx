import { cn } from "@/lib/utils";

interface CardProps {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
}

export function Card({ children, className, hover = true }: CardProps) {
  return (
    <div
      className={cn(
        "rounded-2xl border border-border bg-background p-6 lg:p-8",
        hover &&
          "hover:border-brand-200 dark:hover:border-brand-800 transition-all",
        className
      )}
    >
      {children}
    </div>
  );
}
