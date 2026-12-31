'use client';

import { useState } from 'react';
import {
  Box,
  Container,
  Drawer,
  Group,
  List,
  ListItem,
  Paper,
  SimpleGrid,
  Title,
  UnstyledButton,
} from '@mantine/core';
import { useDisclosure } from '@mantine/hooks';
import { IconCheck, IconChevronRight } from '@tabler/icons-react';
import { InView } from '../../components/animations/InView';
import BrakeDiscIcon from '../../components/icons/BrakeDiscIcon';
import ExhaustIcon from '../../components/icons/ExhaustIcon';
import LightningIcon from '../../components/icons/LightningIcon';
import OilCanIcon from '../../components/icons/OilCanIcon';
import SnowflakeIcon from '../../components/icons/SnowflakeIcon';
import WheelIcon from '../../components/icons/WheelIcon';
import { SectionHeading } from './SectionHeading';
import styles from './Services.module.css';

const SERVICE_CATEGORIES = [
  {
    title: 'Oleje i Filtry',
    icon: OilCanIcon,
    items: [
      'Wymiana oleju w silniku',
      'Wymiana oleju w skrzyni biegów',
      'Wymiana filtrów (oleju, paliwa, powietrza, kabinowych)',
      'Wymiana płynu chłodniczego',
    ],
  },
  {
    title: 'Układ Hamulcowy',
    icon: BrakeDiscIcon,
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
    icon: ExhaustIcon,
    items: [
      'Kontrola stanu układu wydechowego',
      'Wymiana tłumików',
      'Wymiana katalizatorów',
      'Wymiana sond',
    ],
  },
  {
    title: 'Wulkanizacja',
    icon: WheelIcon,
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
    icon: SnowflakeIcon,
    items: [
      'Naprawa i wymiana przewodów aluminiowych klimatyzacji',
      'Uszczelnienie złączy klimatyzacji',
      'Wymiana parowników, kondensatorów, sprężarek i osuszaczy',
      'Naprawa i wymiana wentylatorów',
      'Odzyskiwanie i uzupełnianie czynnika chłodzącego',
      'Wymiana czynnika chłodzącego',
      'Ozonowanie',
    ],
  },
  {
    title: 'Układ Zapłonowy',
    icon: LightningIcon,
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
  const [opened, { open, close }] = useDisclosure(false);
  // Osobno od "opened", żeby treść nie znikała w trakcie animacji zamykania.
  const [selected, setSelected] = useState(SERVICE_CATEGORIES[0]);

  return (
    <Box component="section" id="uslugi" py={{ base: 'xl', md: 56 }} bg="#ffffff">
      <Container size="lg" px={{ base: 'xs', md: 'md' }}>
        <SectionHeading title="Nasze usługi" mb={{ base: 10, md: 26 }} />

        <SimpleGrid cols={2} spacing={8} verticalSpacing={8} hiddenFrom="md">
          {SERVICE_CATEGORIES.map((category) => {
            const IconComponent = category.icon;

            return (
              <UnstyledButton
                key={category.title}
                className={styles.tile}
                aria-haspopup="dialog"
                onClick={() => {
                  setSelected(category);
                  open();
                }}
              >
                <span className={styles.tileIcon}>
                  <IconComponent />
                </span>
                <span className={styles.tileTitle}>{category.title}</span>
                <IconChevronRight className={styles.tileChevron} size={16} stroke={2.4} />
              </UnstyledButton>
            );
          })}
        </SimpleGrid>

        <Drawer
          opened={opened}
          onClose={close}
          position="bottom"
          size="auto"
          title={selected.title}
          classNames={{ content: styles.sheet, title: styles.sheetTitle }}
          closeButtonProps={{ 'aria-label': 'Zamknij' }}
        >
          <List
            spacing={10}
            size="sm"
            c="var(--color-heading)"
            fw={500}
            lh={1.45}
            pb="md"
            icon={<IconCheck size={15} stroke={2.6} color="var(--color-brand)" />}
          >
            {selected.items.map((item) => (
              <ListItem key={item}>{item}</ListItem>
            ))}
          </List>
        </Drawer>

        <SimpleGrid cols={{ base: 1, sm: 2, md: 3 }} spacing={20} visibleFrom="md">
          {SERVICE_CATEGORIES.map(({ title, icon: IconComponent, items }, index) => (
            <InView key={title} effect="fade-up" delay={index * 0.1}>
              <Paper h="100%" radius="md" p="lg" className={styles.card}>
                <Group align="flex-start" gap="md" wrap="nowrap">
                  <span style={{ flexShrink: 0, display: 'inline-flex', marginTop: 2 }}>
                    <IconComponent width={72} height={72} />
                  </span>
                  <div style={{ minWidth: 0, flex: 1 }}>
                    <Title order={3} fz={16} fw={800} c="#142b4c" lh={1.25} mb={8}>
                      {title}
                    </Title>
                    <List
                      spacing={4}
                      size="xs"
                      c="#142b4c"
                      fw={500}
                      lh={1.45}
                      icon={<IconCheck size={13} stroke={2.5} color="var(--mantine-color-brandBlue-6)" />}
                    >
                      {items.map((item) => (
                        <ListItem key={item}>{item}</ListItem>
                      ))}
                    </List>
                  </div>
                </Group>
              </Paper>
            </InView>
          ))}
        </SimpleGrid>
      </Container>
    </Box>
  );
}
