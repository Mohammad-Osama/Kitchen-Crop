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
  fontFamily: 'var(--font-body), -apple-system, BlinkMacSystemFont, sans-serif',
  fontFamilyMonospace: 'var(--font-mono), ui-monospace, SFMono-Regular, monospace',
  headings: {
    fontFamily: 'var(--font-display), Georgia, serif',
    fontWeight: '600',
    sizes: {
      h1: { fontSize: '2.25rem', lineHeight: '1.16' },
      h2: { fontSize: '1.625rem', lineHeight: '1.25' },
      h3: { fontSize: '1.25rem', lineHeight: '1.35' },
    },
  },
  defaultRadius: 'md',
  cursorType: 'pointer',
  respectReducedMotion: true,
  components: themeComponents,
});
