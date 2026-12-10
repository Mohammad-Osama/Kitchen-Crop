import type { VisualContainerTile, VisualStartingPartTile } from './types';

export const STARTING_PART_TILES: VisualStartingPartTile[] = [
  {
    id: 'root-tops',
    parts: ['ROOT_TOP'],
    imageUrl: '/images/browse/start-root-tops.jpg',
  },
  {
    id: 'seeds-pits',
    parts: ['SEED', 'PIT'],
    imageUrl: '/images/browse/start-seeds-pits.jpg',
  },
  {
    id: 'bulbs-stalks-tubers',
    parts: ['BULB', 'STALK_BASE', 'TUBER'],
    imageUrl: '/images/browse/start-bulbs-stalks.jpg',
  },
  {
    id: 'cuttings-leaves',
    parts: ['STEM_CUTTING', 'LEAF'],
    imageUrl: '/images/browse/start-stem-cuttings.jpg',
  },
];

export const CONTAINER_TILES: VisualContainerTile[] = [
  {
    id: 'SHALLOW_DISH',
    imageUrl: '/images/browse/setup-shallow-dish.jpg',
  },
  {
    id: 'WATER_JAR',
    imageUrl: '/images/browse/setup-water-jar.jpg',
  },
  {
    id: 'DAMP_TOWEL_POUCH',
    imageUrl: '/images/browse/setup-damp-towel.jpg',
  },
  {
    id: 'SMALL_POT',
    imageUrl: '/images/browse/setup-small-pot.jpg',
  },
];
