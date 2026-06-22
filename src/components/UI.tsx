"use client";

import Link from "next/link";
import { cn } from "@/lib/utils";
import { ReactNode } from "react";

export function Card({ children, className, ...props }: { children: ReactNode; className?: string } & React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div className={cn("bg-card rounded-2xl border border-border shadow-sm hover:shadow-md transition-shadow duration-200", className)} {...props}>
      {children}
    </div>
  );
}

export function CardHeader({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={cn("px-6 pt-6 pb-2", className)}>{children}</div>;
}

export function CardContent({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={cn("px-6 pb-6", className)}>{children}</div>;
}

export function Badge({ children, variant = "default", className }: { children: ReactNode; variant?: "default" | "success" | "warning" | "danger" | "accent"; className?: string }) {
  const variants = {
    default: "bg-primary/10 text-primary",
    success: "bg-emerald-100 text-emerald-700",
    warning: "bg-amber-100 text-amber-700",
    danger: "bg-red-100 text-red-700",
    accent: "bg-violet-100 text-violet-700",
  };
  return (
    <span className={cn("inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium", variants[variant], className)}>
      {children}
    </span>
  );
}

export function ProgressBar({ value, max = 100, color = "primary", className }: { value: number; max?: number; color?: string; className?: string }) {
  const percent = Math.min((value / max) * 100, 100);
  const colors: Record<string, string> = {
    primary: "bg-primary",
    success: "bg-emerald-500",
    warning: "bg-amber-500",
    accent: "bg-violet-500",
  };
  return (
    <div className={cn("w-full h-2 bg-muted rounded-full overflow-hidden", className)}>
      <div className={cn("h-full rounded-full transition-all duration-500 ease-out", colors[color] || colors.primary)} style={{ width: `${percent}%` }} />
    </div>
  );
}

export function Button({ children, variant = "primary", size = "md", className, href, ...props }: { children: ReactNode; variant?: "primary" | "secondary" | "ghost" | "accent"; size?: "sm" | "md" | "lg"; href?: string } & React.ButtonHTMLAttributes<HTMLButtonElement>) {
  const variants = {
    primary: "bg-primary text-primary-foreground hover:bg-primary/90 shadow-md shadow-primary/20",
    secondary: "bg-muted text-foreground hover:bg-muted/80",
    ghost: "text-muted-foreground hover:text-foreground hover:bg-muted",
    accent: "bg-accent text-accent-foreground hover:bg-accent/90 shadow-md shadow-accent/20",
  };
  const sizes = {
    sm: "px-3 py-1.5 text-xs",
    md: "px-4 py-2 text-sm",
    lg: "px-6 py-3 text-base",
  };
  const classes = cn("inline-flex items-center justify-center gap-2 rounded-xl font-medium transition-all duration-200 active:scale-95", variants[variant], sizes[size], className);

  if (href) {
    return <Link href={href} className={classes}>{children}</Link>;
  }
  return <button className={classes} {...props}>{children}</button>;
}

export function EmptyState({ icon, title, description, action }: { icon: string; title: string; description: string; action?: ReactNode }) {
  return (
    <div className="flex flex-col items-center justify-center py-16 text-center">
      <span className="text-5xl mb-4">{icon}</span>
      <h3 className="text-lg font-semibold text-foreground mb-2">{title}</h3>
      <p className="text-sm text-muted-foreground max-w-sm mb-6">{description}</p>
      {action}
    </div>
  );
}

export function Avatar({ emoji, size = "md" }: { emoji: string; size?: "sm" | "md" | "lg" }) {
  const sizes = { sm: "w-8 h-8 text-sm", md: "w-10 h-10 text-lg", lg: "w-14 h-14 text-2xl" };
  return (
    <div className={cn("rounded-full bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center flex-shrink-0", sizes[size])}>
      {emoji}
    </div>
  );
}
