'use client';

import { useState } from 'react';
import {
  Box,
  Button,
  Grid,
  Group,
  Image,
  SimpleGrid,
  Stack,
  Text,
  Title,
  UnstyledButton,
} from '@mantine/core';
import { ArrowLeft, ArrowRight, RotateCcw } from 'lucide-react';
import { useLocale, useTranslations } from 'next-intl';
import type {
  ContainerType,
  GrowingSpace,
  PlantCategory,
  StartingPart,
  VisualContainerTile,
  VisualStartingPartTile,
} from '@/data/guides/types';
import { LOCALE_META, type AppLocale } from '@/i18n/config';
import { Link } from '@/i18n/navigation';
import classes from './HomeGallery.module.css';

export type HomeFilterOption<T extends string> = {
  value: T;
  label: string;
  count: number;
};

export type HomeStartingPartTile = {
  id: VisualStartingPartTile['id'];
  parts: StartingPart[];
  label: string;
  examples: string;
  imageUrl: string;
  count: number;
};

export type HomeContainerTile = {
  id: VisualContainerTile['id'];
  label: string;
  imageUrl: string;
  count: number;
};

export type HomePlantCard = {
  id: string;
  slug: string;
  name: string;
  category: PlantCategory;
  categoryLabel: string;
  guideTitle: string;
  guideIntro: string;
  startingPart: StartingPart;
  startingPartLabel: string;
  growingSpaces: GrowingSpace[];
  growingSpaceLabels: string[];
  containerType: ContainerType;
  containerLabel: string;
  durationLabel: string;
  coverImageUrl: string;
};

type HomeGalleryProps = {
  plantCards: HomePlantCard[];
  categoryOptions: HomeFilterOption<PlantCategory>[];
  spaceOptions: HomeFilterOption<GrowingSpace>[];
  startingPartTiles: HomeStartingPartTile[];
  containerTiles: HomeContainerTile[];
};

