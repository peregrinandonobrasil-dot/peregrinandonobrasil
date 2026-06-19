import { cn } from "@/lib/utils";

export function BrandSymbol({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 64 64"
      role="img"
      aria-label="Símbolo Peregrinando no Brasil"
      className={cn("shrink-0", className)}
    >
      <path
        d="M12 54V28C12 15.85 20.95 7 32 7s20 8.85 20 21v26H12Z"
        fill="#53675B"
      />
      <path
        d="M22 54V29.5C22 22.6 26.35 17 32 17s10 5.6 10 12.5V54H22Z"
        fill="#F5F0E7"
      />
      <path
        d="M26 54c.7-8.6 3.15-15.4 7.35-20.4 2.1-2.5 3.4-5.15 3.9-7.95"
        fill="none"
        stroke="#B96F52"
        strokeWidth="4"
        strokeLinecap="round"
      />
      <circle cx="39" cy="20" r="4" fill="#C5A46D" />
    </svg>
  );
}
