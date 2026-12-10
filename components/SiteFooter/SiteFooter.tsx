import { Box, Group, Text } from '@mantine/core';
import { getTranslations } from 'next-intl/server';
import { CARROT_GUIDE } from '@/data/guides/carrot';
import type { AppLocale } from '@/i18n/config';
import { Link } from '@/i18n/navigation';
import { SURFACES } from '@/theme/tokens';
import classes from './SiteFooter.module.css';

type SiteFooterProps = {
  locale: AppLocale;
};

export async function SiteFooter({ locale }: SiteFooterProps) {
  const t = await getTranslations({ locale, namespace: 'footer' });
  const carrotSlug = CARROT_GUIDE.translations[locale].slug;

  return (
    <Box
      component="footer"
      bg={SURFACES.card}
      mt="xl"
      style={{ borderTop: `1px solid ${SURFACES.border}` }}
    >
      <Box maw={1440} mx="auto" px={{ base: 'md', md: 40, xl: 56 }} py="lg">
        <Group justify="space-between" align="center" gap="md" wrap="wrap">
          <Text size="sm" c={SURFACES.inkMuted}>
            {t('tagline')}
          </Text>

          <Group gap="xs" align="center" wrap="wrap">
            <Link href="/" className={classes.link} style={{ textDecoration: 'none' }}>
              <Text component="span" size="sm" c={SURFACES.inkMuted}>
                {t('browseGuides')}
              </Text>
            </Link>
            <Text component="span" size="sm" c={SURFACES.inkMuted} aria-hidden="true">
              ·
            </Text>
            <Link
              href={{ pathname: '/plants/[slug]', params: { slug: carrotSlug } }}
              className={classes.link}
              style={{ textDecoration: 'none' }}
            >
              <Text component="span" size="sm" c={SURFACES.inkMuted}>
                {t('carrotGuide')}
              </Text>
            </Link>
          </Group>
        </Group>
      </Box>
    </Box>
  );
}
