import { Box, Flex, Group, Text } from '@mantine/core';
import { getTranslations } from 'next-intl/server';
import { CARROT_GUIDE } from '@/data/guides/carrot';
import { BRAND_NAME, type AppLocale } from '@/i18n/config';
import { Link } from '@/i18n/navigation';
import { SURFACES } from '@/theme/tokens';
import { LanguageSwitcher } from '@/components/LanguageSwitcher/LanguageSwitcher';
import classes from './SiteHeader.module.css';

type SiteHeaderProps = {
  locale: AppLocale;
};

export async function SiteHeader({ locale }: SiteHeaderProps) {
  const t = await getTranslations({ locale, namespace: 'nav' });
  const carrotSlug = CARROT_GUIDE.translations[locale].slug;

  return (
    <Box
      component="header"
      pos="relative"
      bg={SURFACES.card}
      style={{ borderBottom: `1px solid ${SURFACES.border}`, zIndex: 50 }}
    >
      <Box maw={1440} mx="auto" px={{ base: 'md', md: 40, xl: 56 }} py="sm">
        <Group justify="space-between" align="center" gap="sm" wrap="wrap">
          <Link
            href="/"
            style={{ flexShrink: 0, whiteSpace: 'nowrap', textDecoration: 'none' }}
          >
            <Text
              component="span"
              fz={{ base: 'md', sm: 'xl' }}
              fw={600}
              c={SURFACES.ink}
              style={{
                fontFamily: 'var(--font-display), var(--font-arabic), Georgia, serif',
              }}
            >
              {BRAND_NAME}
            </Text>
          </Link>

          <Flex
            component="nav"
            aria-label={t('primaryAriaLabel')}
            align="center"
            gap={{ base: 'sm', sm: 'lg' }}
            wrap="wrap"
          >
            <Link
              href="/"
              className={classes.navLink}
              style={{ whiteSpace: 'nowrap', textDecoration: 'none', paddingBlock: 4 }}
            >
              <Text
                component="span"
                fz={{ base: 'xs', sm: 'sm' }}
                fw={500}
                c={SURFACES.inkMuted}
              >
                {t('browseGuides')}
              </Text>
            </Link>
            <Link
              href={{ pathname: '/plants/[slug]', params: { slug: carrotSlug } }}
              className={classes.navLink}
              style={{ whiteSpace: 'nowrap', textDecoration: 'none', paddingBlock: 4 }}
            >
              <Text
                component="span"
                fz={{ base: 'xs', sm: 'sm' }}
                fw={500}
                c={SURFACES.inkMuted}
              >
                {t('carrotSample')}
              </Text>
            </Link>
            <LanguageSwitcher />
          </Flex>
        </Group>
      </Box>
    </Box>
  );
}
