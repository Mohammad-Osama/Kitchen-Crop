'use client';

import { useEffect, useMemo, useState, useSyncExternalStore } from 'react';
import { Carousel } from '@mantine/carousel';
import type { EmblaCarouselType } from 'embla-carousel';
import {
  Box,
  Button,
  Card,
  Group,
  Image,
  Progress,
  SimpleGrid,
  Stack,
  Text,
  Title,
} from '@mantine/core';
import { Check, ChevronLeft, ChevronRight, RotateCcw } from 'lucide-react';
import type {
  EquipmentItem,
  GuideRecord,
  PlantRecord,
} from '@/data/guides/types';
import {
  calculateCompletionStats,
  formatDurationLabel,
  formatStepDayRange,
  getContainerTypeLabel,
  getDifficultyLabel,
  getGrowingSpaceLabel,
  getStartingPartLabel,
} from '@/lib/guides';
import { SURFACES } from '@/theme/tokens';
import classes from './GuideCarousel.module.css';

const CAROUSEL_EMBLA_OPTIONS = {
  loop: false,
  align: 'start',
  containScroll: 'trimSnaps',
} as const;

type GuideCarouselProps = {
  plant: PlantRecord;
  guide: GuideRecord;
  equipmentItems: EquipmentItem[];
  storageKey: string;
};

const PROGRESS_EVENT = 'guide-progress-change';

