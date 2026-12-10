'use client';

import { Box, Center, Container, Grid, List, ListItem, Paper, Stack, Text } from '@mantine/core';
import { IconCheck } from '@tabler/icons-react';

export function Offer() {
  return (
    <Box
      component="section"
      py={40}
      style={{
        background: 'linear-gradient(180deg, #f7f9fc 0%, #ffffff 100%)',
        borderBottom: '1px solid #edf1f6',
      }}
    >
      <Container size="lg">
        <Grid gutter={32} align="center">
          <Grid.Col span={{ base: 12, md: 3 }}>
            <Stack gap="sm" align="flex-start">
              <Paper
                px={22}
                py={12}
                radius="md"
                c="#ffffff"
                style={{
                  background: 'linear-gradient(160deg, #1b59a3 0%, #0d3261 100%)',
                  boxShadow: '0 6px 16px rgba(13, 50, 97, 0.22)',
                }}
              >
                <Stack gap={2} align="center">
                  <Text fz={11} lts={3} lh={1.1} c="#dceaff">
                    ★ ★★★
                  </Text>
                  <Text fz={17} fw={800} lts="0.18em" lh={1.2}>
                    SUBARU
                  </Text>
                </Stack>
              </Paper>

              <List
                spacing={5}
                size="sm"
                c="#364152"
                icon={<IconCheck size={15} stroke={2.6} color="var(--mantine-color-brandBlue-7)" />}
              >
                <ListItem fw={700} c="brandBlue.7">
                  SERWIS SUBARU
                </ListItem>
                <ListItem>
                  tel:{' '}
                  <Text span fw={700} c="brandBlue.7">
                    797-429-491
                  </Text>
                </ListItem>
                <ListItem>
                  tel:{' '}
                  <Text span fw={700} c="brandBlue.7">
                    797-061-490
                  </Text>
                </ListItem>
              </List>
            </Stack>
          </Grid.Col>

          <Grid.Col span={{ base: 12, md: 5 }}>
            <Stack gap={6} pl={{ base: 0, md: 8 }}>
              <Text fz={22} fw={700} lh={1.2} c="brandBlue.7">
                Wymiana Opon
              </Text>
              <Text fz={46} fw={800} lh={1.05} c="brandBlue.7" lts="-0.02em">
                80 zł
                <Text span fz={22} fw={700} ml={2} style={{ verticalAlign: 'super' }}>
                  *
                </Text>
              </Text>

              <List
                spacing={6}
                mt={6}
                fz={14}
                fw={600}
                c="#1c2430"
                icon={<IconCheck size={16} stroke={2.6} color="var(--mantine-color-brandBlue-7)" />}
              >
                <ListItem>Wyważanie Kół</ListItem>
                <ListItem>Optymalizacja Kół</ListItem>
                <ListItem>Wymiana Wentyli</ListItem>
              </List>

              <Text mt={8} fz={10.5} c="#6c7989">
                *Cena jest uzależniona od rodzaju i wielkości felg.
              </Text>
            </Stack>
          </Grid.Col>

          <Grid.Col span={{ base: 12, md: 4 }}>
            <Center
              h={210}
              p="sm"
              style={{
                borderRadius: 10,
                alignItems: 'flex-end',
                boxShadow: '0 10px 24px rgba(15, 23, 42, 0.18)',
                background:
                  'radial-gradient(circle at 65% 50%, rgba(255,255,255,0.14) 0%, rgba(15,23,42,0.78) 100%), repeating-linear-gradient(60deg, #1e293b 0px, #1e293b 10px, #0f172a 10px, #0f172a 20px)',
              }}
            >
              <Paper
                px={10}
                py={5}
                radius="sm"
                bg="rgba(15, 23, 42, 0.78)"
                bd="1px solid rgba(255, 255, 255, 0.22)"
              >
                <Text fz={10} fw={600} c="#e2e8f0" lts="0.05em">
                  PLACEHOLDER ZDJĘCIA • WYMIANA OPON
                </Text>
              </Paper>
            </Center>
          </Grid.Col>
        </Grid>
      </Container>
    </Box>
  );
}
