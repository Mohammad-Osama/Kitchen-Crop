import { PLANTS_CATALOG } from '../data/guides/carrot';
import {
  CONTAINER_TYPE_LABELS,
  DIFFICULTY_LABELS,
  EQUIPMENT_CATALOG,
  GROWING_SPACE_LABELS,
  PLANT_CATEGORY_LABELS,
  STARTING_PART_LABELS,
} from '../data/guides/equipment';
import type {
  ContainerType,
  Equipment,
  EquipmentItem,
  GrowingSpace,
  GuideRecord,
  PlantCategory,
  PlantRecord,
  StagingAsset,
  StartingPart,
} from '../data/guides/types';

export function getAllPlants(): PlantRecord[] {
  return PLANTS_CATALOG.filter((plant) => plant.status === 'PUBLISHED');
}

export type PlantFilterCriteria = {
  category?: PlantCategory | null;
  startingParts?: StartingPart[] | null;
  growingSpace?: GrowingSpace | null;
  containerType?: ContainerType | null;
};

function matchesContainer(
  guideContainer: ContainerType,
  selectedContainer: ContainerType
): boolean {
  if (selectedContainer === 'SMALL_POT') {
    return guideContainer === 'SMALL_POT' || guideContainer === 'DEEP_POT';
  }
  return guideContainer === selectedContainer;
}

export function filterPlants(
  plants: PlantRecord[],
  criteria: PlantFilterCriteria
): PlantRecord[] {
  return plants.filter((plant) => {
    if (criteria.category && plant.category !== criteria.category) {
      return false;
    }

    const publishedGuides = plant.guides.filter((g) => g.status === 'PUBLISHED');
    if (publishedGuides.length === 0) return false;

    const matchingGuide = publishedGuides.some((guide) => {
      if (
        criteria.startingParts &&
        criteria.startingParts.length > 0 &&
        !criteria.startingParts.includes(guide.startingPart)
      ) {
        return false;
      }
      if (
        criteria.growingSpace &&
        !guide.growingSpaces.includes(criteria.growingSpace)
      ) {
        return false;
      }
      if (
        criteria.containerType &&
        !matchesContainer(guide.containerType, criteria.containerType)
      ) {
        return false;
      }
      return true;
    });

    return matchingGuide;
  });
}

export function countPlantsByCategory(
  plants: PlantRecord[],
  category: PlantCategory
): number {
  return plants.filter((plant) => plant.category === category).length;
}

export function countPlantsByStartingParts(
  plants: PlantRecord[],
  parts: StartingPart[]
): number {
  return plants.filter((plant) =>
    plant.guides.some(
      (guide) =>
        guide.status === 'PUBLISHED' && parts.includes(guide.startingPart)
    )
  ).length;
}

export function countPlantsByGrowingSpace(
  plants: PlantRecord[],
  space: GrowingSpace
): number {
  return plants.filter((plant) =>
    plant.guides.some(
      (guide) =>
        guide.status === 'PUBLISHED' && guide.growingSpaces.includes(space)
    )
  ).length;
}

export function countPlantsByContainer(
  plants: PlantRecord[],
  containerType: ContainerType
): number {
  return plants.filter((plant) =>
    plant.guides.some(
      (guide) =>
        guide.status === 'PUBLISHED' &&
        matchesContainer(guide.containerType, containerType)
    )
  ).length;
}

export function getPlantBySlug(slug: string): PlantRecord | undefined {
  return getAllPlants().find((plant) => plant.slug === slug);
}

export function getActiveGuide(
  plant: PlantRecord,
  guideSlug?: string
): GuideRecord | undefined {
  const published = plant.guides.filter((g) => g.status === 'PUBLISHED');
  if (!published.length) return undefined;
  if (!guideSlug) return published[0];
  return published.find((guide) => guide.slug === guideSlug) ?? published[0];
}

export function getGuideCoverImage(
  guide: GuideRecord,
  plant: PlantRecord
): string {
  const lastStep = [...guide.steps].sort(
    (a, b) => b.stepNumber - a.stepNumber
  )[0];
  return lastStep?.imageUrl ?? plant.imageUrl;
}

export function formatStepDayRange(
  dayStart: number,
  dayEnd: number | null
): string {
  if (dayEnd === null || dayEnd <= dayStart) {
    return `Day ${dayStart}`;
  }
  return `Days ${dayStart}–${dayEnd}`;
}

export function formatDurationLabel(
  daysMin: number,
  daysMax: number | null
): string {
  if (daysMax === null || daysMax <= daysMin) {
    return `${daysMin} days`;
  }
  return `${daysMin}–${daysMax} days`;
}

export function getEquipmentItems(ids: Equipment[]): EquipmentItem[] {
  return ids.map((id) => EQUIPMENT_CATALOG[id]).filter(Boolean);
}

export function getPlantCategoryLabel(category: PlantCategory): string {
  return PLANT_CATEGORY_LABELS.get(category) ?? category;
}

export function getStartingPartLabel(part: StartingPart): string {
  return STARTING_PART_LABELS.get(part) ?? part;
}

export function getGrowingSpaceLabel(space: GrowingSpace): string {
  return GROWING_SPACE_LABELS.get(space) ?? space;
}

export function getContainerTypeLabel(container: ContainerType): string {
  return CONTAINER_TYPE_LABELS.get(container) ?? container;
}

export function getDifficultyLabel(difficulty: GuideRecord['difficulty']): string {
  return DIFFICULTY_LABELS.get(difficulty) ?? difficulty;
}

export function calculateCompletionStats(
  completedStepIds: string[],
  totalSteps: number
): { completedCount: number; totalCount: number; percentage: number } {
  const safeTotal = Math.max(0, totalSteps);
  const uniqueCompleted = new Set(completedStepIds).size;
  const clampedCompleted = Math.min(uniqueCompleted, safeTotal);
  const percentage =
    safeTotal === 0 ? 0 : Math.round((clampedCompleted / safeTotal) * 100);

  return {
    completedCount: clampedCompleted,
    totalCount: safeTotal,
    percentage,
  };
}

export function getStagingAssets(): StagingAsset[] {
  const assets: StagingAsset[] = [];

  for (const plant of PLANTS_CATALOG) {
    for (const guide of plant.guides) {
      for (const step of guide.steps) {
        assets.push({
          id: step.id,
          label: `${plant.name} · Step ${step.stepNumber} (${formatStepDayRange(step.dayStart, step.dayEnd)})`,
          localPath: step.imageUrl,
          downloadName: `${guide.slug}-step-${step.stepNumber}.jpg`,
          cloudinaryTarget: step.cloudinaryPath,
          dimensions: '1264 × 848 px',
          aspectRatio: '3:2',
        });
      }
    }
  }

  return assets;
}
