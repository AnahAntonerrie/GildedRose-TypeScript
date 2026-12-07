# Gilded Rose Kata - TypeScript

TypeScript implementation of the Gilded Rose refactoring kata, protected by
characterization tests and refactored with one updater per item type.

## Requirements

- Node.js 18+
- npm

## Install

```shell
npm install
```

## Run the tests

```shell
npm test
```

The test suite contains 18 characterization tests covering normal items,
Aged Brie, Sulfuras, Backstage passes, the current Conjured behaviour, and
independent item updates.

## Run the inventory fixture

```shell
npm run fixture -- 10
```

## Structure

```text
app/
  gilded-rose.ts
  item-updaters.ts
test/
  golden-master-text-test.ts
  vitest/
    gilded-rose.spec.ts
```

`Item` is unchanged. `GildedRose` delegates each item update to the updater
matching its type.
