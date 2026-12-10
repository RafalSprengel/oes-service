import '@mantine/core/styles.css';
import type { Metadata } from 'next';
import { Plus_Jakarta_Sans } from 'next/font/google';
import { createTheme, MantineProvider, mantineHtmlProps } from '@mantine/core';
import './globals.css';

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

export const metadata: Metadata = {
  title: 'OES SERWIS — Serwis Subaru Gdańsk',
  description: 'Profesjonalny serwis samochodowy z pasją do japońskiej motoryzacji.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pl" className={jakartaSans.variable} {...mantineHtmlProps}>
      <head />
      <body>
        <MantineProvider theme={theme} defaultColorScheme="light">
          {children}
        </MantineProvider>
      </body>
    </html>
  );
}
