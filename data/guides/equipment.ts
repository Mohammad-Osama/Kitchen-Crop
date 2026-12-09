import type {
  ContainerType,
  Difficulty,
  Equipment,
  EquipmentItem,
  GrowingSpace,
  PlantCategory,
  StartingPart,
} from './types';

export const EQUIPMENT_CATALOG: Record<Equipment, EquipmentItem> = {
  KNIFE: { id: 'KNIFE', name: 'Clean kitchen knife' },
  CLEAN_WATER: { id: 'CLEAN_WATER', name: 'Fresh tap water' },
  POTTING_MIX: { id: 'POTTING_MIX', name: 'Loose potting mix' },
  PAPER_TOWEL: { id: 'PAPER_TOWEL', name: 'Plain paper towel' },
  ZIP_BAG: { id: 'ZIP_BAG', name: 'Resealable zip pouch' },
  TOOTHPICKS: { id: 'TOOTHPICKS', name: 'Wooden toothpicks' },
  SPRAY_BOTTLE: { id: 'SPRAY_BOTTLE', name: 'Water spray bottle' },
  DRAINAGE_SAUCER: { id: 'DRAINAGE_SAUCER', name: 'Drip saucer' },
};

export const PLANT_CATEGORY_LABELS = new Map<PlantCategory, string>([
  ['VEGETABLE', 'Vegetables'],
  ['FRUIT', 'Fruits'],
  ['HERB', 'Herbs'],
]);

export const STARTING_PART_LABELS = new Map<StartingPart, string>([
  ['SEED', 'Seed'],
  ['PIT', 'Pit'],
  ['ROOT_TOP', 'Root Top'],
  ['STALK_BASE', 'Stalk Base'],
  ['BULB', 'Bulb'],
  ['TUBER', 'Tuber'],
  ['STEM_CUTTING', 'Stem Cutting'],
  ['LEAF', 'Leaf'],
]);

export const GROWING_SPACE_LABELS = new Map<GrowingSpace, string>([
  ['KITCHEN_COUNTER', 'Kitchen Counter'],
  ['WINDOWSILL', 'Windowsill'],
  ['INDOORS', 'Indoor Spot'],
  ['BALCONY', 'Balcony'],
]);

export const CONTAINER_TYPE_LABELS = new Map<ContainerType, string>([
  ['SHALLOW_DISH', 'Shallow Dish'],
  ['WATER_JAR', 'Water Jar'],
  ['DAMP_TOWEL_POUCH', 'Damp Towel Pouch'],
  ['SMALL_POT', 'Small Pot'],
  ['DEEP_POT', 'Deep Pot'],
]);

export const DIFFICULTY_LABELS = new Map<Difficulty, string>([
  ['EASY', 'Easy'],
  ['MEDIUM', 'Medium'],
  ['HARD', 'Hard'],
]);
