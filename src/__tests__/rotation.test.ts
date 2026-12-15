import { turnsFreely } from '../rotation';

describe('turnsFreely', () => {
  it('keeps phones upright, whichever way they are held', () => {
    expect(turnsFreely({ width: 412, height: 915 })).toBe(false);
    expect(turnsFreely({ width: 915, height: 412 })).toBe(false);
    // the smallest Android width Rin is checked at
    expect(turnsFreely({ width: 320, height: 569 })).toBe(false);
  });

  it('lets 7- and 10-inch tablets turn, held either way', () => {
    expect(turnsFreely({ width: 600, height: 960 })).toBe(true);
    expect(turnsFreely({ width: 1280, height: 800 })).toBe(true);
    expect(turnsFreely({ width: 800, height: 1280 })).toBe(true);
  });

  it('follows a foldable: upright folded, free once opened', () => {
    // a book-style foldable's cover screen, then its inner screen
    expect(turnsFreely({ width: 393, height: 851 })).toBe(false);
    expect(turnsFreely({ width: 841, height: 701 })).toBe(true);
  });

  it('draws the line at 600dp', () => {
    expect(turnsFreely({ width: 599, height: 1000 })).toBe(false);
    expect(turnsFreely({ width: 600, height: 1000 })).toBe(true);
  });
});
