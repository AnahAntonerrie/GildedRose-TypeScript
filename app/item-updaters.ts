import type { Item } from './gilded-rose';

export abstract class ItemUpdater {
  abstract update(item: Item): void;

  protected increaseQuality(item: Item): void {
    if (item.quality < 50) {
      item.quality++;
    }
  }

  protected decreaseQuality(item: Item): void {
    if (item.quality > 0) {
      item.quality--;
    }
  }

  protected decrementSellIn(item: Item): void {
    item.sellIn--;
  }
}

export class NormalItemUpdater extends ItemUpdater {
  update(item: Item): void {
    this.decreaseQuality(item);
    this.decrementSellIn(item);

    if (item.sellIn < 0) {
      this.decreaseQuality(item);
    }
  }
}

export class AgedBrieUpdater extends ItemUpdater {
  update(item: Item): void {
    this.increaseQuality(item);
    this.decrementSellIn(item);

    if (item.sellIn < 0) {
      this.increaseQuality(item);
    }
  }
}

export class BackstagePassUpdater extends ItemUpdater {
  update(item: Item): void {
    this.increaseQuality(item);

    if (item.sellIn < 11) {
      this.increaseQuality(item);
    }

    if (item.sellIn < 6) {
      this.increaseQuality(item);
    }

    this.decrementSellIn(item);

    if (item.sellIn < 0) {
      item.quality = 0;
    }
  }
}

export class SulfurasUpdater extends ItemUpdater {
  update(): void {
    // Sulfuras is legendary: it never has to be sold and never loses quality.
  }
}
