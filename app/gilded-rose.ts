import {
  AgedBrieUpdater,
  BackstagePassUpdater,
  NormalItemUpdater,
  SulfurasUpdater,
} from './item-updaters';
import type { ItemUpdater } from './item-updaters';

export class Item {
  name: string;
  sellIn: number;
  quality: number;

  constructor(name: string, sellIn: number, quality: number) {
    this.name = name;
    this.sellIn = sellIn;
    this.quality = quality;
  }
}

const AGED_BRIE = 'Aged Brie';
const BACKSTAGE_PASS = 'Backstage passes to a TAFKAL80ETC concert';
const SULFURAS = 'Sulfuras, Hand of Ragnaros';

const NORMAL_ITEM_UPDATER: ItemUpdater = new NormalItemUpdater();
const AGED_BRIE_UPDATER: ItemUpdater = new AgedBrieUpdater();
const BACKSTAGE_PASS_UPDATER: ItemUpdater = new BackstagePassUpdater();
const SULFURAS_UPDATER: ItemUpdater = new SulfurasUpdater();

export class GildedRose {
  items: Array<Item>;

  constructor(items = [] as Array<Item>) {
    this.items = items;
  }

  updateQuality(): Array<Item> {
    for (const item of this.items) {
      this.updaterFor(item).update(item);
    }

    return this.items;
  }

  private updaterFor(item: Item): ItemUpdater {
    switch (item.name) {
      case SULFURAS:
        return SULFURAS_UPDATER;
      case AGED_BRIE:
        return AGED_BRIE_UPDATER;
      case BACKSTAGE_PASS:
        return BACKSTAGE_PASS_UPDATER;
      default:
        return NORMAL_ITEM_UPDATER;
    }
  }
}
