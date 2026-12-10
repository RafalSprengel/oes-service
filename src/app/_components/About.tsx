'use client';

import { Box, Button, Container, Flex, Grid, Paper, Stack, Text, Title } from '@mantine/core';
import { IconArrowRight } from '@tabler/icons-react';

export function About() {
  return (
    <Box
      component="section"
      id="o-nas"
      py={45}
      style={{
        background: 'linear-gradient(180deg, #f8fafd 0%, #f1f5fa 100%)',
        borderTop: '1px solid #e8eef5',
        borderBottom: '1px solid #e8eef5',
      }}
    >
      <Container size="lg">
        <Paper
          hiddenFrom="md"
          p="sm"
          radius="lg"
          bg="#ffffff"
          style={{
            boxShadow: '0 8px 24px rgba(15, 35, 65, 0.1)',
            border: '1px solid #e8eef5',
          }}
        >
          <Flex gap="sm" align="stretch" wrap="nowrap">
            <Flex
              w={135}
              mih={148}
              p={8}
              align="flex-end"
              justify="center"
              style={{
                flexShrink: 0,
                borderRadius: 10,
                background:
                  'linear-gradient(180deg, rgba(16, 54, 98, 0.15) 0%, rgba(10, 32, 60, 0.72) 100%), linear-gradient(135deg, #64748b 0%, #334155 55%, #1e293b 100%)',
              }}
            >
              <Text fz={9} fw={700} c="#f1f5f9" ta="center" lh={1.2}>
                135x148
                <br />
                SERWIS
              </Text>
            </Flex>

            <Stack gap={5} align="flex-start" justify="space-between" style={{ flex: 1, minWidth: 0 }}>
              <Stack gap={3}>
                <Text fz={11.5} fw={700} c="#1c2430">
                  O Nas
                </Text>
                <Title order={2} fz={12} fw={800} c="brandBlue.8" lh={1.2}>
                  SERWIS SUBARU – USŁUGI SAMOCHODOWE GDAŃSK
                </Title>
                <Text fz={10} lh={1.35} c="#364152">
                  Firma OES SERWIS jest serwisem samochodowym specjalizującym się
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
                style={{ boxShadow: '0 3px 10px rgba(11, 44, 84, 0.24)' }}
              >
                Dowiedz się więcej
              </Button>
            </Stack>
          </Flex>
        </Paper>

        <Grid gutter={36} align="center" visibleFrom="md">
          <Grid.Col span={{ base: 12, md: 5 }}>
            <Flex
              h={225}
              p="sm"
              align="flex-end"
              style={{
                borderRadius: 10,
                boxShadow: '0 10px 22px rgba(15, 23, 42, 0.16)',
                background:
                  'linear-gradient(180deg, rgba(16, 54, 98, 0.15) 0%, rgba(10, 32, 60, 0.72) 100%), linear-gradient(135deg, #64748b 0%, #334155 55%, #1e293b 100%)',
              }}
            >
              <Paper
                px={10}
                py={5}
                radius="sm"
                bg="rgba(10, 32, 60, 0.82)"
                bd="1px solid rgba(255, 255, 255, 0.22)"
              >
                <Text fz={10} fw={600} c="#f1f5f9" lts="0.05em">
                  SUBARU • PLACEHOLDER ZDJĘCIA FLOTY
                </Text>
              </Paper>
            </Flex>
          </Grid.Col>

          <Grid.Col span={{ base: 12, md: 7 }}>
            <Stack gap="sm" align="flex-start">
              <Text fz={12} fw={700} tt="uppercase" lts="0.06em" c="brandBlue.5">
                O Nas
              </Text>

              <Title order={2} fz={20} fw={800} c="brandBlue.7" lh={1.25}>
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
          </Grid.Col>
        </Grid>
      </Container>
    </Box>
  );
}
