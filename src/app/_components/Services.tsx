import { Box, Container, Group, List, ListItem, Paper, SimpleGrid, Text, Title } from '@mantine/core';
import {
  IconCarTurbine,
  IconCheck,
  IconChevronRight,
  IconDisc,
  IconDroplet,
  IconFlame,
  IconSnowflake,
  IconWind,
} from '@tabler/icons-react';
import styles from './Services.module.css';

const SERVICE_CATEGORIES = [
  {
    title: 'Oleje i Filtry',
    icon: IconDroplet,
    items: [
      'Wymiana oleju w silniku',
      'Wymiana oleju w skrzyni biegów',
      'Wymiana filtrów (oleju, paliwa, powietrza, kabinowych)',
      'Wymiana płynu chłodniczego',
    ],
  },
  {
    title: 'Układ Hamulcowy',
    icon: IconDisc,
    items: [
      'Wymiana klocków hamulcowych',
      'Wymiana tarcz hamulcowych',
      'Wymiana bębnów, szczęk i cylinderków',
      'Wymiana płynu hamulcowego',
      'Kontrola stanu układu hamulcowego',
    ],
  },
  {
    title: 'Układ Wydechowy',
    icon: IconWind,
    items: [
      'Kontrola stanu układu wydechowego',
      'Wymiana tłumików',
      'Wymiana katalizatorów',
      'Wymiana sond',
    ],
  },
  {
    title: 'Wulkanizacja',
    icon: IconCarTurbine,
    items: [
      'Zdjęcie i założenie koła',
      'Montaż i demontaż opony',
      'Wyczyszczenie felgi',
      'Wymiana wentyla',
      'Komputerowe wyważanie koła',
      'Naprawa uszkodzonej opony',
      'Przełożenie kompletnych kół',
    ],
  },
  {
    title: 'Klimatyzacja',
    icon: IconSnowflake,
    items: [
      'Naprawa i wymiana przewodów',
      'Uszczelnienie złączy',
      'Wymiana parowników, kondensatorów',
      'Odzyskiwanie i uzupełnianie czynnika',
      'Wymiana czynnika chłodzącego',
      'Ozonowanie',
    ],
  },
  {
    title: 'Układ Zapłonowy',
    icon: IconFlame,
    items: [
      'Kontrola układu ładowania',
      'Kontrola stanu akumulatora',
      'Wymiana świec zapłonowych i żarowych',
      'Wymiana paska alternatora',
      'Wymiana alternatora',
      'Wymiana rozrusznika',
    ],
  },
];

export function Services() {
  return (
    <Box component="section" id="uslugi" py={{ base: 20, md: 46 }} bg="#ffffff">
      <Container size="lg">
        <Group align="center" gap="sm" hiddenFrom="md" mb={16}>
          <Box h={1} bg="#cbd5e1" style={{ flex: 1 }} />
          <Title order={2} ta="center" fz={18} fw={800} c="#1c2430" lts="-0.01em">
            Nasze usługi
          </Title>
          <Box h={1} bg="#cbd5e1" style={{ flex: 1 }} />
        </Group>

        <Title order={2} ta="center" fz={26} fw={800} c="brandBlue.7" lts="-0.01em" visibleFrom="md">
          Nasze usługi
        </Title>

        <SimpleGrid cols={2} spacing={10} hiddenFrom="md">
          {SERVICE_CATEGORIES.map(({ title, icon: IconComponent }) => (
            <Paper
              key={title}
              radius="md"
              px={10}
              py={11}
              bg="#ffffff"
              style={{
                border: '1px solid #e2e9f2',
                boxShadow: '0 4px 12px rgba(15, 59, 110, 0.06)',
              }}
            >
              <Group gap={8} wrap="nowrap" justify="space-between">
                <Group gap={8} wrap="nowrap" style={{ minWidth: 0 }}>
                  <IconComponent
                    size={22}
                    stroke={1.8}
                    color="var(--mantine-color-brandBlue-7)"
                    style={{ flexShrink: 0 }}
                  />
                  <Text fz={11.5} fw={700} c="#1c2430" lh={1.2}>
                    {title}
                  </Text>
                </Group>
                <IconChevronRight
                  size={14}
                  stroke={2.2}
                  color="var(--mantine-color-brandBlue-7)"
                  style={{ flexShrink: 0 }}
                />
              </Group>
            </Paper>
          ))}
        </SimpleGrid>

        <SimpleGrid cols={{ base: 1, sm: 2, md: 3 }} spacing={22} mt={28} visibleFrom="md">
          {SERVICE_CATEGORIES.map(({ title, icon: IconComponent, items }) => (
            <Paper key={title} radius="md" p="lg" className={styles.card}>
              <Group gap="sm" pb={10} mb="md" style={{ borderBottom: '1px solid #d8e2ee' }}>
                <IconComponent
                  size={26}
                  stroke={2}
                  color="var(--mantine-color-brandBlue-7)"
                  style={{ flexShrink: 0 }}
                />
                <Title order={3} fz={15.5} fw={700} c="brandBlue.7" lh={1.25}>
                  {title}
                </Title>
              </Group>

              <List
                spacing={5}
                size="xs"
                c="#2b3646"
                lh={1.45}
                icon={<IconCheck size={13} stroke={2.5} color="var(--mantine-color-brandBlue-6)" />}
              >
                {items.map((item) => (
                  <ListItem key={item}>{item}</ListItem>
                ))}
              </List>
            </Paper>
          ))}
        </SimpleGrid>
      </Container>
    </Box>
  );
}
