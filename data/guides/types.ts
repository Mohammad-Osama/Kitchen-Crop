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

export type EquipmentItem = {
  id: Equipment;
  name: string;
};

export type VisualStartingPartTile = {
  id: string;
  parts: StartingPart[];
  label: string;
  examples: string;
  imageUrl: string;
};

export type VisualContainerTile = {
  id: ContainerType;
  label: string;
  note: string;
  imageUrl: string;
};

export type GuideStepRecord = {
  id: string;
  stepNumber: number;
  dayStart: number;
  dayEnd: number | null;
  title: string;
  imageUrl: string;
  cloudinaryPath: string;
  whatYouSee: string;
  whatToDo: string;
  tip?: string;
};

export type GuideRecord = {
  id: string;
  slug: string;
  title: string;
  startingPart: StartingPart;
  growingSpaces: GrowingSpace[];
  containerType: ContainerType;
  equipment: Equipment[];
  difficulty: Difficulty;
  daysMin: number;
  daysMax: number | null;
  status: PublishStatus;
  intro: string;
  outcomeNote: string;
  steps: GuideStepRecord[];
};

export type PlantRecord = {
  id: string;
  slug: string;
  name: string;
  category: PlantCategory;
  summary: string;
  imageUrl: string;
  status: PublishStatus;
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
