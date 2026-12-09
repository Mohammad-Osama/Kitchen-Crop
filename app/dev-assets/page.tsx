import Link from 'next/link';
import { Box, Group, Stack, Text, Title } from '@mantine/core';
import { ArrowLeft } from 'lucide-react';
import { getStagingAssets } from '@/lib/guides';
import { SURFACES } from '@/theme/tokens';
import { AssetGrid } from './_components/AssetGrid/AssetGrid';

export default function DevAssetsPage() {
  const assets = getStagingAssets();

  return (
    <Box maw={1440} mx="auto" px={{ base: 'md', md: 40, xl: 56 }} py="xl">
      <Stack gap="lg">
        <Group>
          <Link href="/plants/carrot" style={{ textDecoration: 'none' }}>
            <Group component="span" gap={6} align="center" c={SURFACES.accentText}>
              <ArrowLeft size={16} strokeWidth={2} aria-hidden="true" />
              <Text component="span" size="sm" fw={500} c={SURFACES.accentText}>
                Back to Carrot Top Guide
              </Text>
            </Group>
          </Link>
        </Group>

        <Stack gap={4}>
          <Text size="xs" fw={600} c={SURFACES.accentText}>
            Asset Review & Download
          </Text>
          <Title order={1}>Carrot Top Staging Images</Title>
          <Text size="md" maw={640}>
            Inspect each 3:2 generated photo and download the original files
            directly before uploading them into your Cloudinary folder structure.
          </Text>
        </Stack>

        <AssetGrid assets={assets} />
      </Stack>
    </Box>
  );
}
