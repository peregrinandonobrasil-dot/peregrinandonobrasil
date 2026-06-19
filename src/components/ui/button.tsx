import { cn } from "@/lib/utils";
import type { ButtonHTMLAttributes } from "react";

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "secondary" | "outline" | "ghost" | "danger";
  size?: "sm" | "md" | "lg";
};

export function Button({ className, variant = "primary", size = "md", ...props }: ButtonProps) {
  return (
    <button
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded-lg font-semibold transition enabled:active:translate-y-px disabled:cursor-not-allowed disabled:opacity-50",
        {
          "bg-primary text-primary-foreground hover:bg-primary/90": variant === "primary",
          "bg-secondary text-foreground hover:bg-secondary/80": variant === "secondary",
          "border bg-transparent hover:bg-muted": variant === "outline",
          "bg-transparent hover:bg-muted": variant === "ghost",
          "bg-destructive text-white hover:bg-destructive/90": variant === "danger",
          "h-9 px-3 text-sm": size === "sm",
          "h-11 px-5 text-sm": size === "md",
          "h-13 px-6 text-base": size === "lg",
        },
        className,
      )}
      {...props}
    />
  );
}
