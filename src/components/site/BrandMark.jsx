import { cn } from "@/lib/utils";

/** Brand mark: a fine circle holding the classification star. Inherits currentColor. */
export default function BrandMark({ className }) {
  return (
    <svg
      viewBox="0 0 40 40"
      className={cn("h-9 w-9", className)}
      fill="none"
      aria-hidden="true"
    >
      <circle cx="20" cy="20" r="18.6" stroke="currentColor" strokeOpacity="0.35" strokeWidth="1" />
      <path
        d="M20 8.2l3.5 7.2 7.9 1.1-5.7 5.6 1.3 7.9L20 26.3l-7 3.7 1.3-7.9-5.7-5.6 7.9-1.1z"
        fill="currentColor"
      />
    </svg>
  );
}