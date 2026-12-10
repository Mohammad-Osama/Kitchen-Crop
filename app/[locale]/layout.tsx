import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { DM_Sans, Fraunces, JetBrains_Mono, Noto_Sans_Arabic } from 'next/font/google';
import { hasLocale } from 'next-intl';
import { setRequestLocale } from 'next-intl/server';
import {
  Box,
  ColorSchemeScript,
  Flex,
  mantineHtmlProps,
} from '@mantine/core';
import { Providers } from '@/components/Providers/Providers';
import { SiteFooter } from '@/components/SiteFooter/SiteFooter';
import { SiteHeader } from '@/components/SiteHeader/SiteHeader';
import { DEFAULT_LOCALE, LOCALE_META, type AppLocale } from '@/i18n/config';
import { getDictionary } from '@/i18n/dictionaries';
import { routing } from '@/i18n/routing';

const fraunces = Fraunces({
  subsets: ['latin'],
  variable: '--font-display',
  display: 'swap',
});

const dmSans = DM_Sans({
  subsets: ['latin'],
  variable: '--font-body',
  display: 'swap',
});

const notoSansArabic = Noto_Sans_Arabic({
  subsets: ['arabic', 'latin'],
  variable: '--font-arabic',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
  display: 'swap',
});

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale: rawLocale } = await params;
  const locale: AppLocale = hasLocale(routing.locales, rawLocale)
    ? rawLocale
    : DEFAULT_LOCALE;
  const dict = getDictionary(locale);
  const metadataBase = new URL(
    process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'
  );

  return {
    metadataBase,
    title: dict.meta.siteTitle,
    description: dict.meta.siteDescription,
    openGraph: {
      title: dict.meta.siteTitle,
      description: dict.meta.siteDescription,
      type: 'website',
      locale: locale === 'ar' ? 'ar_AR' : 'en_US',
    },
    twitter: {
      card: 'summary_large_image',
      title: dict.meta.siteTitle,
      description: dict.meta.siteDescription,
    },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale: rawLocale } = await params;

  if (!hasLocale(routing.locales, rawLocale)) {
    notFound();
  }

  const locale: AppLocale = rawLocale;
  setRequestLocale(locale);

  const direction = LOCALE_META[locale].dir;
  const messages = getDictionary(locale);

  const fontClasses = [
    fraunces.variable,
    dmSans.variable,
    notoSansArabic.variable,
    jetbrainsMono.variable,
  ].join(' ');

  return (
    <html lang={locale} dir={direction} className={fontClasses} {...mantineHtmlProps}>
      <head>
        <ColorSchemeScript defaultColorScheme="light" />
      </head>
      <body>
        <Providers locale={locale} direction={direction} messages={messages}>
          <Flex direction="column" mih="100vh">
            <SiteHeader locale={locale} />
            <Box component="main" style={{ flex: 1 }}>
              {children}
            </Box>
            <SiteFooter locale={locale} />
          </Flex>
        </Providers>
      </body>
    </html>
  );
}
