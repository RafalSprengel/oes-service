import '@mantine/core/styles.css';
import type { Metadata } from 'next';
import { Plus_Jakarta_Sans } from 'next/font/google';
import { notFound } from 'next/navigation';
import { createTheme, MantineProvider, mantineHtmlProps } from '@mantine/core';
import { hasLocale, NextIntlClientProvider } from 'next-intl';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { routing } from '../../i18n/routing';
import '../globals.css';

const jakartaSans = Plus_Jakarta_Sans({
  subsets: ['latin', 'latin-ext'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-jakarta-sans',
});

const theme = createTheme({
  primaryColor: 'brandBlue',
  fontFamily: 'var(--font-jakarta-sans), sans-serif',
  headings: {
    fontFamily: 'var(--font-jakarta-sans), sans-serif',
    fontWeight: '800',
  },
  colors: {
    brandBlue: [
      '#e7f2ff',
      '#cde0fc',
      '#99bdf6',
      '#6198f0',
      '#3579eb',
      '#1d68b8',
      '#134886',
      '#0f3b6e',
      '#0b2c54',
      '#07192f',
    ],
  },
});

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const currentLocale = hasLocale(routing.locales, locale)
    ? locale
    : routing.defaultLocale;
  const t = await getTranslations({
    locale: currentLocale,
    namespace: 'Metadata',
  });

  return {
    title: t('title'),
    description: t('description'),
    alternates: {
      canonical: currentLocale === routing.defaultLocale ? '/' : `/${currentLocale}`,
      languages: {
        pl: '/',
        en: '/en',
        de: '/de',
        'x-default': '/',
      },
    },
  };
}

type LocaleLayoutProps = Readonly<{
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}>;

export default async function LocaleLayout({
  children,
  params,
}: LocaleLayoutProps) {
  const { locale } = await params;

  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  setRequestLocale(locale);

  return (
    <html
      lang={locale}
      className={jakartaSans.variable}
      {...mantineHtmlProps}
    >
      <head />
      <body>
        <NextIntlClientProvider>
          <MantineProvider
            theme={theme}
            defaultColorScheme="light"
          >
            {children}
          </MantineProvider>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
