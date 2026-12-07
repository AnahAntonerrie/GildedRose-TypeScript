import { Item, GildedRose } from '@/gilded-rose';

/**
 * Characterization tests: they describe the current behaviour of the legacy
 * code, including behaviour that may later be considered incorrect.
 */
describe('Gilded Rose', () => {
  const AGED_BRIE = 'Aged Brie';
  const SULFURAS = 'Sulfuras, Hand of Ragnaros';
  const BACKSTAGE_PASS = 'Backstage passes to a TAFKAL80ETC concert';

  it('loses one quality point per day for a normal item', () => {
    const item = update(new Item('+5 Dexterity Vest', 10, 20));

    expect(item.sellIn).toBe(9);
    expect(item.quality).toBe(19);
  });

  it('never makes a normal item quality negative', () => {
    const item = update(new Item('+5 Dexterity Vest', 10, 0));

    expect(item.sellIn).toBe(9);
    expect(item.quality).toBe(0);
  });

  it('degrades a normal item twice as fast after the sell by date', () => {
    const item = update(new Item('+5 Dexterity Vest', 0, 10));

    expect(item.sellIn).toBe(-1);
    expect(item.quality).toBe(8);
  });

  it('stops a normal item quality at zero after the sell by date', () => {
    const item = update(new Item('+5 Dexterity Vest', 0, 1));

    expect(item.sellIn).toBe(-1);
    expect(item.quality).toBe(0);
  });

  it('gains one quality point per day for Aged Brie', () => {
    const item = update(new Item(AGED_BRIE, 2, 0));

    expect(item.sellIn).toBe(1);
    expect(item.quality).toBe(1);
  });

  it('gains two quality points for Aged Brie after the sell by date', () => {
    const item = update(new Item(AGED_BRIE, 0, 10));

    expect(item.sellIn).toBe(-1);
    expect(item.quality).toBe(12);
  });

  it('never increases Aged Brie quality above fifty', () => {
    const item = update(new Item(AGED_BRIE, 2, 49));

    expect(item.sellIn).toBe(1);
    expect(item.quality).toBe(50);
  });

  it('keeps Aged Brie quality at fifty when already fifty', () => {
    const item = update(new Item(AGED_BRIE, 2, 50));

    expect(item.sellIn).toBe(1);
    expect(item.quality).toBe(50);
  });

  it('never changes Sulfuras', () => {
    const item = update(new Item(SULFURAS, 0, 80));

    expect(item.sellIn).toBe(0);
    expect(item.quality).toBe(80);
  });

  it('never changes Sulfuras with a negative sell in', () => {
    const item = update(new Item(SULFURAS, -1, 80));

    expect(item.sellIn).toBe(-1);
    expect(item.quality).toBe(80);
  });

  it('gains one quality point for a Backstage pass with more than ten days remaining', () => {
    const item = update(new Item(BACKSTAGE_PASS, 15, 20));

    expect(item.sellIn).toBe(14);
    expect(item.quality).toBe(21);
  });

  it('gains two quality points for a Backstage pass with ten days or less remaining', () => {
    const item = update(new Item(BACKSTAGE_PASS, 10, 20));

    expect(item.sellIn).toBe(9);
    expect(item.quality).toBe(22);
  });

  it('gains two quality points for a Backstage pass with six days remaining', () => {
    const item = update(new Item(BACKSTAGE_PASS, 6, 20));

    expect(item.sellIn).toBe(5);
    expect(item.quality).toBe(22);
  });

  it('gains three quality points for a Backstage pass with five days or less remaining', () => {
    const item = update(new Item(BACKSTAGE_PASS, 5, 20));

    expect(item.sellIn).toBe(4);
    expect(item.quality).toBe(23);
  });

  it('drops a Backstage pass quality to zero after the concert', () => {
    const item = update(new Item(BACKSTAGE_PASS, 0, 20));

    expect(item.sellIn).toBe(-1);
    expect(item.quality).toBe(0);
  });

  it('never increases a Backstage pass quality above fifty', () => {
    const item = update(new Item(BACKSTAGE_PASS, 5, 49));

    expect(item.sellIn).toBe(4);
    expect(item.quality).toBe(50);
  });

  it('currently treats a Conjured item like a normal item', () => {
    const item = update(new Item('Conjured Mana Cake', 3, 6));

    expect(item.sellIn).toBe(2);
    expect(item.quality).toBe(5);
  });

  it('updates each item independently', () => {
    const items = [
      new Item('+5 Dexterity Vest', 10, 20),
      new Item(AGED_BRIE, 2, 0),
      new Item(SULFURAS, 0, 80),
      new Item(BACKSTAGE_PASS, 15, 20),
    ];

    new GildedRose(items).updateQuality();

    expect(items[0].sellIn).toBe(9);
    expect(items[0].quality).toBe(19);
    expect(items[1].sellIn).toBe(1);
    expect(items[1].quality).toBe(1);
    expect(items[2].sellIn).toBe(0);
    expect(items[2].quality).toBe(80);
    expect(items[3].sellIn).toBe(14);
    expect(items[3].quality).toBe(21);
  });

  function update(item: Item): Item {
    const items = new GildedRose([item]).updateQuality();

    return items[0];
  }
});
