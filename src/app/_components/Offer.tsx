import {
  Box,
  Center,
  Container,
  Flex,
  List,
  ListItem,
  Paper,
  Stack,
  Text,
} from '@mantine/core';
import { IconCheck } from '@tabler/icons-react';
import { useTranslations } from 'next-intl';
import styles from './Offer.module.css';
import { InView } from '../../components/animations/InView';
import SubaruLogo from '../../components/icons/Subaru-logo.jsx';
import { COMPANY } from '../../config/company';

const TIRE_SERVICE_IDS = ['balancing', 'optimization', 'valves'] as const;

export function Offer() {
  const t = useTranslations('Offer');

  return (
    <Box
      component="section"
      py={{ base: 0, md: 56 }}
      pb={{ base: 'xl', md: 56 }}
      mt={{ base: -34, md: 0 }}
      pos="relative"
      className={styles.section}
    >
      <Container
        size="lg"
        px={{ base: 'xs', md: 'md' }}
      >
        <Stack gap={10} hiddenFrom="md">
          <InView effect="fade-left">
            <Paper
              radius="lg"
              bg="#ffffff"
              className={styles.mobileCard}
            >
              <div className={styles.tireImage} />

              <div className={styles.tireContent}>
                <div className={styles.tireRow}>
                  <div>
                    <div className={styles.tireTitle}>{t('tireTitle')}</div>
                    <div className={styles.tirePrice}>{t('tirePrice')}*</div>
                  </div>

                  <ul className={styles.tireList}>
                    {TIRE_SERVICE_IDS.map((serviceId) => (
                      <li key={serviceId}>
                        <IconCheck
                          className={styles.tireCheck}
                          stroke={3}
                        />
                        {t(`tireServices.${serviceId}`)}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className={styles.tireNote}>{t('tireNote')}</div>
              </div>
            </Paper>
          </InView>

          <InView effect="fade-right">
            <Paper
              radius="lg"
              bg="#ffffff"
              className={styles.mobileSubaruCard}
            >
              <div className={styles.subaruLogo}>
                <SubaruLogo
                  width={600}
                  height={350}
                  textColor="#111111"
                />
              </div>

              <div className={styles.subaruText}>
                <div className={styles.subaruTitle}>{t('subaruTitle')}</div>
                <div className={styles.subaruDescription}>{t('subaruDescription')}</div>
              </div>
            </Paper>
          </InView>
        </Stack>

        <Flex
          gap={32}
          align="center"
          visibleFrom="md"
        >
          <InView
            className={styles.tileLeft}
            effect="fade-left"
          >
            <Stack gap="sm" align="flex-start">
              <SubaruLogo
                width={200}
                height={150}
                textColor={'#2d2d2d'}
              />

              <List
                spacing={5}
                size="sm"
                c="#364152"
                icon={
                  <IconCheck
                    size={15}
                    stroke={4.6}
                    color="var(--mantine-color-brandBlue-7)"
                  />
                }
              >
                <ListItem fw={700} c="brandBlue.7">
                  {t('subaruLabel')}
                </ListItem>
                {COMPANY.phones.map((phone) => (
                  <ListItem key={phone.href}>
                    <Text
                      span
                      fw={700}
                      c="brandBlue.7"
                    >
                      {t('phonePrefix')} {phone.label}
                    </Text>
                  </ListItem>
                ))}
              </List>
            </Stack>
          </InView>

          <InView
            className={styles.tileRight}
            effect="fade-right"
          >
            <Box className={styles.tireBanner}>
              <Flex
                direction={{ base: 'column', md: 'row' }}
                align="center"
                gap="md"
              >
                <Stack
                  gap={6}
                  pl={{ base: 0, md: 8 }}
                  flex={{ base: 'none', md: 7 }}
                >
                  <Text
                    fz={22}
                    fw={800}
                    lh={1.2}
                    c="brandBlue.7"
                  >
                    {t('tireTitle')}
                  </Text>
                  <Text
                    fz={46}
                    fw={800}
                    lh={1.05}
                    c="brandBlue.5"
                    lts="-0.02em"
                  >
                    {t('tirePrice')}
                    <Text
                      span
                      fz={22}
                      fw={700}
                      ml={2}
                      className={styles.superscript}
                    >
                      *
                    </Text>
                  </Text>

                  <List
                    spacing={6}
                    mt={6}
                    fz={14}
                    fw={700}
                    c="brandBlue.7"
                    icon={
                      <IconCheck
                        size={16}
                        stroke={2.6}
                        color="var(--mantine-color-brandBlue-7)"
                      />
                    }
                  >
                    {TIRE_SERVICE_IDS.map((serviceId) => (
                      <ListItem key={serviceId}>{t(`tireServices.${serviceId}`)}</ListItem>
                    ))}
                  </List>

                  <Text
                    mt={8}
                    fz={10.5}
                    c="#6c7989"
                  >
                    {t('tireNote')}
                  </Text>
                </Stack>

                <Center
                  h={{ base: 140, md: 210 }}
                  p="sm"
                  flex={{ base: 'none', md: 5 }}
                />
              </Flex>
            </Box>
          </InView>
        </Flex>
      </Container>
    </Box>
  );
}
