import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Box, Group, Stack, Text } from '@mantine/core';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { hasLocale } from 'next-intl';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import {
  CONTAINER_MAP,
  DIFFICULTY_MAP,
  EQUIPMENT_MAP,
  GROWING_SPACE_MAP,
  STARTING_PART_MAP,
} from '@/i18n/translation-maps';
import {
  DEFAULT_LOCALE,
  LOCALE_META,
  SUPPORTED_LOCALES,
  type AppLocale,
} from '@/i18n/config';
import { getDictionary } from '@/i18n/dictionaries';
import { Link, getPathname } from '@/i18n/navigation';
import { routing } from '@/i18n/routing';
import {
  formatDurationLabel,
  formatStepDayRange,
  getActiveGuide,
  getAllPlants,
  getPlantBySlug,
} from '@/lib/guides';
import { SURFACES } from '@/theme/tokens';
import {
  GuideCarousel,
  type LocalizedGuideView,
} from './_components/GuideCarousel/GuideCarousel';

export function generateStaticParams() {
  const plants = getAllPlants();
  const paramsList: { locale: AppLocale; slug: string }[] = [];

  for (const locale of SUPPORTED_LOCALES) {
    for (const plant of plants) {
      const slug = plant.translations[locale]?.slug;
      if (slug) {
        paramsList.push({ locale, slug });
      }
    }
  }

  return paramsList;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale: rawLocale, slug } = await params;
  const locale: AppLocale = hasLocale(routing.locales, rawLocale)
    ? rawLocale
    : DEFAULT_LOCALE;
  const plant = getPlantBySlug(slug, locale);

  if (!plant) {
    return {};
  }

  const guide = getActiveGuide(plant, undefined, locale);
  const plantT = plant.translations[locale];
  const guideT = guide ? guide.translations[locale] : null;
  const dict = getDictionary(locale);

  const title = guideT
    ? dict.meta.plantTitleTemplate
        .replace('{plant}', plantT.name)
        .replace('{guide}', guideT.title)
    : plantT.name;

  const description = guideT?.intro ?? plantT.summary;

  const languages: Partial<Record<AppLocale, string>> = {};
  for (const loc of SUPPORTED_LOCALES) {
    const locSlug = plant.translations[loc]?.slug;
    if (locSlug) {
      languages[loc] = getPathname({
        locale: loc,
        href: { pathname: '/plants/[slug]', params: { slug: locSlug } },
      });
    }
  }

  return {
    title,
    description,
    alternates: {
      canonical: getPathname({
        locale,
        href: { pathname: '/plants/[slug]', params: { slug: plantT.slug } },
      }),
      languages,
    },
    openGraph: {
      title,
      description,
      type: 'article',
    },
  };
}

export default async function PlantGuidePage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale: rawLocale, slug } = await params;
  if (!hasLocale(routing.locales, rawLocale)) {
    notFound();
  }

  const locale: AppLocale = rawLocale;
  setRequestLocale(locale);

  const plant = getPlantBySlug(slug, locale);
  if (!plant) {
    notFound();
  }

  const guide = getActiveGuide(plant, undefined, locale);
  if (!guide) {
    notFound();
  }

  const t = await getTranslations({ locale, namespace: 'guide' });
  const plantT = plant.translations[locale];
  const guideT = guide.translations[locale];
  const isRtl = LOCALE_META[locale].dir === 'rtl';

  const guideView: LocalizedGuideView = {
    plantName: plantT.name,
    guideTitle: guideT.title,
    guideIntro: guideT.intro,
    outcomeNote: guideT.outcomeNote,
    startingPartLabel:
      STARTING_PART_MAP.get(guide.startingPart)?.[locale].label ??
      guide.startingPart,
    containerLabel:
      CONTAINER_MAP.get(guide.containerType)?.[locale].label ??
      guide.containerType,
    durationLabel: formatDurationLabel(guide.daysMin, guide.daysMax, locale),
    difficultyLabel:
      DIFFICULTY_MAP.get(guide.difficulty)?.[locale].label ?? guide.difficulty,
    equipmentLabels: guide.equipment.map(
      (id) => EQUIPMENT_MAP.get(id)?.[locale].label ?? id
    ),
    growingSpaceLabels: guide.growingSpaces.map(
      (id) => GROWING_SPACE_MAP.get(id)?.[locale].label ?? id
    ),
    steps: guide.steps.map((step) => {
      const stepT = step.translations[locale];
      return {
        id: step.id,
        stepNumber: step.stepNumber,
        dayRangeLabel: formatStepDayRange(step.dayStart, step.dayEnd, locale),
        title: stepT.title,
        imageUrl: step.imageUrl,
        whatYouSee: stepT.whatYouSee,
        whatToDo: stepT.whatToDo,
        tip: stepT.tip,
      };
    }),
  };

  return (
    <Box maw={1440} mx="auto" px={{ base: 'md', md: 40, xl: 56 }} py="xl">
      <Stack gap="lg">
        <Group
          component="nav"
          aria-label={t('breadcrumbAriaLabel')}
          gap="xs"
          align="center"
        >
          <Link href="/" style={{ textDecoration: 'none' }}>
            <Group component="span" gap={6} align="center" c={SURFACES.accentText}>
              {isRtl ? (
                <ArrowRight size={16} strokeWidth={2} aria-hidden="true" />
              ) : (
                <ArrowLeft size={16} strokeWidth={2} aria-hidden="true" />
              )}
              <Text component="span" size="sm" fw={500} c={SURFACES.accentText}>
                {t('allGuides')}
              </Text>
            </Group>
          </Link>
          <Text component="span" size="sm" c={SURFACES.inkMuted} aria-hidden="true">
            /
          </Text>
          <Text component="span" size="sm" fw={500} c={SURFACES.ink}>
            {plantT.name}
          </Text>
        </Group>

        <GuideCarousel
          guide={guideView}
          storageKey={`guides:${plant.id}:${guide.id}`}
        />
      </Stack>
    </Box>
  );
}
