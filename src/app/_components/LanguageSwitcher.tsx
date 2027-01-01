'use client';

import { useTransition } from 'react';
import { SegmentedControl } from '@mantine/core';
import { useLocale, useTranslations } from 'next-intl';
import { usePathname, useRouter } from '../../i18n/navigation';
import type { AppLocale } from '../../i18n/routing';

export function LanguageSwitcher({ fullWidth = false }: { fullWidth?: boolean }) {
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();
  const t = useTranslations('Header');
  const [isPending, startTransition] = useTransition();

  const handleChange = (nextLocale: string) => {
    if (nextLocale === locale) return;
    startTransition(() => {
      router.replace(pathname, { locale: nextLocale as AppLocale });
    });
  };

  return (
    <SegmentedControl
      value={locale}
      onChange={handleChange}
      disabled={isPending}
      size="xs"
      radius="xl"
      color="brandBlue.7"
      fullWidth={fullWidth}
      aria-label={t('languageLabel')}
      data={[
        { label: 'PL', value: 'pl' },
        { label: 'EN', value: 'en' },
        { label: 'DE', value: 'de' },
      ]}
    />
  );
}
