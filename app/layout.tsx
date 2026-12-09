import type { Metadata } from 'next';
import { DM_Sans, Fraunces, JetBrains_Mono } from 'next/font/google';
import {
  Box,
  ColorSchemeScript,
  Flex,
  mantineHtmlProps,
} from '@mantine/core';
import { Providers } from '@/components/Providers/Providers';
import { SiteHeader } from '@/components/SiteHeader/SiteHeader';
import { SiteFooter } from '@/components/SiteFooter/SiteFooter';
import './globals.css';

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

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Homegrown Scraps, Seeds & Small Pot Guides',
  description:
    'Visual step-by-step guides for growing everyday kitchen scraps, seeds, cuttings, and small indoor or balcony pots at home.',
  openGraph: {
    title: 'Homegrown Scraps, Seeds & Small Pot Guides',
    description:
      'Visual step-by-step guides for growing everyday kitchen scraps, seeds, cuttings, and small indoor or balcony pots at home.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Homegrown Scraps, Seeds & Small Pot Guides',
    description:
      'Visual step-by-step guides for growing everyday kitchen scraps, seeds, cuttings, and small indoor or balcony pots at home.',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const fontClasses = [
    fraunces.variable,
    dmSans.variable,
    jetbrainsMono.variable,
  ].join(' ');

  return (
    <html lang="en" className={fontClasses} {...mantineHtmlProps}>
      <head>
        <ColorSchemeScript defaultColorScheme="light" />
      </head>
      <body>
        <Providers>
          <Flex direction="column" mih="100vh">
            <SiteHeader />
            <Box component="main" style={{ flex: 1 }}>
              {children}
            </Box>
            <SiteFooter />
          </Flex>
        </Providers>
      </body>
    </html>
  );
}