export function HomeGallery({
  plantCards,
  categoryOptions,
  spaceOptions,
  startingPartTiles,
  containerTiles,
}: HomeGalleryProps) {
  const locale = useLocale() as AppLocale;
  const t = useTranslations('home');
  const isRtl = LOCALE_META[locale].dir === 'rtl';

  const [selectedCategory, setSelectedCategory] = useState<PlantCategory | null>(
    null
  );
  const [selectedPartTileId, setSelectedPartTileId] = useState<string | null>(
    null
  );
  const [selectedSpace, setSelectedSpace] = useState<GrowingSpace | null>(null);
  const [selectedContainer, setSelectedContainer] =
    useState<ContainerType | null>(null);

  const activePartTile =
    startingPartTiles.find((tile) => tile.id === selectedPartTileId) ?? null;

  const visibleCards = plantCards.filter((card) => {
    if (selectedCategory && card.category !== selectedCategory) return false;
    if (
      activePartTile &&
      !activePartTile.parts.includes(card.startingPart)
    ) {
      return false;
    }
    if (selectedSpace && !card.growingSpaces.includes(selectedSpace)) {
      return false;
    }
    if (selectedContainer) {
      if (selectedContainer === 'SMALL_POT') {
        if (
          card.containerType !== 'SMALL_POT' &&
          card.containerType !== 'DEEP_POT'
        ) {
          return false;
        }
      } else if (card.containerType !== selectedContainer) {
        return false;
      }
    }
    return true;
  });

  const hasFilter =
    selectedCategory !== null ||
    selectedPartTileId !== null ||
    selectedSpace !== null ||
    selectedContainer !== null;

  const resetFilters = () => {
    setSelectedCategory(null);
    setSelectedPartTileId(null);
    setSelectedSpace(null);
    setSelectedContainer(null);
  };

  return (
    <Box>
      {/* Band 1: Full-Bleed White Gallery Opener + Wide 3-Photo Mosaic */}
      <Box bg="#ffffff" py="lg">
        <Box maw={1440} mx="auto" px={{ base: 'md', md: 40, xl: 56 }}>
          <Stack gap="lg">
            <Group justify="space-between" align="flex-end" wrap="wrap" gap="lg">
              <Stack gap={6} maw={680}>
                <Text size="xs" fw={700} c="#19754b">
                  {t('eyebrow')}
                </Text>
                <Title
                  order={1}
                  fz={{ base: 32, md: 44 }}
                  c="#162119"
                >
                  {t('headline')}
                </Title>
              </Stack>

              <Text size="md" c="#4a5b50" maw={430} lh={1.6}>
                {t('subheadline')}
              </Text>
            </Group>

            <Grid gap="md" align="stretch">
              <Grid.Col span={{ base: 12, md: 8 }}>
                <Image
                  src="/images/carrot-top/step-5.jpg"
                  alt={t('mosaicAlts.carrot')}
                  h={{ base: 230, md: 360 }}
                  radius="md"
                  fit="cover"
                />
              </Grid.Col>
              <Grid.Col span={{ base: 12, md: 4 }}>
                <Stack gap="md" h="100%">
                  <Image
                    src="/images/browse/setup-water-jar.jpg"
                    alt={t('mosaicAlts.waterJar')}
                    h={172}
                    radius="md"
                    fit="cover"
                  />
                  <Image
                    src="/images/browse/setup-small-pot.jpg"
                    alt={t('mosaicAlts.smallPot')}
                    h={172}
                    radius="md"
                    fit="cover"
                  />
                </Stack>
              </Grid.Col>
            </Grid>
          </Stack>
        </Box>
      </Box>

      {/* Band 2: Soft Eucalyptus Band with Category/Space Filters & Photo Scrim Tiles */}
      <Box bg="#ebf1ec" py={44}>
        <Box maw={1440} mx="auto" px={{ base: 'md', md: 40, xl: 56 }}>
          <Stack gap={36}>
            {/* Quick Plant Category & Growing Space Bar */}
            <Group
              justify="space-between"
              align="flex-end"
              wrap="wrap"
              gap="lg"
              p="md"
              bg="#ffffff"
              bdrs="md"
              style={{ border: '1px solid #d7e2da' }}
            >
              <Stack gap="xs">
                <Text size="xs" fw={700} c="#455c4e">
                  {t('filters.categoryLabel')}
                </Text>
                <Group gap="xs" wrap="wrap">
                  {categoryOptions.map((option) => {
                    const isSelected = selectedCategory === option.value;
                    return (
                      <Button
                        key={option.value}
                        size="xs"
                        variant={isSelected ? 'filled' : 'default'}
                        aria-pressed={isSelected}
                        onClick={() =>
                          setSelectedCategory((prev) =>
                            prev === option.value ? null : option.value
                          )
                        }
                      >
                        {option.label} ({option.count})
                      </Button>
                    );
                  })}
                </Group>
              </Stack>

              <Stack gap="xs">
                <Text size="xs" fw={700} c="#455c4e">
                  {t('filters.spaceLabel')}
                </Text>
                <Group gap="xs" wrap="wrap">
                  {spaceOptions.map((option) => {
                    const isSelected = selectedSpace === option.value;
                    return (
                      <Button
                        key={option.value}
                        size="xs"
                        variant={isSelected ? 'filled' : 'default'}
                        aria-pressed={isSelected}
                        onClick={() =>
                          setSelectedSpace((prev) =>
                            prev === option.value ? null : option.value
                          )
                        }
                      >
                        {option.label} ({option.count})
                      </Button>
                    );
                  })}
                </Group>
              </Stack>

              {hasFilter ? (
                <Button
                  size="xs"
                  variant="subtle"
                  leftSection={
                    <RotateCcw size={14} strokeWidth={2} aria-hidden="true" />
                  }
                  onClick={resetFilters}
                >
                  {t('filters.reset')}
                </Button>
              ) : null}
            </Group>

            {/* Starting Part Photo Scrim Tiles */}
            <Stack gap="md">
              <Stack gap={2}>
                <Title order={2} fz={28} c="#162119">
                  {t('startingPartSection.heading')}
                </Title>
                <Text size="sm" c="#4a5b50">
                  {t('startingPartSection.subtitle')}
                </Text>
              </Stack>

              <SimpleGrid cols={{ base: 1, sm: 2, lg: 4 }} spacing="md">
                {startingPartTiles.map((tile) => {
                  const isSelected = selectedPartTileId === tile.id;
                  return (
                    <UnstyledButton
                      key={tile.id}
                      type="button"
                      aria-pressed={isSelected}
                      className={`${classes.photoTile} ${
                        isSelected ? classes.photoTileSelected : ''
                      }`}
                      onClick={() =>
                        setSelectedPartTileId((prev) =>
                          prev === tile.id ? null : tile.id
                        )
                      }
                    >
                      <Image
                        src={tile.imageUrl}
                        alt={tile.label}
                        h={240}
                        radius={0}
                        fit="cover"
                      />
                      <Box className={classes.photoScrim}>
                        <Text size="xs" fw={600} c="#cce8d6">
                          {tile.count > 0
                            ? t('startingPartSection.tileSubtitleLive', {
                                count: tile.count,
                                examples: tile.examples,
                              })
                            : t('startingPartSection.tileSubtitleSoon', {
                                examples: tile.examples,
                              })}
                        </Text>
                        <Text
                          fz={20}
                          fw={600}
                          c="#ffffff"
                          style={{
                            fontFamily:
                              'var(--font-display), var(--font-arabic), Georgia, serif',
                          }}
                        >
                          {tile.label}
                        </Text>
                      </Box>
                    </UnstyledButton>
                  );
                })}
              </SimpleGrid>
            </Stack>

            {/* Household Container Photo Scrim Tiles */}
            <Stack gap="md">
              <Stack gap={2}>
                <Title order={2} fz={28} c="#162119">
                  {t('containerSection.heading')}
                </Title>
                <Text size="sm" c="#4a5b50">
                  {t('containerSection.subtitle')}
                </Text>
              </Stack>

              <SimpleGrid cols={{ base: 1, sm: 2, lg: 4 }} spacing="md">
                {containerTiles.map((setup) => {
                  const isSelected = selectedContainer === setup.id;
                  return (
                    <UnstyledButton
                      key={setup.id}
                      type="button"
                      aria-pressed={isSelected}
                      className={`${classes.photoTile} ${
                        isSelected ? classes.photoTileSelected : ''
                      }`}
                      onClick={() =>
                        setSelectedContainer((prev) =>
                          prev === setup.id ? null : setup.id
                        )
                      }
                    >
                      <Image
                        src={setup.imageUrl}
                        alt={setup.label}
                        h={220}
                        radius={0}
                        fit="cover"
                      />
                      <Box className={classes.photoScrim}>
                        <Text size="xs" fw={600} c="#cce8d6">
                          {setup.count === 1
                            ? t('containerSection.guideCountSingle', {
                                count: setup.count,
                              })
                            : setup.count > 1
                              ? t('containerSection.guideCountPlural', {
                                  count: setup.count,
                                })
                              : t('containerSection.upcoming')}
                        </Text>
                        <Text
                          fz={20}
                          fw={600}
                          c="#ffffff"
                          style={{
                            fontFamily:
                              'var(--font-display), var(--font-arabic), Georgia, serif',
                          }}
                        >
                          {setup.label}
                        </Text>
                      </Box>
                    </UnstyledButton>
                  );
                })}
              </SimpleGrid>
            </Stack>
          </Stack>
        </Box>
      </Box>

      {/* Band 3: Full-Width Featured Guide Strip */}
      <Box bg="#ffffff" py={44}>
        <Box maw={1440} mx="auto" px={{ base: 'md', md: 40, xl: 56 }}>
          <Stack gap="lg">
            <Title order={2} fz={28} c="#162119">
              {hasFilter
                ? t('resultsSection.filteredHeading')
                : t('resultsSection.defaultHeading')}
            </Title>

            {visibleCards.length > 0 ? (
              <Stack gap="lg">
                {visibleCards.map((card) => (
                  <Box key={card.id} className={classes.storyBand}>
                    <Grid gap={0} align="stretch">
                      <Grid.Col span={{ base: 12, md: 6 }}>
                        <Image
                          src={card.coverImageUrl}
                          alt={`${card.name} — ${card.guideTitle}`}
                          h={{ base: 240, md: 360 }}
                          radius={0}
                          fit="cover"
                        />
                      </Grid.Col>
                      <Grid.Col span={{ base: 12, md: 6 }}>
                        <Stack
                          justify="center"
                          gap="md"
                          p={{ base: 'lg', md: 40 }}
                          h="100%"
                          bg="#f7faf8"
                        >
                          <Text size="xs" fw={700} c="#19754b">
                            {card.categoryLabel} · {card.startingPartLabel} ·{' '}
                            {card.containerLabel} · {card.durationLabel}
                          </Text>
                          <Title order={3} fz={{ base: 26, md: 32 }} c="#162119">
                            {card.name}: {card.guideTitle}
                          </Title>
                          <Text size="md" c="#425448" lh={1.65} maw={520}>
                            {card.guideIntro}
                          </Text>
                          <Text size="xs" c="#536358">
                            <strong>{t('resultsSection.whereItGrows')}</strong>{' '}
                            {card.growingSpaceLabels.join(' · ')}
                          </Text>
                          <Group pt="xs">
                            <Button
                              component={Link}
                              href={{
                                pathname: '/plants/[slug]',
                                params: { slug: card.slug },
                              }}
                              size="md"
                              rightSection={
                                isRtl ? (
                                  <ArrowLeft
                                    size={16}
                                    strokeWidth={2}
                                    aria-hidden="true"
                                  />
                                ) : (
                                  <ArrowRight
                                    size={16}
                                    strokeWidth={2}
                                    aria-hidden="true"
                                  />
                                )
                              }
                            >
                              {t('resultsSection.openCarouselCta')}
                            </Button>
                          </Group>
                        </Stack>
                      </Grid.Col>
                    </Grid>
                  </Box>
                ))}
              </Stack>
            ) : (
              <Box p="xl" bg="#f4f8f5" bdrs="md">
                <Group justify="space-between" align="center" wrap="wrap" gap="md">
                  <Text size="sm" c="#3f5045">
                    {t('resultsSection.emptyMessage')}
                  </Text>
                  <Button size="xs" variant="default" onClick={resetFilters}>
                    {t('resultsSection.emptyResetCta')}
                  </Button>
                </Group>
              </Box>
            )}
          </Stack>
        </Box>
      </Box>
    </Box>
  );
}
