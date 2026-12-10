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
import { useLocale, useTranslations } from 'next-intl';
import { LOCALE_META, type AppLocale } from '@/i18n/config';
import { calculateCompletionStats } from '@/lib/guides';
import { SURFACES } from '@/theme/tokens';
import classes from './GuideCarousel.module.css';

export type LocalizedGuideStep = {
  id: string;
  stepNumber: number;
  dayRangeLabel: string;
  title: string;
  imageUrl: string;
  whatYouSee: string;
  whatToDo: string;
  tip?: string;
};

export type LocalizedGuideView = {
  plantName: string;
  guideTitle: string;
  guideIntro: string;
  outcomeNote: string;
  startingPartLabel: string;
  containerLabel: string;
  durationLabel: string;
  difficultyLabel: string;
  equipmentLabels: string[];
  growingSpaceLabels: string[];
  steps: LocalizedGuideStep[];
};

type GuideCarouselProps = {
  guide: LocalizedGuideView;
  storageKey: string;
};

const PROGRESS_EVENT = 'guide-progress-change';

export function GuideCarousel({ guide, storageKey }: GuideCarouselProps) {
  const locale = useLocale() as AppLocale;
  const t = useTranslations('guide');
  const dir = LOCALE_META[locale].dir;
  const isRtl = dir === 'rtl';

  const [embla, setEmbla] = useState<EmblaCarouselType | null>(null);
  const [activeSlide, setActiveSlide] = useState(0);

  const emblaOptions = useMemo(
    () => ({
      loop: false,
      align: 'start' as const,
      containScroll: 'trimSnaps' as const,
      direction: dir,
    }),
    [dir]
  );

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
  const neededList = [guide.containerLabel, ...guide.equipmentLabels].join(' · ');
  const spaceLabels = guide.growingSpaceLabels.join(' · ');
  const activeStep = guide.steps[activeSlide];

  return (
    <Stack gap="lg">
      <Card p={{ base: 'md', md: 'xl' }}>
        <Stack gap="sm">
          <Text size="xs" fw={600} c={SURFACES.accentText}>
            {guide.plantName} · {guide.startingPartLabel} ·{' '}
            {guide.containerLabel} · {guide.durationLabel} ·{' '}
            {guide.difficultyLabel}
          </Text>
          <Title order={1}>{guide.guideTitle}</Title>
          <Text size="md" lh={1.65} maw={760}>
            {guide.guideIntro}
          </Text>

          <Box
            p="sm"
            bg={SURFACES.subtlePanel}
            bdrs="md"
            style={{ border: `1px solid ${SURFACES.border}` }}
          >
            <Text size="xs" c={SURFACES.ink}>
              <strong>{t('whatToExpect')}</strong> {guide.outcomeNote}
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
              <strong>{t('whatYouNeed')}</strong> {neededList}
            </Text>
            <Text size="xs" c={SURFACES.inkMuted}>
              <strong>{t('whereItGrows')}</strong> {spaceLabels}
            </Text>
          </Group>
        </Stack>
      </Card>

      <Card p={{ base: 'md', md: 'lg' }}>
        <Stack gap="md">
          <Group justify="space-between" align="center" wrap="wrap" gap="sm">
            <Stack gap={4}>
              <Text size="sm" fw={600} c={SURFACES.ink}>
                {t('stepOfTotal', {
                  current: activeSlide + 1,
                  total: guide.steps.length,
                  dayRange: activeStep?.dayRangeLabel ?? '',
                })}
              </Text>
              <Text size="xs" c={SURFACES.inkMuted}>
                {t('completedOfTotal', {
                  done: stats.completedCount,
                  total: stats.totalCount,
                })}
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
                {t('resetChecklist')}
              </Button>
            ) : null}
          </Group>

          <Progress
            value={stats.percentage}
            size="sm"
            radius="xl"
            aria-label={t('progressAriaLabel')}
          />

          <Group
            gap="xs"
            wrap="wrap"
            role="tablist"
            aria-label={t('stepSelectorAriaLabel')}
          >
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
                  {t('stepTabPrefix', {
                    number: String(step.stepNumber).padStart(2, '0'),
                    dayRange: step.dayRangeLabel,
                  })}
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
              isRtl ? (
                <ChevronRight size={18} strokeWidth={2.2} aria-hidden="true" />
              ) : (
                <ChevronLeft size={18} strokeWidth={2.2} aria-hidden="true" />
              )
            }
            nextControlIcon={
              isRtl ? (
                <ChevronLeft size={18} strokeWidth={2.2} aria-hidden="true" />
              ) : (
                <ChevronRight size={18} strokeWidth={2.2} aria-hidden="true" />
              )
            }
            previousControlProps={{ 'aria-label': t('previousStepAriaLabel') }}
            nextControlProps={{ 'aria-label': t('nextStepAriaLabel') }}
            classNames={{ control: classes.carouselControl }}
            slideSize="100%"
            slideGap={0}
            emblaOptions={emblaOptions}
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
                      alt={`${guide.plantName} — ${step.title}`}
                      mah={360}
                      fit="cover"
                    />

                    <Stack justify="space-between" gap="md">
                      <Stack gap="sm">
                        <Text size="xs" fw={600} c={SURFACES.accentText}>
                          {t('stepTabPrefix', {
                            number: String(step.stepNumber).padStart(2, '0'),
                            dayRange: step.dayRangeLabel,
                          })}
                        </Text>

                        <Title order={2} size="h3">
                          {step.title}
                        </Title>

                        <Stack gap={2}>
                          <Text size="xs" fw={600} c={SURFACES.ink}>
                            {t('whatYouSee')}
                          </Text>
                          <Text size="sm" lh={1.65}>
                            {step.whatYouSee}
                          </Text>
                        </Stack>

                        <Stack gap={2}>
                          <Text size="xs" fw={600} c={SURFACES.ink}>
                            {t('whatToDo')}
                          </Text>
                          <Text size="sm" lh={1.65}>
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
                              <strong>{t('tipLabel')}</strong> {step.tip}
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
                            ? t('stepCompleted', { step: step.stepNumber })
                            : t('markStepDone', { step: step.stepNumber })}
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
