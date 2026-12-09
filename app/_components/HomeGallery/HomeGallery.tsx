'use client';

import { useState } from 'react';
import Link from 'next/link';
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
import { ArrowRight, RotateCcw } from 'lucide-react';
import { CONTAINER_TILES, STARTING_PART_TILES } from '@/data/guides/browse';
import {
  GROWING_SPACE_LABELS,
  PLANT_CATEGORY_LABELS,
} from '@/data/guides/equipment';
import type {
  ContainerType,
  GrowingSpace,
  PlantCategory,
  PlantRecord,
} from '@/data/guides/types';
import {
  countPlantsByCategory,
  countPlantsByContainer,
  countPlantsByGrowingSpace,
  countPlantsByStartingParts,
  filterPlants,
  formatDurationLabel,
  getContainerTypeLabel,
  getGrowingSpaceLabel,
  getGuideCoverImage,
  getPlantCategoryLabel,
  getStartingPartLabel,
} from '@/lib/guides';
import classes from './HomeGallery.module.css';

type HomeGalleryProps = {
  plants: PlantRecord[];
};

const CATEGORIES: PlantCategory[] = ['VEGETABLE', 'FRUIT', 'HERB'];
const SPACES: GrowingSpace[] = [
  'KITCHEN_COUNTER',
  'WINDOWSILL',
  'INDOORS',
  'BALCONY',
];

