import type { AppLocale } from '@/i18n/config';

export type PublishStatus = 'DRAFT' | 'PUBLISHED' | 'ARCHIVED';

export type PlantCategory = 'VEGETABLE' | 'FRUIT' | 'HERB';

export type StartingPart =
  | 'SEED'
  | 'PIT'
  | 'ROOT_TOP'
  | 'STALK_BASE'
  | 'BULB'
  | 'TUBER'
  | 'STEM_CUTTING'
  | 'LEAF';

export type GrowingSpace =
  | 'KITCHEN_COUNTER'
  | 'WINDOWSILL'
  | 'INDOORS'
  | 'BALCONY';

export type ContainerType =
  | 'SHALLOW_DISH'
  | 'WATER_JAR'
  | 'DAMP_TOWEL_POUCH'
  | 'SMALL_POT'
  | 'DEEP_POT';

export type Equipment =
  | 'KNIFE'
  | 'CLEAN_WATER'
  | 'POTTING_MIX'
  | 'PAPER_TOWEL'
  | 'ZIP_BAG'
  | 'TOOTHPICKS'
  | 'SPRAY_BOTTLE'
  | 'DRAINAGE_SAUCER';

export type Difficulty = 'EASY' | 'MEDIUM' | 'HARD';

export type VisualStartingPartTile = {
  id: 'root-tops' | 'seeds-pits' | 'bulbs-stalks-tubers' | 'cuttings-leaves';
  parts: StartingPart[];
  imageUrl: string;
};

export type VisualContainerTile = {
  id: 'SHALLOW_DISH' | 'WATER_JAR' | 'DAMP_TOWEL_POUCH' | 'SMALL_POT';
  imageUrl: string;
};

export type GuideStepTranslationRecord = {
  locale: AppLocale;
  title: string;
  whatYouSee: string;
  whatToDo: string;
  tip?: string;
};

export type GuideStepRecord = {
  id: string;
  stepNumber: number;
  dayStart: number;
  dayEnd: number | null;
  imageUrl: string;
  cloudinaryPath: string;
  translations: Record<AppLocale, GuideStepTranslationRecord>;
};

export type GuideTranslationRecord = {
  locale: AppLocale;
  slug: string;
  title: string;
  intro: string;
  outcomeNote: string;
};

export type GuideRecord = {
  id: string;
  startingPart: StartingPart;
  growingSpaces: GrowingSpace[];
  containerType: ContainerType;
  equipment: Equipment[];
  difficulty: Difficulty;
  daysMin: number;
  daysMax: number | null;
  status: PublishStatus;
  translations: Record<AppLocale, GuideTranslationRecord>;
  steps: GuideStepRecord[];
};

export type PlantTranslationRecord = {
  locale: AppLocale;
  slug: string;
  name: string;
  summary: string;
};

export type PlantRecord = {
  id: string;
  category: PlantCategory;
  imageUrl: string;
  status: PublishStatus;
  translations: Record<AppLocale, PlantTranslationRecord>;
  guides: GuideRecord[];
};

export type StagingAsset = {
  id: string;
  label: string;
  localPath: string;
  downloadName: string;
  cloudinaryTarget: string;
  dimensions: string;
  aspectRatio: string;
};
