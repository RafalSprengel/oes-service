'use client';

import { Anchor, Box, Container, Grid, Group, Stack, Text, Title } from '@mantine/core';
import { IconClock, IconMail, IconMapPin, IconPhone } from '@tabler/icons-react';

export function Footer() {
  return (
    <Box
      component="footer"
      id="kontakt"
      pos="relative"
      mih={220}
      display="flex"
      style={{
        alignItems: 'center',
        overflow: 'hidden',
        background:
          'repeating-linear-gradient(35deg, rgba(255,255,255,0.03) 0px, rgba(255,255,255,0.03) 2px, transparent 2px, transparent 16px), linear-gradient(135deg, #081c36 0%, #103866 65%, #1c5391 100%)',
      }}
    >
      <Box
        pos="absolute"
        inset={0}
        style={{
          background:
            'linear-gradient(90deg, rgba(6, 21, 40, 0.9) 0%, rgba(9, 32, 62, 0.78) 65%, rgba(6, 21, 40, 0.92) 100%)',
        }}
      />

      <Container size="lg" py={34} w="100%" pos="relative" style={{ zIndex: 2 }}>
        <Grid gutter={32} align="flex-end">
          <Grid.Col span={{ base: 12, md: 7 }}>
            <Title order={2} fz={22} fw={800} c="#ffffff">
              Kontakt
            </Title>

            <Stack gap={10} mt="md">
              <Group gap={10}>
                <IconMapPin size={17} stroke={2.2} color="#7cc0ff" style={{ flexShrink: 0 }} />
                <Text fz={12.5} c="#e2e8f0">
                  Kartuska 234C, 80-125 Gdańsk
                </Text>
              </Group>

              <Group gap={10}>
                <IconPhone size={17} stroke={2.2} color="#7cc0ff" style={{ flexShrink: 0 }} />
                <Anchor href="tel:797061490" fz={12.5} fw={600} c="#ffffff" underline="hover">
                  797-061-490
                </Anchor>
              </Group>

              <Group gap={10}>
                <IconPhone size={17} stroke={2.2} color="#7cc0ff" style={{ flexShrink: 0 }} />
                <Anchor href="tel:797429491" fz={12.5} fw={600} c="#ffffff" underline="hover">
                  797-429-491
                </Anchor>
              </Group>

              <Group gap={10}>
                <IconClock size={17} stroke={2.2} color="#7cc0ff" style={{ flexShrink: 0 }} />
                <Text fz={12.5} c="#e2e8f0">
                  Godziny Otwarcia: Pn-Pt od 7:00 do 16:00
                </Text>
              </Group>

              <Group gap={10}>
                <IconMail size={17} stroke={2.2} color="#7cc0ff" style={{ flexShrink: 0 }} />
                <Anchor
                  href="mailto:kontakt@oes-serwis.pl"
                  fz={12.5}
                  fw={600}
                  c="#ffffff"
                  underline="hover"
                >
                  kontakt@oes-serwis.pl
                </Anchor>
              </Group>
            </Stack>
          </Grid.Col>

          <Grid.Col span={{ base: 12, md: 5 }}>
            <Stack gap={2} align={{ base: 'flex-start', md: 'flex-end' }} c="#ffffff">
              <Text fz={12} lts={3} c="#cfe4ff">
                ★ ★★★
              </Text>
              <Text fz={20} fw={800} lts="0.2em" lh={1.2}>
                SUBARU
              </Text>
              <Text fz={11} fs="italic" c="#cbd5e1">
                Confidence in Motion
              </Text>
            </Stack>
          </Grid.Col>
        </Grid>
      </Container>
    </Box>
  );
}
