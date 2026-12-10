'use client';

import { Button, Menu } from '@mantine/core';
import { Check, ChevronDown, Languages } from 'lucide-react';
import { useLocale, useTranslations } from 'next-intl';
import {
  LOCALE_META,
  SUPPORTED_LOCALES,
  resolveLocaleSwitchPath,
  type AppLocale,
} from '@/i18n/config';

export function LanguageSwitcher() {
  const currentLocale = useLocale() as AppLocale;
  const t = useTranslations('nav');

  const handleSelectLocale = (targetLocale: AppLocale) => {
    if (targetLocale === currentLocale) return;

    const alternateHref = document
      .querySelector(`link[rel="alternate"][hreflang="${targetLocale}"]`)
      ?.getAttribute('href');

    const nextPath = resolveLocaleSwitchPath({
      targetLocale,
      currentLocale,
      currentPathname: window.location.pathname,
      currentSearch: window.location.search,
      alternateHref,
    });

    window.location.assign(nextPath);
  };

  return (
    <Menu position="bottom-end" shadow="md" width={150} zIndex={400}>
      <Menu.Target>
        <Button
          type="button"
          size="xs"
          variant="default"
          aria-label={t('switchLanguageAriaLabel')}
          leftSection={<Languages size={14} strokeWidth={2} aria-hidden="true" />}
          rightSection={<ChevronDown size={13} strokeWidth={2} aria-hidden="true" />}
        >
          {LOCALE_META[currentLocale].nativeLabel}
        </Button>
      </Menu.Target>

      <Menu.Dropdown>
        {SUPPORTED_LOCALES.map((locale) => {
          const isActive = locale === currentLocale;
          return (
            <Menu.Item
              key={locale}
              onClick={() => handleSelectLocale(locale)}
              rightSection={
                isActive ? (
                  <Check size={14} strokeWidth={2.2} aria-hidden="true" />
                ) : null
              }
            >
              {LOCALE_META[locale].nativeLabel}
            </Menu.Item>
          );
        })}
      </Menu.Dropdown>
    </Menu>
  );
}
