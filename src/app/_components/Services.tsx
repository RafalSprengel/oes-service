import { Box, Container, Group, List, ListItem, Paper, SimpleGrid, Title } from '@mantine/core';
import {
  IconCarTurbine,
  IconCheck,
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
    <Box component="section" id="uslugi" py={46} bg="#ffffff">
      <Container size="lg">
        <Title order={2} ta="center" fz={26} fw={800} c="brandBlue.7" lts="-0.01em">
          Nasze usługi
        </Title>

        <SimpleGrid cols={{ base: 1, sm: 2, md: 3 }} spacing={22} mt={28}>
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
