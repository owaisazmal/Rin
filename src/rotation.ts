/** Android's line between a phone and a tablet (sw600dp) */
export const TABLET_MIN_DP = 600;

/** A tablet, or a foldable opened up, turns with the device; a phone stays upright */
export function turnsFreely(screen: { width: number; height: number }): boolean {
  return Math.min(screen.width, screen.height) >= TABLET_MIN_DP;
}
