import { DRAW_STATUS_DISPLAY, type DrawStatus } from "@/lib/drawStatus";

interface DrawStatusBadgeProps {
  status: DrawStatus | null | undefined;
  size?: "sm" | "md";
  /** Adds the Malayalam label after the English one. */
  showMalayalam?: boolean;
  className?: string;
}

/**
 * Pill showing the admin-set status of today's draw ("Live: result in progress" /
 * "Result completed"). Renders nothing when no status is set. Works in server and client components.
 */
export const DrawStatusBadge = ({ status, size = "sm", showMalayalam = false, className = "" }: DrawStatusBadgeProps) => {
  if (!status) return null;
  const { label, labelMl, tone, dot } = DRAW_STATUS_DISPLAY[status];
  const sizing = size === "md" ? "px-3 py-1 text-sm" : "px-2.5 py-0.5 text-xs";
  return (
    <span
      role="status"
      aria-live="polite"
      className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-full font-bold ${sizing} ${tone} ${className}`}
    >
      <span aria-hidden="true" className={`h-2 w-2 shrink-0 rounded-full ${dot}`} />
      {label}
      {showMalayalam && (
        <span lang="ml" className="font-semibold opacity-80">
          · {labelMl}
        </span>
      )}
    </span>
  );
};

export default DrawStatusBadge;
