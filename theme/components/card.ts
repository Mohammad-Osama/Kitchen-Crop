import { Card } from '@mantine/core';
import { SURFACES } from '../tokens';

export const cardExtension = Card.extend({
  defaultProps: {
    radius: 'lg',
    withBorder: true,
    bg: SURFACES.card,
  },
  styles: {
    root: {
      borderColor: SURFACES.border,
    },
  },
});
