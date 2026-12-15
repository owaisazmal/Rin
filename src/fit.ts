// One planner column on a phone, two once the window fits two phone-width ones (an unfolded iPhone Duo, an iPad), three on a tablet on its side

/** The single column's cap, centred on anything wider */
export const COLUMN_MAX = 640;
/** The two columns' cap, gap included */
export const SPLIT_MAX = 980;
/** The three columns' cap, gap included */
export const WIDE_MAX = 1400;

const GUTTER = 16;
/** between columns, and between the cards stacked in one */
export const COLUMN_GAP = 14;
/** the tracker card's side padding */
export const CARD_PADDING = 16;
const MIN_COLUMN = 360;
// a little narrower than two columns need, so the iPad mini on its side still gets three
const MIN_WIDE_COLUMN = 340;
const CHART_MAX = 420;
// of the window's height, so a short screen still fits the whole tracker card
const CHART_HEIGHT_SHARE = 0.47;

/** Just below the clock and Wi-Fi in the Duo's right-hand status column */
export const RAIL_TOP = 172;

export type Columns = 1 | 2 | 3;

/** The Duo's status bar runs down the right edge, with room under it for the planner's buttons */
export function usesSideRail(insets: { top: number; left: number; right: number }): boolean {
  return insets.right >= 60 && insets.top < insets.right;
}

export interface PageFit {
  columns: 1 | 2;
  /** one column's width */
  column: number;
  /** the content's width cap, gutters included */
  max: number;
}

/** Every page but the planner: two columns of cards wherever two phone-width ones fit */
export function pageFit(
  window: { width: number },
  insets: { left: number; right: number }
): PageFit {
  const room = window.width - insets.left - insets.right;
  const half = (Math.min(room, SPLIT_MAX) - 2 * GUTTER - COLUMN_GAP) / 2;
  return half >= MIN_COLUMN
    ? { columns: 2, column: Math.floor(half), max: SPLIT_MAX }
    : { columns: 1, column: Math.floor(Math.min(room, COLUMN_MAX) - 2 * GUTTER), max: COLUMN_MAX };
}

/** `columns` of the planner: the tracker, then the daily check, then the cards; `column` is one's width */
export function plannerFit(
  window: { width: number; height: number },
  insets: { left: number; right: number }
): { columns: Columns; column: number; chart: number } {
  const room = window.width - insets.left - insets.right;
  const third = (Math.min(room, WIDE_MAX) - 2 * GUTTER - 2 * COLUMN_GAP) / 3;
  const page = pageFit(window, insets);
  const columns: Columns = third >= MIN_WIDE_COLUMN ? 3 : page.columns;
  const column = columns === 3 ? Math.floor(third) : page.column;
  const chart = Math.min(column - 2 * CARD_PADDING, CHART_MAX, window.height * CHART_HEIGHT_SHARE);
  return { columns, column, chart: Math.max(0, Math.floor(chart)) };
}

/** The content's width cap for `columns` side by side, gutters included */
export function spanOf(columns: number, column: number): number {
  return columns === 1 ? COLUMN_MAX : columns * column + (columns - 1) * COLUMN_GAP + 2 * GUTTER;
}
