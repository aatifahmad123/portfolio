import { cn } from "@/lib/utils";

/**
 * Large outlined lightning bolt used as a backdrop in header boxes.
 * Place inside a `relative isolate overflow-hidden` container; it is 150% of
 * the container's height, vertically centred, so it bleeds past the top and bottom.
 */
const OutlineBolt = ({ className }: { className?: string }) => (
  <svg
    viewBox="1.5 0 21 24"
    fill="none"
    preserveAspectRatio="none"
    aria-hidden="true"
    className={cn(
      "pointer-events-none absolute top-1/2 -z-10 h-[150%] w-auto -translate-y-1/2 select-none",
      className
    )}
    style={{ aspectRatio: "0.68" }}
  >
    <path
      d="M14.5 1 3 13h7.3L9.5 23 21 11h-7.2L14.5 1Z"
      stroke="hsl(var(--foreground) / 0.2)"
      strokeWidth="1"
      strokeLinejoin="round"
      vectorEffect="non-scaling-stroke"
    />
  </svg>
);

export default OutlineBolt;