export function HomeGallery({ plants }: HomeGalleryProps) {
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
    STARTING_PART_TILES.find((tile) => tile.id === selectedPartTileId) ?? null;

  const visiblePlants = filterPlants(plants, {
    category: selectedCategory,
    startingParts: activePartTile?.parts ?? null,
    growingSpace: selectedSpace,
    containerType: selectedContainer,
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
                  HOMEGROWN GUIDES · COUNTERS, WINDOWSILLS & BALCONY POTS
                </Text>
                <Title
                  order={1}
                  fz={{ base: 32, md: 44 }}
                  lh={1.08}
                  c="#162119"
                >
                  Grow everyday scraps, seeds, and small pots at home.
                </Title>
              </Stack>

              <Text size="md" c="#4a5b50" maw={430} lh={1.6}>
                Clear photo-led steps for starting produce in shallow dishes, water
                jars, damp paper towels, and compact indoor or balcony pots.
              </Text>
            </Group>

            <Grid gap="md" align="stretch">
              <Grid.Col span={{ base: 12, md: 8 }}>
                <Image
                  src="/images/carrot-top/step-5.jpg"
                  alt="Carrot"
                  h={{ base: 230, md: 360 }}
                  radius="md"
                  fit="cover"
                />
              </Grid.Col>
              <Grid.Col span={{ base: 12, md: 4 }}>
                <Stack gap="md" h="100%">
                  <Image
                    src="/images/browse/setup-water-jar.jpg"
                    alt="Water Jar"
                    h={172}
                    radius="md"
                    fit="cover"
                  />
                  <Image
                    src="/images/browse/setup-small-pot.jpg"
                    alt="Small Pot"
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
                  Plant Category
                </Text>
                <Group gap="xs" wrap="wrap">
                  {CATEGORIES.map((category) => {
                    const isSelected = selectedCategory === category;
                    const count = countPlantsByCategory(plants, category);
                    return (
                      <Button
                        key={category}
                        size="xs"
                        variant={isSelected ? 'filled' : 'default'}
                        aria-pressed={isSelected}
                        onClick={() =>
                          setSelectedCategory((prev) =>
                            prev === category ? null : category
                          )
                        }
                      >
                        {PLANT_CATEGORY_LABELS.get(category)} ({count})
                      </Button>
                    );
                  })}
                </Group>
              </Stack>

              <Stack gap="xs">
                <Text size="xs" fw={700} c="#455c4e">
                  Where You Grow
                </Text>
                <Group gap="xs" wrap="wrap">
                  {SPACES.map((space) => {
                    const isSelected = selectedSpace === space;
                    const count = countPlantsByGrowingSpace(plants, space);
                    return (
                      <Button
                        key={space}
                        size="xs"
                        variant={isSelected ? 'filled' : 'default'}
                        aria-pressed={isSelected}
                        onClick={() =>
                          setSelectedSpace((prev) =>
                            prev === space ? null : space
                          )
                        }
                      >
                        {GROWING_SPACE_LABELS.get(space)} ({count})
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
                  Reset filters
                </Button>
              ) : null}
            </Group>

            {/* Starting Part Photo Scrim Tiles */}
            <Stack gap="md">
              <Stack gap={2}>
                <Title order={2} fz={28} c="#162119">
                  Browse by Starting Part
                </Title>
                <Text size="sm" c="#4a5b50">
                  Pick the part you have in hand to filter matching guides.
                </Text>
              </Stack>

              <SimpleGrid cols={{ base: 1, sm: 2, lg: 4 }} spacing="md">
                {STARTING_PART_TILES.map((tile) => {
                  const isSelected = selectedPartTileId === tile.id;
                  const count = countPlantsByStartingParts(plants, tile.parts);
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
                          {count > 0 ? `${count} guide` : 'Upcoming'} ·{' '}
                          {tile.examples}
                        </Text>
                        <Text
                          fz={20}
                          fw={600}
                          c="#ffffff"
                          style={{
                            fontFamily: 'var(--font-display), Georgia, serif',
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
                  Browse by Container
                </Title>
                <Text size="sm" c="#4a5b50">
                  Filter by shallow dish, glass jar, damp paper towel, or small
                  indoor and balcony pots.
                </Text>
              </Stack>

              <SimpleGrid cols={{ base: 1, sm: 2, lg: 4 }} spacing="md">
                {CONTAINER_TILES.map((setup) => {
                  const isSelected = selectedContainer === setup.id;
                  const count = countPlantsByContainer(plants, setup.id);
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
                          {count > 0 ? `${count} guide` : 'Upcoming'}
                        </Text>
                        <Text
                          fz={20}
                          fw={600}
                          c="#ffffff"
                          style={{
                            fontFamily: 'var(--font-display), Georgia, serif',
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
              {hasFilter ? 'Matching Guides' : 'Start With Carrot'}
            </Title>

            {visiblePlants.length > 0 ? (
              <Stack gap="lg">
                {visiblePlants.map((plant) => {
                  const guide = plant.guides[0];
                  if (!guide) return null;
                  const guideCoverUrl = getGuideCoverImage(guide, plant);
                  const spaceLabels = guide.growingSpaces
                    .map((space) => getGrowingSpaceLabel(space))
                    .join(' · ');

                  return (
                    <Box key={plant.id} className={classes.storyBand}>
                      <Grid gap={0} align="stretch">
                        <Grid.Col span={{ base: 12, md: 6 }}>
                          <Image
                            src={guideCoverUrl}
                            alt={`${plant.name} — ${guide.title}`}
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
                              {getPlantCategoryLabel(plant.category)} ·{' '}
                              {getStartingPartLabel(guide.startingPart)} ·{' '}
                              {getContainerTypeLabel(guide.containerType)} ·{' '}
                              {formatDurationLabel(
                                guide.daysMin,
                                guide.daysMax
                              )}
                            </Text>
                            <Title order={3} fz={{ base: 26, md: 32 }} c="#162119">
                              {plant.name}: {guide.title}
                            </Title>
                            <Text size="md" c="#425448" lh={1.65} maw={520}>
                              {guide.intro}
                            </Text>
                            <Text size="xs" c="#536358">
                              <strong>Where it grows:</strong> {spaceLabels}
                            </Text>
                            <Group pt="xs">
                              <Button
                                component={Link}
                                href={`/plants/${plant.slug}`}
                                size="md"
                                rightSection={
                                  <ArrowRight
                                    size={16}
                                    strokeWidth={2}
                                    aria-hidden="true"
                                  />
                                }
                              >
                                Open Step Carousel
                              </Button>
                            </Group>
                          </Stack>
                        </Grid.Col>
                      </Grid>
                    </Box>
                  );
                })}
              </Stack>
            ) : (
              <Box p="xl" bg="#f4f8f5" bdrs="md">
                <Group justify="space-between" align="center" wrap="wrap" gap="md">
                  <Text size="sm" c="#3f5045">
                    No guides match that filter yet—reset to view the Carrot
                    guide.
                  </Text>
                  <Button size="xs" variant="default" onClick={resetFilters}>
                    Show Carrot Guide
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
