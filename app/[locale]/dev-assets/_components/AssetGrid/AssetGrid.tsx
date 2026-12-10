'use client';

import { useState } from 'react';
import {
  Button,
  Card,
  Code,
  Group,
  Image,
  SimpleGrid,
  Stack,
  Text,
  Title,
} from '@mantine/core';
import { Check, Copy, Download } from 'lucide-react';
import { useTranslations } from 'next-intl';
import type { StagingAsset } from '@/data/guides/types';
import { SURFACES } from '@/theme/tokens';

type AssetGridProps = {
  assets: StagingAsset[];
};

export function AssetGrid({ assets }: AssetGridProps) {
  const t = useTranslations('devAssets');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleCopyPath = async (asset: StagingAsset) => {
    try {
      await navigator.clipboard.writeText(asset.cloudinaryTarget);
      setCopiedId(asset.id);
      window.setTimeout(() => {
        setCopiedId((prev) => (prev === asset.id ? null : prev));
      }, 1800);
    } catch {
      // Clipboard API unavailable in restricted contexts
    }
  };

  return (
    <SimpleGrid cols={{ base: 1, sm: 2, lg: 3 }} spacing="lg">
      {assets.map((asset) => {
        const isCopied = copiedId === asset.id;

        return (
          <Card key={asset.id} p="md">
            <Stack gap="sm" h="100%" justify="space-between">
              <Stack gap="sm">
                <Image
                  src={asset.localPath}
                  alt={asset.label}
                  mah={220}
                  fit="cover"
                />

                <Group gap="xs">
                  <Text size="xs" c={SURFACES.inkMuted}>
                    {asset.aspectRatio}
                  </Text>
                  <Text size="xs" c={SURFACES.inkMuted} aria-hidden="true">
                    ·
                  </Text>
                  <Text size="xs" c={SURFACES.inkMuted}>
                    {asset.dimensions}
                  </Text>
                </Group>

                <Title order={2} size="h4">
                  {asset.label}
                </Title>

                <Group
                  justify="space-between"
                  align="center"
                  gap="xs"
                  wrap="nowrap"
                  p="xs"
                  bg={SURFACES.subtlePanel}
                  bdrs="md"
                  style={{ border: `1px solid ${SURFACES.border}` }}
                >
                  <Code
                    bg="transparent"
                    p={0}
                    style={{
                      overflow: 'hidden',
                      textOverflow: 'ellipsis',
                      whiteSpace: 'nowrap',
                      flex: 1,
                    }}
                  >
                    {asset.cloudinaryTarget}
                  </Code>
                  <Button
                    size="compact-xs"
                    variant="default"
                    leftSection={
                      isCopied ? (
                        <Check size={13} strokeWidth={2} aria-hidden="true" />
                      ) : (
                        <Copy size={13} strokeWidth={2} aria-hidden="true" />
                      )
                    }
                    onClick={() => handleCopyPath(asset)}
                    aria-label={`${t('copyPath')}: ${asset.label}`}
                  >
                    {isCopied ? t('copied') : t('copyPath')}
                  </Button>
                </Group>
              </Stack>

              <Button
                component="a"
                href={asset.localPath}
                download={asset.downloadName}
                variant="light"
                fullWidth
                leftSection={<Download size={16} strokeWidth={2} aria-hidden="true" />}
                aria-label={`${t('downloadImage')}: ${asset.downloadName}`}
              >
                {t('downloadImage')}
              </Button>
            </Stack>
          </Card>
        );
      })}
    </SimpleGrid>
  );
}
