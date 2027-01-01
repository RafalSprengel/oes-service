import { Anchor, Box, Button, Container, Group, Stack, Text, Title } from '@mantine/core';
import { IconArrowRight, IconPhone } from '@tabler/icons-react';
import { useTranslations } from 'next-intl';
import Image from 'next/image';
import { COMPANY } from '../../config/company';
import styles from './Hero.module.css';

export function Hero() {
  const t = useTranslations('Hero');

  return (
    <Box
      component="section"
      id="top"
      pos="relative"
      mih={{ base: 290, sm: 390 }}
      display="flex"
      className={styles.hero}
    >
      <Image
        src="/images/hero.webp"
        alt={t('imageAlt')}
        fill
        preload
        sizes="100vw"
        className={styles.heroImage}
      />

      <Box
        pos="absolute"
        inset={0}
        className={styles.overlay}
      />

      <Container
        size="lg"
        py={{ base: 18, sm: 44 }}
        pb={{ base: 50, sm: 44 }}
        w="100%"
        pos="relative"
        className={styles.container}
      >
        <Box maw={{ base: '54%', sm: 440 }}>
          <Title
            order={1}
            fz={{ base: 'clamp(30px, 9vw, 40px)', sm: 40, md: 44 }}
            lh={1.04}
            c="brandBlue.8"
            lts="-0.02em"
          >
            {t('titleLine1')}
            <br />
            {t('titleLine2')}
            <br />
            {t('titleLine3')}
          </Title>

          <Text
            mt={10}
            fz={{ base: 'clamp(12px, 3.3vw, 15px)', sm: 15 }}
            fw={500}
            lh={1.4}
            c="#1f2d3d"
          >
            {t('subtitle')}
          </Text>

          <Button
            component="a"
            href={COMPANY.phones[0].href}
            hiddenFrom="sm"
            mt={12}
            radius="xl"
            size="sm"
            fw={700}
            leftSection={
              <IconPhone
                size={15}
                stroke={2.4}
              />
            }
            variant="gradient"
            gradient={{ from: 'brandBlue.6', to: 'brandBlue.9', deg: 135 }}
            className={styles.ctaButton}
          >
            {COMPANY.phones[0].label}
          </Button>

          <Stack gap={6} mt={16} visibleFrom="sm">
            {COMPANY.phones.map((phone) => (
              <Group key={phone.href} gap={8}>
                <IconPhone
                  size={17}
                  stroke={2.4}
                  color="var(--mantine-color-brandBlue-7)"
                />
                <Anchor
                  href={phone.href}
                  fz={15}
                  fw={700}
                  c="brandBlue.7"
                  underline="hover"
                >
                  {phone.label}
                </Anchor>
              </Group>
            ))}
          </Stack>

          <Button
            component="a"
            href="#kontakt"
            visibleFrom="sm"
            mt={18}
            radius="xl"
            size="sm"
            rightSection={
              <IconArrowRight
                size={15}
                stroke={2.4}
              />
            }
            variant="gradient"
            gradient={{ from: 'brandBlue.6', to: 'brandBlue.9', deg: 135 }}
            className={styles.ctaButton}
          >
            {t('cta')}
          </Button>
        </Box>
      </Container>
    </Box>
  );
}
