import { DEFAULT_LOCALE, type AppLocale } from '../i18n/config';
import { getDictionary } from '../i18n/dictionaries';
import { PLANTS_CATALOG } from '../data/guides/carrot';
import type {
  ContainerType,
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

    return publishedGuides.some((guide) => {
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

function safeDecodeSlug(rawSlug: string): string {
  try {
    return decodeURIComponent(rawSlug);
  } catch {
    return rawSlug;
  }
}

export function getPlantBySlug(
  slug: string,
  locale: AppLocale = DEFAULT_LOCALE
): PlantRecord | undefined {
  const decoded = safeDecodeSlug(slug);
  return getAllPlants().find(
    (plant) => plant.translations[locale]?.slug === decoded
  );
}

export function getActiveGuide(
  plant: PlantRecord,
  guideSlug?: string,
  locale: AppLocale = DEFAULT_LOCALE
): GuideRecord | undefined {
  const published = plant.guides.filter((g) => g.status === 'PUBLISHED');
  if (!published.length) return undefined;
  if (!guideSlug) return published[0];
  const decoded = safeDecodeSlug(guideSlug);
  return (
    published.find((guide) => guide.translations[locale]?.slug === decoded) ??
    published[0]
  );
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
  dayEnd: number | null,
  locale: AppLocale = DEFAULT_LOCALE
): string {
  const dict = getDictionary(locale);
  if (dayEnd === null || dayEnd <= dayStart) {
    return dict.guide.daySingle.replace('{day}', String(dayStart));
  }
  return dict.guide.dayRange
    .replace('{start}', String(dayStart))
    .replace('{end}', String(dayEnd));
}

export function formatDurationLabel(
  daysMin: number,
  daysMax: number | null,
  locale: AppLocale = DEFAULT_LOCALE
): string {
  const dict = getDictionary(locale);
  if (daysMax === null || daysMax <= daysMin) {
    return dict.guide.durationSingle.replace('{min}', String(daysMin));
  }
  return dict.guide.durationRange
    .replace('{min}', String(daysMin))
    .replace('{max}', String(daysMax));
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

export function getStagingAssets(
  locale: AppLocale = DEFAULT_LOCALE
): StagingAsset[] {
  const assets: StagingAsset[] = [];

  for (const plant of PLANTS_CATALOG) {
    const plantT = plant.translations[locale] ?? plant.translations[DEFAULT_LOCALE];
    for (const guide of plant.guides) {
      const guideT = guide.translations[locale] ?? guide.translations[DEFAULT_LOCALE];
      for (const step of guide.steps) {
        assets.push({
          id: step.id,
          label: `${plantT.name} · ${String(step.stepNumber).padStart(2, '0')} (${formatStepDayRange(step.dayStart, step.dayEnd, locale)})`,
          localPath: step.imageUrl,
          downloadName: `${guideT.slug}-step-${step.stepNumber}.jpg`,
          cloudinaryTarget: step.cloudinaryPath,
          dimensions: '1264 × 848 px',
          aspectRatio: '3:2',
        });
      }
    }
  }

  return assets;
}
