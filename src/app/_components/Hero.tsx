import { Anchor, Box, Button, Container, Group, Stack, Text, Title } from '@mantine/core';
import { IconArrowRight, IconPhone } from '@tabler/icons-react';

export function Hero() {
  return (
    <Box
      component="section"
      id="top"
      pos="relative"
      mih={390}
      display="flex"
      style={{
        alignItems: 'center',
        overflow: 'hidden',
        background:
          'radial-gradient(circle at 72% 45%, rgba(120, 180, 245, 0.26) 0%, rgba(12, 39, 73, 0.1) 48%, rgba(6, 20, 38, 0.72) 100%), repeating-linear-gradient(-45deg, rgba(255,255,255,0.025) 0px, rgba(255,255,255,0.025) 2px, transparent 2px, transparent 14px), linear-gradient(120deg, #153e6e 0%, #245b96 52%, #0e2948 100%)',
      }}
    >
      <Box
        pos="absolute"
        inset={0}
        style={{
          background:
            'linear-gradient(90deg, rgba(255,255,255,0.94) 0%, rgba(255,255,255,0.86) 36%, rgba(255,255,255,0.32) 62%, rgba(9,28,52,0.38) 100%)',
        }}
      />

      <Container size="lg" py={{ base: 28, sm: 44 }} pb={{ base: 48, sm: 44 }} w="100%" pos="relative" style={{ zIndex: 2 }}>
        <Box maw={{ base: 230, sm: 440 }}>
          <Title
            order={1}
            fz={{ base: 34, sm: 40, md: 44 }}
            lh={1.04}
            c="brandBlue.8"
            lts="-0.02em"
          >
            SERWIS
            <br />
            SUBARU
            <br />
            GDAŃSK
          </Title>

          <Text mt={10} fz={{ base: 13, sm: 15 }} fw={500} lh={1.4} c="#1f2d3d">
            Profesjonalny serwis samochodowy z pasją do japońskiej motoryzacji
          </Text>

          <Button
            component="a"
            href="tel:797061490"
            hiddenFrom="sm"
            mt={16}
            radius="xl"
            size="sm"
            fw={700}
            leftSection={<IconPhone size={15} stroke={2.4} />}
            variant="gradient"
            gradient={{ from: 'brandBlue.6', to: 'brandBlue.9', deg: 135 }}
            style={{ boxShadow: '0 4px 12px rgba(11, 44, 84, 0.28)' }}
          >
            797-061-490
          </Button>

          <Stack gap={6} mt={16} visibleFrom="sm">
            <Group gap={8}>
              <IconPhone size={17} stroke={2.4} color="var(--mantine-color-brandBlue-7)" />
              <Anchor href="tel:797429491" fz={15} fw={700} c="brandBlue.7" underline="hover">
                797-429-491
              </Anchor>
            </Group>
            <Group gap={8}>
              <IconPhone size={17} stroke={2.4} color="var(--mantine-color-brandBlue-7)" />
              <Anchor href="tel:797061490" fz={15} fw={700} c="brandBlue.7" underline="hover">
                797-061-490
              </Anchor>
            </Group>
          </Stack>

          <Button
            component="a"
            href="#kontakt"
            visibleFrom="sm"
            mt={18}
            radius="xl"
            size="sm"
            rightSection={<IconArrowRight size={15} stroke={2.4} />}
            variant="gradient"
            gradient={{ from: 'brandBlue.6', to: 'brandBlue.8', deg: 135 }}
            style={{ boxShadow: '0 4px 12px rgba(11, 44, 84, 0.28)' }}
          >
            Skontaktuj się z nami
          </Button>
        </Box>
      </Container>
    </Box>
  );
}
