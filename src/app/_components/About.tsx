import { Box, Button, Container, Flex, Paper, Stack, Text, Title } from '@mantine/core';
import { IconArrowRight } from '@tabler/icons-react';
import { SectionHeading } from './SectionHeading';
import styles from './About.module.css';

export function About() {
  return (
    <Box component="section" id="o-nas" py={{ base: 10, md: 45 }} className={styles.section}>
      <Container size="lg" px={{ base: 10, md: 'md' }}>
        <Paper hiddenFrom="md" p={6} radius="lg" bg="#ffffff" className={styles.mobileCard}>
          <Flex gap="sm" align="stretch" wrap="nowrap">
            <Box className={styles.mobileImage} />

            <Stack gap={5} align="flex-start" justify="space-between" className={styles.mobileContent}>
              <Stack gap={3}>
                <Text fz="clamp(13px, 3.8vw, 20px)" fw={800} c="var(--color-brand-dark)">
                  O Nas
                </Text>
                <Title order={2} fz="clamp(12px, 3.35vw, 20px)" fw={800} c="var(--color-brand-dark)" lh={1.2}>
                  SERWIS SUBARU – USŁUGI SAMOCHODOWE GDAŃSK
                </Title>
                <Text fz="clamp(11px, 2.9vw, 15px)" lh={1.4} c="var(--color-text-muted)">
                  Firma OES SERWIS jest serwisem samochodowym specjalizującym się głównie w
                  naprawach pojazdów marek japońskich oraz koreańskich, auta europejskie jednak
                  nie stanowią dla nas problemu. Oferujemy bardzo dobrą znajomość przede wszystkim
                  marki: SUBARU i MAZDA.
                </Text>
                <Text fz="clamp(11px, 2.9vw, 15px)" lh={1.4} c="var(--color-text-muted)">
                  Regularne przeglądy techniczne są gwarancją prawidłowego funkcjonowania Państwa
                  pojazdów, pozwala nam to zminimalizować wystąpienie nagłej usterki i dbać o
                  bezpieczeństwo naszych klientów. Prowadzimy naprawy mechaniczne w pełnym zakresie
                  usług samochodów osobowych z silnikami benzynowymi i Diesla.
                </Text>
                <Title order={3} fz="clamp(12px, 3.35vw, 20px)" fw={800} c="var(--color-brand-dark)" lh={1.2}>
                  Istniejemy od 2012 roku
                </Title>
                <Text fz="clamp(11px, 2.9vw, 15px)" lh={1.4} c="var(--color-text-muted)">
                  Serdecznie zapraszamy do naszego serwisu samochodowego OES SERWIS. Naszą dewizą
                  jest świadczenie usług o najwyższej jakości przy użyciu nowoczesnego sprzętu i
                  części zamiennych.
                </Text>
                <Text fz="clamp(11px, 2.9vw, 15px)" lh={1.4} c="var(--color-text-muted)">
                  Jeśli chcesz się dowiedzieć ile będzie kosztowała naprawa Twojego samochodu -
                  zadzwoń pod nr telefonu: 797-061-490 lub 797-429-491
                </Text>
                <Text fz="clamp(11px, 2.9vw, 15px)" lh={1.4} c="var(--color-text-muted)">
                  U nas zrobisz okresowy przegląd swojego Subaru po każdych 15 tys. km zgodnie ze
                  standardami ASO. Zarówno z silnikami benzynowymi jak i Diesla.
                </Text>
              </Stack>

              <Button
                component="a"
                href="#kontakt"
                radius="xl"
                size="xs"
                fz={11.5}
                mb={4}
                rightSection={<IconArrowRight size={13} stroke={2.4} />}
                variant="gradient"
                gradient={{ from: 'brandBlue.6', to: 'brandBlue.9', deg: 135 }}
                className={styles.ctaButton}
              >
                Dowiedz się więcej
              </Button>
            </Stack>
          </Flex>
        </Paper>

        <Flex justify="flex-end" visibleFrom="md" className={styles.desktopBanner}>
          <Stack gap="sm" align="flex-start" w="52%">
            <SectionHeading title="O Nas" align="left" />

            <Title order={2} fz={26} fw={800} c="#142b4c" lh={1.25}>
              SERWIS SUBARU – USŁUGI SAMOCHODOWE GDAŃSK
            </Title>

              <Text fz={13} lh={1.6} c="#364152">
                Firma OES SERWIS jest serwisem samochodowym specjalizującym się głównie w
                naprawach pojazdów marek japońskich oraz koreańskich, auta europejskie jednak
                nie stanowią dla nas problemu. Oferujemy bardzo dobrą znajomość przede wszystkim
                marki: SUBARU i MAZDA.
              </Text>

              <Text fz={13} lh={1.6} c="#364152">
                Regularne przeglądy techniczne są gwarancją prawidłowego funkcjonowania Państwa
                pojazdów, pozwala nam to zminimalizować wystąpienie nagłej usterki i dbać o
                bezpieczeństwo naszych klientów. Prowadzimy naprawy mechaniczne w pełnym zakresie
                usług samochodów osobowych z silnikami benzynowymi i Diesla.
              </Text>

              <Title order={3} fz={26} fw={800} c="#142b4c" lh={1.25}>
                Istniejemy od 2012 roku
              </Title>

              <Text fz={13} lh={1.6} c="#364152">
                Serdecznie zapraszamy do naszego serwisu samochodowego OES SERWIS. Naszą dewizą
                jest świadczenie usług o najwyższej jakości przy użyciu nowoczesnego sprzętu i
                części zamiennych.
              </Text>

              <Text fz={13} lh={1.6} c="#364152">
                Jeśli chcesz się dowiedzieć ile będzie kosztowała naprawa Twojego samochodu -
                zadzwoń pod nr telefonu: 797-061-490 lub 797-429-491
              </Text>

              <Text fz={13} lh={1.6} c="#364152">
                U nas zrobisz okresowy przegląd swojego Subaru po każdych 15 tys. km zgodnie ze
                standardami ASO. Zarówno z silnikami benzynowymi jak i Diesla.
              </Text>

              <Button
                component="a"
                href="#kontakt"
                mt={6}
                radius="xl"
                size="sm"
                rightSection={<IconArrowRight size={15} stroke={2.4} />}
                variant="gradient"
                gradient={{ from: 'brandBlue.6', to: 'brandBlue.8', deg: 135 }}
                style={{ boxShadow: '0 4px 12px rgba(11, 44, 84, 0.24)' }}
              >
                Dowiedz się więcej
              </Button>
            </Stack>
        </Flex>
      </Container>
    </Box>
  );
}
