import { Text, Title } from '@mantine/core';
import { SURFACES } from '../tokens';

export const titleExtension = Title.extend({
  defaultProps: {
    c: SURFACES.ink,
  },
});

export const textExtension = Text.extend({
  defaultProps: {
    c: SURFACES.inkSecondary,
  },
});
