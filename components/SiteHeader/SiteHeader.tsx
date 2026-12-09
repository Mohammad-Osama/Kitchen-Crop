import Link from 'next/link';
import { Box, Flex, Group, Text } from '@mantine/core';
import { SURFACES } from '@/theme/tokens';
import classes from './SiteHeader.module.css';

export function SiteHeader() {
  return (
    <Box
      component="header"
      bg={SURFACES.card}
      style={{ borderBottom: `1px solid ${SURFACES.border}` }}
    >
      <Box maw={1440} mx="auto" px={{ base: 'md', md: 40, xl: 56 }} py="sm">
        <Group justify="space-between" align="center" gap="md" wrap="nowrap">
          <Link
            href="/"
            style={{ flexShrink: 0, whiteSpace: 'nowrap', textDecoration: 'none' }}
          >
            <Text
              component="span"
              fz={{ base: 'md', sm: 'xl' }}
              fw={600}
              c={SURFACES.ink}
              style={{ fontFamily: 'var(--font-display), Georgia, serif' }}
            >
              Kitchen Crop
            </Text>
          </Link>

          <Flex
            component="nav"
            aria-label="Primary navigation"
            align="center"
            gap={{ base: 'sm', sm: 'lg' }}
            wrap="nowrap"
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
                Browse Guides
              </Text>
            </Link>
            <Link
              href="/plants/carrot"
              className={classes.navLink}
              style={{ whiteSpace: 'nowrap', textDecoration: 'none', paddingBlock: 4 }}
            >
              <Text
                component="span"
                fz={{ base: 'xs', sm: 'sm' }}
                fw={500}
                c={SURFACES.inkMuted}
              >
                Carrot Sample
              </Text>
            </Link>
          </Flex>
        </Group>
      </Box>
    </Box>
  );
}
