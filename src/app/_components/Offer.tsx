'use client';

import {
  Box,
  Center,
  Container,
  Divider,
  Flex,
  Grid,
  Group,
  List,
  ListItem,
  Paper,
  Stack,
  Text,
} from '@mantine/core';
import { IconCheck } from '@tabler/icons-react';

export function Offer() {
  return (
    <Box
      component="section"
      py={{ base: 0, md: 40 }}
      pb={{ base: 20, md: 40 }}
      mt={{ base: -28, md: 0 }}
      pos="relative"
      style={{
        zIndex: 3,
        background: 'linear-gradient(180deg, transparent 0%, #f7f9fc 18%, #ffffff 100%)',
        borderBottom: '1px solid #edf1f6',
      }}
    >
      <Container size="lg">
        <Stack gap={12} hiddenFrom="md">
          <Paper
            p="sm"
            radius="lg"
            bg="#ffffff"
            style={{
              boxShadow: '0 8px 24px rgba(15, 35, 65, 0.12)',
              border: '1px solid #e8eef5',
            }}
          >
            <Flex align="center" gap="sm" wrap="nowrap">
              <Center
                w={78}
                h={78}
                style={{
                  flexShrink: 0,
                  borderRadius: 10,
                  background: 'linear-gradient(135deg, #1e293b 0%, #0f172a 100%)',
                }}
              >
                <Text fz={9} fw={700} c="#cbd5e1" ta="center" lh={1.2}>
                  78x78
                  <br />
                  OPONY
                </Text>
              </Center>

              <Stack gap={2} style={{ flex: 1, minWidth: 0 }}>
                <Text fz={13} fw={700} lh={1.2} c="#1c2430">
                  Wymiana Opon
                </Text>
                <Text fz={28} fw={800} lh={1.05} c="brandBlue.7" lts="-0.02em">
                  80 zł
                  <Text span fz={16} fw={700} ml={1} style={{ verticalAlign: 'super' }}>
                    *
                  </Text>
                </Text>
                <Text fz={8} lh={1.2} c="#6c7989">
                  *Cena jest uzależniona od rodzaju i wielkości felg.
                </Text>
              </Stack>

              <Divider orientation="vertical" color="#e2e8f0" />

              <List
                spacing={4}
                fz={10.5}
                fw={600}
                c="#1c2430"
                style={{ flexShrink: 0 }}
                icon={<IconCheck size={13} stroke={2.6} color="var(--mantine-color-brandBlue-7)" />}
              >
                <ListItem>Wyważanie Kół</ListItem>
                <ListItem>Optymalizacja Kół</ListItem>
                <ListItem>Wymiana Wentyli</ListItem>
              </List>
            </Flex>
          </Paper>

          <Paper
            p="sm"
            radius="lg"
            bg="#ffffff"
            style={{
              boxShadow: '0 8px 24px rgba(15, 35, 65, 0.1)',
              border: '1px solid #e8eef5',
            }}
          >
            <Group gap="sm" wrap="nowrap" align="center">
              <Stack gap={4} align="center" w={104} style={{ flexShrink: 0 }}>
                <Paper
                  px={14}
                  py={6}
                  radius="xl"
                  c="#ffffff"
                  style={{
                    background: 'linear-gradient(160deg, #1b59a3 0%, #0d3261 100%)',
                    boxShadow: '0 4px 10px rgba(13, 50, 97, 0.22)',
                  }}
                >
                  <Text fz={9} lts={2} lh={1} c="#dceaff" ta="center">
                    ★ ★★★
                  </Text>
                </Paper>
                <Text fz={13} fw={800} lts="0.16em" c="#1c2430" lh={1.1}>
                  SUBARU
                </Text>
              </Stack>

              <Divider orientation="vertical" color="#cbd5e1" h={48} />

              <Stack gap={2} style={{ flex: 1 }}>
                <Text fz={16} fw={800} c="brandBlue.8" lh={1.2}>
                  Serwis Subaru
                </Text>
                <Text fz={10.5} fw={500} c="#364152" lh={1.35}>
                  Serwis Pogwarancyjny Aut Japońskich: Subaru, Toyota, Mazda, Mitsubishi
                </Text>
              </Stack>
            </Group>
          </Paper>
        </Stack>

        <Grid gutter={32} align="center" visibleFrom="md">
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
