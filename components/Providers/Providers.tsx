'use client';

import type { ReactNode } from 'react';
import { NextIntlClientProvider } from 'next-intl';
import { DirectionProvider, MantineProvider } from '@mantine/core';
import type { AppLocale, TextDirection } from '@/i18n/config';
import type { TranslationDictionary } from '@/i18n/dictionaries';
import { sproutTheme } from '@/theme';

type ProvidersProps = {
  children: ReactNode;
  locale: AppLocale;
  direction: TextDirection;
  messages: TranslationDictionary;
};

export function Providers({
  children,
  locale,
  direction,
  messages,
}: ProvidersProps) {
  return (
    <NextIntlClientProvider locale={locale} timeZone="UTC" messages={messages}>
      <DirectionProvider initialDirection={direction}>
        <MantineProvider theme={sproutTheme} defaultColorScheme="light">
          {children}
        </MantineProvider>
      </DirectionProvider>
    </NextIntlClientProvider>
  );
}
