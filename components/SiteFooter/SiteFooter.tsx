import Link from 'next/link';
import { Box, Group, Text } from '@mantine/core';
import { SURFACES } from '@/theme/tokens';
import classes from './SiteFooter.module.css';

export function SiteFooter() {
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
            Practical homegrown guides for kitchen scraps, seeds, and small indoor or balcony pots.
          </Text>

          <Group gap="xs" align="center" wrap="wrap">
            <Link href="/" className={classes.link} style={{ textDecoration: 'none' }}>
              <Text component="span" size="sm" c={SURFACES.inkMuted}>
                Browse Guides
              </Text>
            </Link>
            <Text component="span" size="sm" c={SURFACES.inkMuted} aria-hidden="true">
              ·
            </Text>
            <Link
              href="/plants/carrot"
              className={classes.link}
              style={{ textDecoration: 'none' }}
            >
              <Text component="span" size="sm" c={SURFACES.inkMuted}>
                Carrot Guide
              </Text>
            </Link>
          </Group>
        </Group>
      </Box>
    </Box>
  );
}
