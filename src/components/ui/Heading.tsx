import { cn } from "@/lib/utils";

const styles = {
  h1: "text-display-lg font-bold tracking-tight",
  h2: "text-display-md font-bold tracking-tight",
  h3: "text-display-sm font-semibold tracking-tight",
  h4: "text-2xl font-semibold",
} as const;

interface HeadingProps {
  as?: keyof typeof styles;
  children: React.ReactNode;
  className?: string;
}

export function Heading({ as: Tag = "h2", children, className }: HeadingProps) {
  return <Tag className={cn(styles[Tag], className)}>{children}</Tag>;
}
