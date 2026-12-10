import { Box, Button, Stack, Text, Title } from '@mantine/core';
import { getTranslations } from 'next-intl/server';
import { Link } from '@/i18n/navigation';
import { SURFACES } from '@/theme/tokens';

export default async function LocaleNotFound() {
  const t = await getTranslations('nav');

  return (
    <Box maw={1440} mx="auto" px={{ base: 'md', md: 40, xl: 56 }} py={64}>
      <Stack align="flex-start" gap="md">
        <Title order={1} c={SURFACES.ink}>
          404
        </Title>
        <Text size="md" c={SURFACES.inkMuted}>
          {t('browseGuides')}
        </Text>
        <Link href="/" style={{ textDecoration: 'none' }}>
          <Button component="span">{t('browseGuides')}</Button>
        </Link>
      </Stack>
    </Box>
  );
}
