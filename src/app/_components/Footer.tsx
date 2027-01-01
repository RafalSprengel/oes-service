import { Anchor, Box, Container, Flex, Group, Stack, Text } from '@mantine/core';
import { IconClockFilled, IconMailFilled, IconMapPinFilled, IconPhoneFilled } from '@tabler/icons-react';
import { useTranslations } from 'next-intl';
import SubaruLogo from '../../components/icons/Subaru-logo';
import { COMPANY } from '../../config/company';
import styles from './Footer.module.css';

export function Footer() {
  const t = useTranslations('Footer');

  return (
    <Box
      component="footer"
      pos="relative"
      mih={220}
      display="flex"
      className={styles.footer}
    >
      <Box
        pos="absolute"
        inset={0}
        className={styles.overlay}
      />

      <Container
        size="lg"
        py={34}
        w="100%"
        pos="relative"
        className={styles.container}
      >
        <Flex
          direction={{ base: 'column', md: 'row' }}
          gap={32}
          align={{ base: 'flex-start', md: 'flex-end' }}
          justify="space-between"
        >
          <div>
            <Stack gap={10}>
              <Group gap={10}>
                <IconMapPinFilled
                  size={15}
                  color="rgba(255, 255, 255, 0.85)"
                  className={styles.icon}
                />
                <Text fz={12.5} c="#e2e8f0">
                  {COMPANY.address}
                </Text>
              </Group>

              {COMPANY.phones.map((phone) => (
                <Group key={phone.href} gap={10}>
                  <IconPhoneFilled
                    size={15}
                    color="rgba(255, 255, 255, 0.85)"
                    className={styles.icon}
                  />
                  <Anchor
                    href={phone.href}
                    fz={12.5}
                    fw={600}
                    c="#ffffff"
                    underline="hover"
                  >
                    {phone.label}
                  </Anchor>
                </Group>
              ))}

              <Group gap={10}>
                <IconClockFilled
                  size={15}
                  color="rgba(255, 255, 255, 0.85)"
                  className={styles.icon}
                />
                <Text fz={12.5} c="#e2e8f0">
                  {t('hoursLabel')} {t('hoursValue')}
                </Text>
              </Group>

              <Group gap={10}>
                <IconMailFilled
                  size={15}
                  color="rgba(255, 255, 255, 0.85)"
                  className={styles.icon}
                />
                <Anchor
                  href={COMPANY.email.href}
                  fz={12.5}
                  fw={600}
                  c="#ffffff"
                  underline="hover"
                >
                  {COMPANY.email.label}
                </Anchor>
              </Group>

              <Text fz={12} c="#e2e8f0" mt={4}>
                © 2026.{' '}
                <Anchor
                  href="https://jakwylaczyccookie.pl/polityka-cookies/"
                  target="_blank"
                  rel="noopener noreferrer"
                  fz={12}
                  c="#ffffff"
                  underline="hover"
                >
                  {t('privacyPolicy')}
                </Anchor>
              </Text>
            </Stack>
          </div>

          <SubaruLogo
            width={126}
            height={74}
            textColor="#ffffff"
          />
        </Flex>
      </Container>
    </Box>
  );
}
