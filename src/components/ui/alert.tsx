import { cn } from "@/lib/utils";
import type { HTMLAttributes } from "react";

export function Alert({
  className,
  variant = "info",
  ...props
}: HTMLAttributes<HTMLDivElement> & { variant?: "info" | "success" | "warning" | "danger" }) {
  return (
    <div
      role="status"
      className={cn(
        "rounded-lg border px-4 py-3 text-sm",
        {
          "border-primary/30 bg-primary/10": variant === "info",
          "border-success/30 bg-success/10": variant === "success",
          "border-warning/30 bg-warning/10": variant === "warning",
          "border-destructive/30 bg-destructive/10": variant === "danger",
        },
        className,
      )}
      {...props}
    />
  );
}
