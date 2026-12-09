import type { MantineColorsTuple } from '@mantine/core';

export const emeraldPalette: MantineColorsTuple = [
  '#edf8f3',
  '#d7efe3',
  '#adddc6',
  '#7ecaa6',
  '#56b98b',
  '#3cae79',
  '#2da870',
  '#20925e',
  '#19754b',
  '#115a39',
];

export type SurfaceTokens = {
  canvas: string;
  card: string;
  subtlePanel: string;
  mutedPanel: string;
  border: string;
  borderStrong: string;
  ink: string;
  inkSecondary: string;
  inkMuted: string;
  accentText: string;
};

export const SURFACES: SurfaceTokens = {
  canvas: '#f3f6f4',
  card: '#ffffff',
  subtlePanel: '#f4f8f5',
  mutedPanel: '#fafcfb',
  border: '#dce5df',
  borderStrong: '#bfd0c5',
  ink: '#141e17',
  inkSecondary: '#3f5045',
  inkMuted: '#455c4e',
  accentText: '#19754b',
};

export const DEFAULT_IMAGE_FALLBACK = '/images/carrot-top/equipment-kit.jpg';
