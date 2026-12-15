import { COLUMN_MAX, SPLIT_MAX, pageFit, plannerFit, spanOf, usesSideRail } from '../fit';

const none = { left: 0, right: 0 };

describe('plannerFit', () => {
  it('keeps phones in one column with the chart they had', () => {
    expect(plannerFit({ width: 375, height: 667 }, none)).toEqual({ columns: 1, column: 343, chart: 311 });
    expect(plannerFit({ width: 402, height: 874 }, none)).toEqual({ columns: 1, column: 370, chart: 338 });
    expect(plannerFit({ width: 440, height: 956 }, none)).toEqual({ columns: 1, column: 408, chart: 376 });
  });

  // sizes and insets as the iPhone Duo simulator reports them
  const duoSide = { left: 0, right: 84 };

  it('keeps the folded Duo in one column, with the whole tracker on screen', () => {
    expect(plannerFit({ width: 466, height: 678 }, duoSide)).toEqual({ columns: 1, column: 350, chart: 318 });
  });

  it('splits the unfolded Duo on its side', () => {
    expect(plannerFit({ width: 951, height: 669 }, duoSide)).toEqual({ columns: 2, column: 410, chart: 314 });
  });

  it('keeps the unfolded Duo upright, and half of it in Split View, in one column', () => {
    expect(plannerFit({ width: 669, height: 951 }, none)).toEqual({ columns: 1, column: 608, chart: 420 });
    expect(plannerFit({ width: 475, height: 669 }, none).columns).toBe(1);
  });

  it('splits iPads held upright, except the mini', () => {
    expect(plannerFit({ width: 744, height: 1133 }, none).columns).toBe(1);
    expect(plannerFit({ width: 820, height: 1180 }, none).columns).toBe(2);
    expect(plannerFit({ width: 1032, height: 1376 }, none)).toEqual({ columns: 2, column: 467, chart: 420 });
  });

  it('gives iPads on their side three columns, the mini included', () => {
    expect(plannerFit({ width: 1376, height: 1032 }, none)).toEqual({ columns: 3, column: 438, chart: 406 });
    expect(plannerFit({ width: 1210, height: 834 }, none)).toEqual({ columns: 3, column: 383, chart: 351 });
    expect(plannerFit({ width: 1133, height: 744 }, none)).toEqual({ columns: 3, column: 357, chart: 325 });
  });

  it('follows the window, not the screen, in Split View and Stage Manager', () => {
    // a 13-inch iPad on its side, split in half, then two thirds
    expect(plannerFit({ width: 684, height: 1032 }, none).columns).toBe(1);
    expect(plannerFit({ width: 908, height: 1032 }, none).columns).toBe(2);
  });

  it('gives Android tablets on their side as many columns as fit', () => {
    expect(plannerFit({ width: 1280, height: 800 }, none)).toEqual({ columns: 3, column: 406, chart: 374 });
    expect(plannerFit({ width: 960, height: 600 }, none).columns).toBe(2);
  });
});

describe('pageFit', () => {
  it('keeps phones and narrow windows to one column', () => {
    expect(pageFit({ width: 402 }, none)).toEqual({ columns: 1, column: 370, max: COLUMN_MAX });
    expect(pageFit({ width: 744 }, none)).toEqual({ columns: 1, column: 608, max: COLUMN_MAX });
    expect(pageFit({ width: 684 }, none).columns).toBe(1);
  });

  it('splits wherever the planner does, but never past two', () => {
    expect(pageFit({ width: 834 }, none)).toEqual({ columns: 2, column: 394, max: SPLIT_MAX });
    expect(pageFit({ width: 1376 }, none)).toEqual({ columns: 2, column: 467, max: SPLIT_MAX });
    expect(pageFit({ width: 951 }, { left: 0, right: 84 })).toEqual({ columns: 2, column: 410, max: SPLIT_MAX });
  });
});

describe('spanOf', () => {
  it('fits the columns and gutters inside the window', () => {
    expect(spanOf(1, 343)).toBe(COLUMN_MAX);
    expect(spanOf(2, 467)).toBe(SPLIT_MAX);
    expect(spanOf(3, 438)).toBeLessThanOrEqual(1376);
    expect(spanOf(3, 383)).toBeLessThanOrEqual(1210);
  });
});

describe('usesSideRail', () => {
  it('takes the Duo, whose status bar runs down the right edge', () => {
    expect(usesSideRail({ top: 0, left: 0, right: 84 })).toBe(true);
  });

  it('leaves phones, iPads and a landscape camera cutout alone', () => {
    expect(usesSideRail({ top: 62, left: 0, right: 0 })).toBe(false);
    expect(usesSideRail({ top: 24, left: 0, right: 0 })).toBe(false);
    expect(usesSideRail({ top: 0, left: 0, right: 48 })).toBe(false);
  });
});
