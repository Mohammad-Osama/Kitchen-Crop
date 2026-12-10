import type { Metadata } from 'next';
import { Box, Group, Stack, Text, Title } from '@mantine/core';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { hasLocale } from 'next-intl';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { CARROT_GUIDE } from '@/data/guides/carrot';
import {
  DEFAULT_LOCALE,
  LOCALE_META,
  SUPPORTED_LOCALES,
  type AppLocale,
} from '@/i18n/config';
import { Link, getPathname } from '@/i18n/navigation';
import { routing } from '@/i18n/routing';
import { getStagingAssets } from '@/lib/guides';
import { SURFACES } from '@/theme/tokens';
import { AssetGrid } from './_components/AssetGrid/AssetGrid';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale: rawLocale } = await params;
  const locale: AppLocale = hasLocale(routing.locales, rawLocale)
    ? rawLocale
    : DEFAULT_LOCALE;

  const languages = Object.fromEntries(
    SUPPORTED_LOCALES.map((loc) => [
      loc,
      getPathname({ locale: loc, href: '/dev-assets' }),
    ])
  ) as Record<AppLocale, string>;

  return {
    alternates: {
      canonical: getPathname({ locale, href: '/dev-assets' }),
      languages,
    },
    robots: { index: false, follow: false },
  };
}

export default async function DevAssetsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: rawLocale } = await params;
  const locale: AppLocale = hasLocale(routing.locales, rawLocale)
    ? rawLocale
    : DEFAULT_LOCALE;
  setRequestLocale(locale);

  const t = await getTranslations({ locale, namespace: 'devAssets' });
  const assets = getStagingAssets(locale);
  const carrotSlug = CARROT_GUIDE.translations[locale].slug;
  const isRtl = LOCALE_META[locale].dir === 'rtl';

  return (
    <Box maw={1440} mx="auto" px={{ base: 'md', md: 40, xl: 56 }} py="xl">
      <Stack gap="lg">
        <Group>
          <Link
            href={{ pathname: '/plants/[slug]', params: { slug: carrotSlug } }}
            style={{ textDecoration: 'none' }}
          >
            <Group component="span" gap={6} align="center" c={SURFACES.accentText}>
              {isRtl ? (
                <ArrowRight size={16} strokeWidth={2} aria-hidden="true" />
              ) : (
                <ArrowLeft size={16} strokeWidth={2} aria-hidden="true" />
              )}
              <Text component="span" size="sm" fw={500} c={SURFACES.accentText}>
                {t('backToCarrot')}
              </Text>
            </Group>
          </Link>
        </Group>

        <Stack gap={4}>
          <Text size="xs" fw={600} c={SURFACES.accentText}>
            {t('eyebrow')}
          </Text>
          <Title order={1}>{t('heading')}</Title>
          <Text size="md" maw={640}>
            {t('description')}
          </Text>
        </Stack>

        <AssetGrid assets={assets} />
      </Stack>
    </Box>
  );
}
