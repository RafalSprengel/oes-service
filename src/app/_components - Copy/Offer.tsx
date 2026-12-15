import {
  Box,
  Center,
  Container,
  Divider,
  Flex,
  Group,
  List,
  ListItem,
  Paper,
  Stack,
  Text,
} from '@mantine/core';
import { IconCheck } from '@tabler/icons-react';
import styles from './Offer.module.css';
import SubaruLogo from '../../components/icons/Subaru-logo.jsx';

export function Offer() {
  return (
    <Box
      component="section"
      py={{ base: 0, md: 40 }}
      pb={{ base: 20, md: 40 }}
      mt={{ base: -28, md: 0 }}
      pos="relative"
      className={styles.section}
    >
      <Container size="lg">
        <Stack gap={12} hiddenFrom="md">
          <Paper p="sm" radius="lg" bg="#ffffff" className={styles.mobileCard}>
            <Flex align="center" gap="sm" wrap="nowrap">
              <Box className={styles.mobileTireThumb} />

              <Stack gap={2} className={styles.flexGrow}>
                <Text fz={13} fw={700} lh={1.2} c="#1c2430">
                  Wymiana Opon
                </Text>
                <Text fz={28} fw={800} lh={1.05} c="brandBlue.7" lts="-0.02em">
                  80 zł
                  <Text span fz={16} fw={700} ml={1} className={styles.superscript}>
                    *
                  </Text>
                </Text>
                <Text fz={11} lh={1.25} c="#6c7989">
                  *Cena jest uzależniona od rodzaju i wielkości felg.
                </Text>
              </Stack>

              <Divider orientation="vertical" color="#e2e8f0" />

              <List
                spacing={4}
                fz={10.5}
                fw={600}
                c="#1c2430"
                className={styles.shrinkNone}
                icon={<IconCheck size={13} stroke={2.6} color="var(--mantine-color-brandBlue-7)" />}
              >
                <ListItem>Wyważanie Kół</ListItem>
                <ListItem>Optymalizacja Kół</ListItem>
                <ListItem>Wymiana Wentyli</ListItem>
              </List>
            </Flex>
          </Paper>

          <Paper p="sm" radius="lg" bg="#ffffff" className={styles.mobileSubaruCard}>
            <Group gap="sm" wrap="nowrap" align="center">
              <Stack gap={4} align="center" w={104} className={styles.shrinkNone}>
                <Paper px={14} py={6} radius="xl" c="#ffffff" className={styles.subaruBadgeMobile}>
                  <Text fz={9} lts={2} lh={1} c="#dceaff" ta="center">
                    ★ ★★★
                  </Text>
                </Paper>
                <Text fz={13} fw={800} lts="0.16em" c="#1c2430" lh={1.1}>
                  SUBARU
                </Text>
              </Stack>

              <Divider orientation="vertical" color="#cbd5e1" h={48} />

              <Stack gap={2} className={styles.flexGrow}>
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

        <Flex gap={32} align="center" visibleFrom="md">
          <Stack gap="sm" align="flex-start" flex="0 0 23%">
            <SubaruLogo width={200} height={150} textColor={'#2d2d2d'} />

            <List
              spacing={5}
              size="sm"
              c="#364152"
              icon={<IconCheck size={15} stroke={4.6} color="var(--mantine-color-brandBlue-7)" />}
            >
              <ListItem fw={700} c="brandBlue.7">
                SERWIS SUBARU
              </ListItem>
              <ListItem>
                <Text span fw={700} c="brandBlue.7">
                  tel: 797-429-491
                </Text>
              </ListItem>
              <ListItem>
                <Text span fw={700} c="brandBlue.7">
                  tel: 797-061-490
                </Text>
              </ListItem>
            </List>
          </Stack>

          <Box className={styles.tireBanner}>
            <Flex direction={{ base: 'column', md: 'row' }} align="center" gap="md">
              <Stack gap={6} pl={{ base: 0, md: 8 }} flex={{ base: 'none', md: 7 }}>
                <Text fz={22} fw={800} lh={1.2} c="brandBlue.7">
                  Wymiana Opon
                </Text>
                <Text fz={46} fw={800} lh={1.05} c="brandBlue.5" lts="-0.02em">
                  80 zł
                  <Text span fz={22} fw={700} ml={2} className={styles.superscript}>
                    *
                  </Text>
                </Text>

                <List
                  spacing={6}
                  mt={6}
                  fz={14}
                  fw={700}
                  c="brandBlue.7"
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

              <Center h={{ base: 140, md: 210 }} p="sm" flex={{ base: 'none', md: 5 }} />
            </Flex>
          </Box>
        </Flex>
      </Container>
    </Box>
  );
}