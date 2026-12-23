/**
 * State updater that keeps the current value when the new one holds the same data:
 * `setDraws(keepIfEqual(draws))`. React then skips the redraw. API responses are always new objects,
 * so without this every refresh redraws the page even when nothing changed. JSON data only.
 */
export const keepIfEqual =
  <T>(next: T) =>
  (current: T): T =>
    current === next || JSON.stringify(current) === JSON.stringify(next) ? current : next;
