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
import { useTranslations } from 'next-intl';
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
  { id: 'oils', icon: OilCanIcon },
  { id: 'brakes', icon: BrakeDiscIcon },
  { id: 'exhaust', icon: ExhaustIcon },
  { id: 'tires', icon: WheelIcon },
  { id: 'ac', icon: SnowflakeIcon },
  { id: 'ignition', icon: LightningIcon },
] as const;

type ServiceCategoryId = (typeof SERVICE_CATEGORIES)[number]['id'];

export function Services() {
  const t = useTranslations('Services');
  const [opened, { open, close }] = useDisclosure(false);
  const [selectedId, setSelectedId] = useState<ServiceCategoryId>(SERVICE_CATEGORIES[0].id);

  const selectedItems = t.raw(`categories.${selectedId}.items`) as string[];

  return (
    <Box
      component="section"
      id="uslugi"
      py={{ base: 'xl', md: 56 }}
      bg="#ffffff"
    >
      <Container
        size="lg"
        px={{ base: 'xs', md: 'md' }}
      >
        <SectionHeading
          title={t('heading')}
          mb={{ base: 10, md: 26 }}
        />

        <SimpleGrid
          cols={2}
          spacing={8}
          verticalSpacing={8}
          hiddenFrom="md"
        >
          {SERVICE_CATEGORIES.map((category) => {
            const IconComponent = category.icon;

            return (
              <UnstyledButton
                key={category.id}
                className={styles.tile}
                aria-haspopup="dialog"
                onClick={() => {
                  setSelectedId(category.id);
                  open();
                }}
              >
                <span className={styles.tileIcon}>
                  <IconComponent />
                </span>
                <span className={styles.tileTitle}>{t(`categories.${category.id}.title`)}</span>
                <IconChevronRight
                  className={styles.tileChevron}
                  size={16}
                  stroke={2.4}
                />
              </UnstyledButton>
            );
          })}
        </SimpleGrid>

        <Drawer
          opened={opened}
          onClose={close}
          position="bottom"
          size="auto"
          title={t(`categories.${selectedId}.title`)}
          classNames={{ content: styles.sheet, title: styles.sheetTitle }}
          closeButtonProps={{ 'aria-label': t('closeDrawer') }}
        >
          <List
            spacing={10}
            size="sm"
            c="var(--color-heading)"
            fw={500}
            lh={1.45}
            pb="md"
            icon={
              <IconCheck
                size={15}
                stroke={2.6}
                color="var(--color-brand)"
              />
            }
          >
            {selectedItems.map((item) => (
              <ListItem key={item}>{item}</ListItem>
            ))}
          </List>
        </Drawer>

        <SimpleGrid
          cols={{ base: 1, sm: 2, md: 3 }}
          spacing={20}
          visibleFrom="md"
        >
          {SERVICE_CATEGORIES.map(({ id, icon: IconComponent }, index) => {
            const items = t.raw(`categories.${id}.items`) as string[];

            return (
              <InView
                key={id}
                effect="fade-up"
                delay={index * 0.1}
              >
                <Paper
                  h="100%"
                  radius="md"
                  p="lg"
                  className={styles.card}
                >
                  <Group
                    align="flex-start"
                    gap="md"
                    wrap="nowrap"
                  >
                    <span style={{ flexShrink: 0, display: 'inline-flex', marginTop: 2 }}>
                      <IconComponent
                        width={72}
                        height={72}
                      />
                    </span>
                    <div style={{ minWidth: 0, flex: 1 }}>
                      <Title
                        order={3}
                        fz={16}
                        fw={800}
                        c="#142b4c"
                        lh={1.25}
                        mb={8}
                      >
                        {t(`categories.${id}.title`)}
                      </Title>
                      <List
                        spacing={4}
                        size="xs"
                        c="#142b4c"
                        fw={500}
                        lh={1.45}
                        icon={
                          <IconCheck
                            size={13}
                            stroke={2.5}
                            color="var(--mantine-color-brandBlue-6)"
                          />
                        }
                      >
                        {items.map((item) => (
                          <ListItem key={item}>{item}</ListItem>
                        ))}
                      </List>
                    </div>
                  </Group>
                </Paper>
              </InView>
            );
          })}
        </SimpleGrid>
      </Container>
    </Box>
  );
}
