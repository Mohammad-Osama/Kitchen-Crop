import { Image } from '@mantine/core';
import { DEFAULT_IMAGE_FALLBACK } from '../tokens';

export const imageExtension = Image.extend({
  defaultProps: {
    radius: 'md',
    fallbackSrc: DEFAULT_IMAGE_FALLBACK,
  },
});
