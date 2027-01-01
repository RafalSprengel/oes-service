import { Box } from '@mantine/core';
import { setRequestLocale } from 'next-intl/server';
import { About } from '../_components/About';
import { Contact } from '../_components/Contact';
import { Footer } from '../_components/Footer';
import { Header } from '../_components/Header';
import { Hero } from '../_components/Hero';
import { Offer } from '../_components/Offer';
import { Reviews } from '../_components/Reviews';
import { Services } from '../_components/Services';

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <Box
      mih="100vh"
      bg="#ffffff"
      c="#1c2430"
    >
      <Header />
      <main>
        <Hero />
        <Offer />
        <Services />
        <About />
        <Reviews />
        <Contact />
      </main>
      <Footer />
    </Box>
  );
}
