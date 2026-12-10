'use client';

import {
  Anchor,
  Badge,
  Box,
  Burger,
  Button,
  Container,
  Drawer,
  Group,
  Stack,
  Text,
} from '@mantine/core';
import { useDisclosure } from '@mantine/hooks';
import { IconPhone } from '@tabler/icons-react';
import styles from './Header.module.css';

const NAV_ITEMS = [
  { label: 'Strona główna', href: '#top' },
  { label: 'Nasze usługi', href: '#uslugi' },
  { label: 'O nas', href: '#o-nas' },
  { label: 'Opinie', href: '#opinie' },
  { label: 'Kontakt', href: '#kontakt' },
];

export function Header() {
  const [opened, { toggle, close }] = useDisclosure(false);

  return (
    <Box
      component="header"
      pos="sticky"
      top={0}
      h={62}
      style={{
        zIndex: 50,
        background: 'linear-gradient(180deg, rgba(255,255,255,0.98) 0%, rgba(244,247,251,0.96) 100%)',
        borderBottom: '1px solid #e2e8f0',
        boxShadow: '0 2px 10px rgba(15, 59, 110, 0.08)',
        backdropFilter: 'blur(8px)',
      }}
    >
      <Container size="lg" h="100%">
        <Group h="100%" justify="space-between" wrap="nowrap">
          <Group gap="xs" wrap="nowrap">
            <Badge
              radius="xs"
              size="md"
              fw={800}
              variant="gradient"
              gradient={{ from: 'brandBlue.8', to: 'brandBlue.5', deg: 135 }}
            >
              OES
            </Badge>
            <Stack gap={0}>
              <Text fz={15} fw={800} lh={1.1} c="brandBlue.7" lts="0.02em">
                OES SERWIS
              </Text>
              <Text fz={8.5} fw={700} lh={1.2} c="#5a687a" lts="0.08em">
                SERWIS SAMOCHODOWY
              </Text>
            </Stack>
          </Group>

          <Group component="nav" gap={26} visibleFrom="md">
            {NAV_ITEMS.map((item) => (
              <Anchor key={item.href} href={item.href} className={styles.navLink}>
                {item.label}
              </Anchor>
            ))}
          </Group>

          <Group gap="xs" wrap="nowrap">
            <Button
              component="a"
              href="tel:797061490"
              radius="xl"
              size="xs"
              fw={700}
              leftSection={<IconPhone size={14} stroke={2.4} />}
              variant="gradient"
              gradient={{ from: 'brandBlue.6', to: 'brandBlue.9', deg: 135 }}
              style={{ boxShadow: '0 3px 10px rgba(10, 40, 76, 0.25)' }}
            >
              797-061-490
            </Button>
            <Burger
              opened={opened}
              onClick={toggle}
              hiddenFrom="md"
              size="sm"
              color="var(--mantine-color-brandBlue-8)"
              aria-label="Toggle navigation"
            />
          </Group>
        </Group>
      </Container>

      <Drawer
        opened={opened}
        onClose={close}
        position="right"
        size="xs"
        title="OES SERWIS"
        hiddenFrom="md"
      >
        <Stack gap="md" mt="md">
          {NAV_ITEMS.map((item) => (
            <Anchor
              key={item.href}
              href={item.href}
              onClick={close}
              fz={16}
              fw={600}
              c="#1c2430"
              underline="never"
            >
              {item.label}
            </Anchor>
          ))}
        </Stack>
      </Drawer>
    </Box>
  );
}
