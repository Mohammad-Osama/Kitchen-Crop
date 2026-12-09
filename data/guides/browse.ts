import type { VisualContainerTile, VisualStartingPartTile } from './types';

export const STARTING_PART_TILES: VisualStartingPartTile[] = [
  {
    id: 'root-tops',
    parts: ['ROOT_TOP'],
    label: 'Root Tops',
    examples: 'Carrot, Beet, Turnip',
    imageUrl: '/images/browse/start-root-tops.jpg',
  },
  {
    id: 'seeds-pits',
    parts: ['SEED', 'PIT'],
    label: 'Seeds & Pits',
    examples: 'Citrus, Avocado, Date',
    imageUrl: '/images/browse/start-seeds-pits.jpg',
  },
  {
    id: 'bulbs-stalks-tubers',
    parts: ['BULB', 'STALK_BASE', 'TUBER'],
    label: 'Bulbs, Stalks & Tubers',
    examples: 'Scallion, Garlic, Potato',
    imageUrl: '/images/browse/start-bulbs-stalks.jpg',
  },
  {
    id: 'cuttings-leaves',
    parts: ['STEM_CUTTING', 'LEAF'],
    label: 'Cuttings & Leaves',
    examples: 'Mint, Basil, Rosemary',
    imageUrl: '/images/browse/start-stem-cuttings.jpg',
  },
];

export const CONTAINER_TILES: VisualContainerTile[] = [
  {
    id: 'SHALLOW_DISH',
    label: 'Shallow Dish',
    note: 'A saucer or small bowl holding 1–2 cm of water for cut crowns and stalk bases.',
    imageUrl: '/images/browse/setup-shallow-dish.jpg',
  },
  {
    id: 'WATER_JAR',
    label: 'Water Jar',
    note: 'A clean glass or jar for rooting herb stems, bulbs, and suspended pits.',
    imageUrl: '/images/browse/setup-water-jar.jpg',
  },
  {
    id: 'DAMP_TOWEL_POUCH',
    label: 'Damp Towel Pouch',
    note: 'A folded moist towel in a pouch to wake up citrus, date, or fruit seeds.',
    imageUrl: '/images/browse/setup-damp-towel.jpg',
  },
  {
    id: 'SMALL_POT',
    label: 'Small & Balcony Pots',
    note: 'Compact windowsill pots or deeper balcony containers with drainage.',
    imageUrl: '/images/browse/setup-small-pot.jpg',
  },
];
