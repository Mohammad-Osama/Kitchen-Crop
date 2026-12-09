'use client';

import type { ReactNode } from 'react';
import { DirectionProvider, MantineProvider } from '@mantine/core';
import { sproutTheme } from '@/theme';

type ProvidersProps = {
  children: ReactNode;
};

export function Providers({ children }: ProvidersProps) {
  return (
    <DirectionProvider initialDirection="ltr">
      <MantineProvider theme={sproutTheme} defaultColorScheme="light">
        {children}
      </MantineProvider>
    </DirectionProvider>
  );
}