export function GuideCarousel({
  plant,
  guide,
  equipmentItems,
  storageKey,
}: GuideCarouselProps) {
  const [embla, setEmbla] = useState<EmblaCarouselType | null>(null);
  const [activeSlide, setActiveSlide] = useState(0);

  const rawSaved = useSyncExternalStore(
    (onStoreChange) => {
      const handleStorage = (event: StorageEvent) => {
        if (event.key === null || event.key === storageKey) {
          onStoreChange();
        }
      };
      window.addEventListener('storage', handleStorage);
      window.addEventListener(PROGRESS_EVENT, onStoreChange);
      return () => {
        window.removeEventListener('storage', handleStorage);
        window.removeEventListener(PROGRESS_EVENT, onStoreChange);
      };
    },
    () => {
      try {
        return window.localStorage.getItem(storageKey) ?? '[]';
      } catch {
        return '[]';
      }
    },
    () => '[]'
  );

  const completedIds = useMemo<string[]>(() => {
    try {
      const parsed = JSON.parse(rawSaved);
      return Array.isArray(parsed)
        ? parsed.filter((item): item is string => typeof item === 'string')
        : [];
    } catch {
      return [];
    }
  }, [rawSaved]);

  const persistProgress = (nextIds: string[]) => {
    try {
      window.localStorage.setItem(storageKey, JSON.stringify(nextIds));
      window.dispatchEvent(new Event(PROGRESS_EVENT));
    } catch {
      // Ignore storage write errors
    }
  };

  const handleJumpToStep = (index: number) => {
    setActiveSlide(index);
    embla?.scrollTo(index);
  };

  useEffect(() => {
    if (embla && embla.selectedScrollSnap() !== activeSlide) {
      embla.scrollTo(activeSlide);
    }
  }, [embla, activeSlide]);

  const toggleStepDone = (stepId: string) => {
    const exists = completedIds.includes(stepId);
    const nextIds = exists
      ? completedIds.filter((id) => id !== stepId)
      : [...completedIds, stepId];
    persistProgress(nextIds);
  };

  const stats = calculateCompletionStats(completedIds, guide.steps.length);
  const containerLabel = getContainerTypeLabel(guide.containerType);
  const neededList = [
    containerLabel,
    ...equipmentItems.map((item) => item.name),
  ].join(' · ');
  const spaceLabels = guide.growingSpaces
    .map((space) => getGrowingSpaceLabel(space))
    .join(' · ');
  const activeStep = guide.steps[activeSlide];

  return (
    <Stack gap="lg">
      <Card p={{ base: 'md', md: 'xl' }}>
        <Stack gap="sm">
          <Text size="xs" fw={600} c={SURFACES.accentText}>
            {plant.name} · {getStartingPartLabel(guide.startingPart)} ·{' '}
            {containerLabel} · {formatDurationLabel(guide.daysMin, guide.daysMax)}{' '}
            · {getDifficultyLabel(guide.difficulty)}
          </Text>
          <Title order={1}>{guide.title}</Title>
          <Text size="md" lh={1.6} maw={760}>
            {guide.intro}
          </Text>

          <Box
            p="sm"
            bg={SURFACES.subtlePanel}
            bdrs="md"
            style={{ border: `1px solid ${SURFACES.border}` }}
          >
            <Text size="xs" c={SURFACES.ink}>
              <strong>What to expect:</strong> {guide.outcomeNote}
            </Text>
          </Box>

          <Group
            justify="space-between"
            align="center"
            wrap="wrap"
            gap="md"
            p="sm"
            bg={SURFACES.subtlePanel}
            bdrs="md"
            style={{ border: `1px solid ${SURFACES.border}` }}
          >
            <Text size="sm" c={SURFACES.ink}>
              <strong>What you need:</strong> {neededList}
            </Text>
            <Text size="xs" c={SURFACES.inkMuted}>
              <strong>Where it grows:</strong> {spaceLabels}
            </Text>
          </Group>
        </Stack>
      </Card>

      <Card p={{ base: 'md', md: 'lg' }}>
        <Stack gap="md">
          <Group justify="space-between" align="center" wrap="wrap" gap="sm">
            <Stack gap={4}>
              <Text size="sm" fw={600} c={SURFACES.ink}>
                Step {activeSlide + 1} of {guide.steps.length} ·{' '}
                {activeStep
                  ? formatStepDayRange(activeStep.dayStart, activeStep.dayEnd)
                  : ''}
              </Text>
              <Text size="xs" c={SURFACES.inkMuted}>
                {stats.completedCount} of {stats.totalCount} steps marked done
              </Text>
            </Stack>

            {stats.completedCount > 0 ? (
              <Button
                size="xs"
                variant="subtle"
                leftSection={
                  <RotateCcw size={14} strokeWidth={2} aria-hidden="true" />
                }
                onClick={() => persistProgress([])}
              >
                Reset
              </Button>
            ) : null}
          </Group>

          <Progress
            value={stats.percentage}
            size="sm"
            radius="xl"
            aria-label="Guide progress"
          />

          <Group gap="xs" wrap="wrap" role="tablist" aria-label="Step selector">
            {guide.steps.map((step, idx) => {
              const isCurrent = activeSlide === idx;
              const isDone = completedIds.includes(step.id);

              return (
                <Button
                  key={step.id}
                  role="tab"
                  aria-selected={isCurrent}
                  size="xs"
                  variant={isCurrent ? 'filled' : isDone ? 'light' : 'default'}
                  onClick={() => handleJumpToStep(idx)}
                >
                  Step {String(step.stepNumber).padStart(2, '0')} ·{' '}
                  {formatStepDayRange(step.dayStart, step.dayEnd)}
                </Button>
              );
            })}
          </Group>

          <Carousel
            getEmblaApi={setEmbla}
            onSlideChange={setActiveSlide}
            withControls
            withKeyboardEvents
            controlSize={36}
            controlsOffset={4}
            previousControlIcon={
              <ChevronLeft size={18} strokeWidth={2.2} aria-hidden="true" />
            }
            nextControlIcon={
              <ChevronRight size={18} strokeWidth={2.2} aria-hidden="true" />
            }
            previousControlProps={{ 'aria-label': 'Previous step' }}
            nextControlProps={{ 'aria-label': 'Next step' }}
            classNames={{ control: classes.carouselControl }}
            slideSize="100%"
            slideGap={0}
            emblaOptions={CAROUSEL_EMBLA_OPTIONS}
          >
            {guide.steps.map((step) => {
              const isDone = completedIds.includes(step.id);

              return (
                <Carousel.Slide key={step.id} className={classes.stepSlide}>
                  <SimpleGrid
                    cols={{ base: 1, md: 2 }}
                    spacing="xl"
                    px={{ base: 38, md: 52 }}
                    py={{ base: 'xs', md: 'md' }}
                  >
                    <Image
                      src={step.imageUrl}
                      alt={`${plant.name} — ${step.title}`}
                      mah={360}
                      fit="cover"
                    />

                    <Stack justify="space-between" gap="md">
                      <Stack gap="sm">
                        <Text size="xs" fw={600} c={SURFACES.accentText}>
                          Step {String(step.stepNumber).padStart(2, '0')} ·{' '}
                          {formatStepDayRange(step.dayStart, step.dayEnd)}
                        </Text>

                        <Title order={2} size="h3">
                          {step.title}
                        </Title>

                        <Stack gap={2}>
                          <Text size="xs" fw={600} c={SURFACES.ink}>
                            What you will see
                          </Text>
                          <Text size="sm" lh={1.6}>
                            {step.whatYouSee}
                          </Text>
                        </Stack>

                        <Stack gap={2}>
                          <Text size="xs" fw={600} c={SURFACES.ink}>
                            What to do
                          </Text>
                          <Text size="sm" lh={1.6}>
                            {step.whatToDo}
                          </Text>
                        </Stack>

                        {step.tip ? (
                          <Box
                            p="sm"
                            bg={SURFACES.subtlePanel}
                            bdrs="md"
                            style={{ border: `1px solid ${SURFACES.border}` }}
                          >
                            <Text size="xs" c={SURFACES.ink}>
                              <strong>Tip:</strong> {step.tip}
                            </Text>
                          </Box>
                        ) : null}
                      </Stack>

                      <Group pt="xs">
                        <Button
                          variant={isDone ? 'filled' : 'outline'}
                          leftSection={
                            <Check size={16} strokeWidth={2.2} aria-hidden="true" />
                          }
                          aria-pressed={isDone}
                          onClick={() => toggleStepDone(step.id)}
                        >
                          {isDone
                            ? `Step ${step.stepNumber} completed`
                            : `Mark step ${step.stepNumber} done`}
                        </Button>
                      </Group>
                    </Stack>
                  </SimpleGrid>
                </Carousel.Slide>
              );
            })}
          </Carousel>
        </Stack>
      </Card>
    </Stack>
  );
}
