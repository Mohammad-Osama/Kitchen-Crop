'use client';

import { createTheme } from '@mantine/core';
import { themeComponents } from './components';
import { emeraldPalette } from './tokens';

export const sproutTheme = createTheme({
  primaryColor: 'emerald',
  primaryShade: 8,
  white: '#ffffff',
  colors: {
    emerald: emeraldPalette,
  },
  fontFamily:
    'var(--font-body), var(--font-arabic), -apple-system, BlinkMacSystemFont, sans-serif',
  fontFamilyMonospace: 'var(--font-mono), ui-monospace, SFMono-Regular, monospace',
  headings: {
    fontFamily: 'var(--font-display), var(--font-arabic), Georgia, serif',
    fontWeight: '600',
    sizes: {
      h1: { fontSize: '2.25rem' },
      h2: { fontSize: '1.625rem' },
      h3: { fontSize: '1.25rem' },
    },
  },
  defaultRadius: 'md',
  cursorType: 'pointer',
  respectReducedMotion: true,
  components: themeComponents,
});
