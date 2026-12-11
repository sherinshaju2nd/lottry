/**
 * A winning number styled like the printed number on a Kerala lottery ticket (dashed amber box).
 * "lg" for 1st prize / headline numbers, "md" for lists, "sm" for dense prize grids.
 */
const SIZE_CLASSES = {
  lg: "px-3 py-1 text-xl",
  md: "px-2 py-0.5 text-sm",
  sm: "px-1.5 py-0.5 text-[0.8rem]",
} as const;

export const TicketStub = ({
  ticket,
  size = "md",
  fill = false,
}: {
  ticket: string;
  size?: keyof typeof SIZE_CLASSES;
  /** Stretch to the width of its grid cell, so a grid of numbers lines up evenly. */
  fill?: boolean;
}) => (
  <span
    className={`inline-flex items-center justify-center rounded-md border border-dashed border-amber-400 bg-amber-50 font-extrabold tabular-nums tracking-wider text-slate-900 ${SIZE_CLASSES[size]}${fill ? " w-full" : ""}`}
  >
    {ticket}
  </span>
);

export default TicketStub;
