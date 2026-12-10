import type { Metadata } from 'next';
import { hasLocale } from 'next-intl';
import { setRequestLocale } from 'next-intl/server';
import { CONTAINER_TILES, STARTING_PART_TILES } from '@/data/guides/browse';
import {
  CONTAINER_MAP,
  GROWING_SPACE_MAP,
  PLANT_CATEGORY_MAP,
  STARTING_PART_MAP,
  STARTING_PART_TILE_MAP,
} from '@/i18n/translation-maps';
import type { GrowingSpace, PlantCategory } from '@/data/guides/types';
import {
  DEFAULT_LOCALE,
  SUPPORTED_LOCALES,
  type AppLocale,
} from '@/i18n/config';
import { getDictionary } from '@/i18n/dictionaries';
import { getPathname } from '@/i18n/navigation';
import { routing } from '@/i18n/routing';
import {
  countPlantsByCategory,
  countPlantsByContainer,
  countPlantsByGrowingSpace,
  countPlantsByStartingParts,
  formatDurationLabel,
  getActiveGuide,
  getAllPlants,
  getGuideCoverImage,
} from '@/lib/guides';
import {
  HomeGallery,
  type HomePlantCard,
} from './_components/HomeGallery/HomeGallery';

const CATEGORIES: PlantCategory[] = ['VEGETABLE', 'FRUIT', 'HERB'];
const SPACES: GrowingSpace[] = [
  'KITCHEN_COUNTER',
  'WINDOWSILL',
  'INDOORS',
  'BALCONY',
];

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale: rawLocale } = await params;
  const locale: AppLocale = hasLocale(routing.locales, rawLocale)
    ? rawLocale
    : DEFAULT_LOCALE;
  const dict = getDictionary(locale);

  const languages = Object.fromEntries(
    SUPPORTED_LOCALES.map((loc) => [loc, getPathname({ locale: loc, href: '/' })])
  ) as Record<AppLocale, string>;

  return {
    title: dict.meta.homeTitle,
    description: dict.meta.homeDescription,
    alternates: {
      canonical: getPathname({ locale, href: '/' }),
      languages,
    },
  };
}

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: rawLocale } = await params;
  const locale: AppLocale = hasLocale(routing.locales, rawLocale)
    ? rawLocale
    : DEFAULT_LOCALE;
  setRequestLocale(locale);

  const plants = getAllPlants();

  const categoryOptions = CATEGORIES.map((category) => ({
    value: category,
    label: PLANT_CATEGORY_MAP.get(category)?.[locale].label ?? category,
    count: countPlantsByCategory(plants, category),
  }));

  const spaceOptions = SPACES.map((space) => ({
    value: space,
    label: GROWING_SPACE_MAP.get(space)?.[locale].label ?? space,
    count: countPlantsByGrowingSpace(plants, space),
  }));

  const startingPartTiles = STARTING_PART_TILES.map((tile) => {
    const copy = STARTING_PART_TILE_MAP.get(tile.id)![locale];
    return {
      id: tile.id,
      parts: tile.parts,
      label: copy.label,
      examples: copy.examples,
      imageUrl: tile.imageUrl,
      count: countPlantsByStartingParts(plants, tile.parts),
    };
  });

  const containerTiles = CONTAINER_TILES.map((tile) => ({
    id: tile.id,
    label: CONTAINER_MAP.get(tile.id)?.[locale].label ?? tile.id,
    imageUrl: tile.imageUrl,
    count: countPlantsByContainer(plants, tile.id),
  }));

  const plantCards: HomePlantCard[] = [];
  for (const plant of plants) {
    const guide = getActiveGuide(plant, undefined, locale);
    if (!guide) continue;

    const plantT = plant.translations[locale];
    const guideT = guide.translations[locale];

    plantCards.push({
      id: plant.id,
      slug: plantT.slug,
      name: plantT.name,
      category: plant.category,
      categoryLabel:
        PLANT_CATEGORY_MAP.get(plant.category)?.[locale].label ?? plant.category,
      guideTitle: guideT.title,
      guideIntro: guideT.intro,
      startingPart: guide.startingPart,
      startingPartLabel:
        STARTING_PART_MAP.get(guide.startingPart)?.[locale].label ??
        guide.startingPart,
      growingSpaces: guide.growingSpaces,
      growingSpaceLabels: guide.growingSpaces.map(
        (space) => GROWING_SPACE_MAP.get(space)?.[locale].label ?? space
      ),
      containerType: guide.containerType,
      containerLabel:
        CONTAINER_MAP.get(guide.containerType)?.[locale].label ??
        guide.containerType,
      durationLabel: formatDurationLabel(guide.daysMin, guide.daysMax, locale),
      coverImageUrl: getGuideCoverImage(guide, plant),
    });
  }

  return (
    <HomeGallery
      plantCards={plantCards}
      categoryOptions={categoryOptions}
      spaceOptions={spaceOptions}
      startingPartTiles={startingPartTiles}
      containerTiles={containerTiles}
    />
  );
}
