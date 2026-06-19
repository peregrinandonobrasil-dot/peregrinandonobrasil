import { BrandSymbol } from "./brand-symbol";
import { cn } from "@/lib/utils";

type BrandLogoProps = {
  variant?: "horizontal" | "vertical" | "symbol";
  showSlogan?: boolean;
  className?: string;
  width?: number;
};

export function BrandLogo({
  variant = "horizontal",
  showSlogan = false,
  className,
  width = variant === "vertical" ? 180 : 250,
}: BrandLogoProps) {
  if (variant === "symbol") {
    return <BrandSymbol className={cn("h-auto w-full", className)} />;
  }

  return (
    <div
      className={cn(
        "flex text-foreground",
        variant === "vertical" ? "flex-col items-center text-center" : "items-center gap-3",
        className,
      )}
      style={{ width }}
    >
      <BrandSymbol className={variant === "vertical" ? "mb-2 w-16" : "w-12"} />
      <div>
        <span className="block font-display text-xl leading-tight tracking-[0.01em]">
          Peregrinando no Brasil
        </span>
        {showSlogan && (
          <span className="mt-1 block text-[0.68rem] leading-snug text-foreground/70">
            Organizando viagens, fortalecendo peregrinações.
          </span>
        )}
      </div>
    </div>
  );
}
