import { Box, Button, Container, Flex, Paper, Stack, Text, Title } from '@mantine/core';
import { IconArrowRight } from '@tabler/icons-react';
import { SectionHeading } from './SectionHeading';
import styles from './About.module.css';

export function About() {
  return (
    <Box component="section" id="o-nas" py={45} className={styles.section}>
      <Container size="lg">
        <Paper hiddenFrom="md" p="sm" radius="lg" bg="#ffffff" className={styles.mobileCard}>
          <Flex gap="sm" align="stretch" wrap="nowrap">
            <Box className={styles.mobileImage} />

            <Stack gap={5} align="flex-start" justify="space-between" className={styles.mobileContent}>
              <Stack gap={3}>
                <Text fz={12} fw={700} c="var(--color-text)">
                  O Nas
                </Text>
                <Title order={2} fz={14} fw={800} c="brandBlue.8" lh={1.25}>
                  SERWIS SUBARU – USŁUGI SAMOCHODOWE GDAŃSK
                </Title>
                <Text fz={12.5} lh={1.45} c="var(--color-text-muted)">
                  Firma OES SERWIS jest serwisem samochodowym specjalizującym się głównie w
                  naprawach pojazdów marek japońskich oraz koreańskich.
                </Text>
              </Stack>

              <Button
                component="a"
                href="#kontakt"
                radius="xl"
                size="xs"
                fz={10.5}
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
                naprawach pojazdów marek japońskich oraz koreańskich. Auta europejskie również
                nie stanowią dla nas problemu. Oferujemy bardzo dobrą znajomość przede wszystkim
                marki: SUBARU i MAZDA.
              </Text>

              <Text fz={13} lh={1.6} c="#364152">
                Regularne przeglądy techniczne to gwarancja prawidłowego funkcjonowania Państwa
                pojazdów, pozwala nam zminimalizować wystąpienie nagłej usterki i dbać o
                bezpieczeństwo naszych klientów.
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
