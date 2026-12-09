import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Box, Group, Stack, Text } from '@mantine/core';
import { ArrowLeft } from 'lucide-react';
import {
  getActiveGuide,
  getAllPlants,
  getEquipmentItems,
  getPlantBySlug,
} from '@/lib/guides';
import { SURFACES } from '@/theme/tokens';
import { GuideCarousel } from './_components/GuideCarousel/GuideCarousel';

export function generateStaticParams() {
  return getAllPlants().map((plant) => ({ slug: plant.slug }));
}

export default async function PlantGuidePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const plant = getPlantBySlug(slug);

  if (!plant) {
    notFound();
  }

  const guide = getActiveGuide(plant);
  if (!guide) {
    notFound();
  }

  const equipmentItems = getEquipmentItems(guide.equipment);

  return (
    <Box maw={1440} mx="auto" px={{ base: 'md', md: 40, xl: 56 }} py="xl">
      <Stack gap="lg">
        <Group component="nav" aria-label="Breadcrumb" gap="xs" align="center">
          <Link href="/" style={{ textDecoration: 'none' }}>
            <Group component="span" gap={6} align="center" c={SURFACES.accentText}>
              <ArrowLeft size={16} strokeWidth={2} aria-hidden="true" />
              <Text component="span" size="sm" fw={500} c={SURFACES.accentText}>
                All Guides
              </Text>
            </Group>
          </Link>
          <Text component="span" size="sm" c={SURFACES.inkMuted} aria-hidden="true">
            /
          </Text>
          <Text component="span" size="sm" fw={500} c={SURFACES.ink}>
            {plant.name}
          </Text>
        </Group>

        <GuideCarousel
          plant={plant}
          guide={guide}
          equipmentItems={equipmentItems}
          storageKey={`guides:${plant.slug}:${guide.slug}`}
        />
      </Stack>
    </Box>
  );
}
