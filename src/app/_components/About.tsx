import { Box, Button, Container, Flex, Stack, Text, Title } from '@mantine/core';
import { IconArrowRight } from '@tabler/icons-react';
import Image from 'next/image';
import { InView } from '../../components/animations/InView';
import CalendarClockIcon from '../../components/icons/CalendarClockIcon';
import CheckCircleIcon from '../../components/icons/CheckCircleIcon';
import GearCheckIcon from '../../components/icons/GearCheckIcon';
import HandshakeIcon from '../../components/icons/HandshakeIcon';
import PhoneCircleIcon from '../../components/icons/PhoneCircleIcon';
import SubaruStars from '../../components/icons/SubaruStars';
import { COMPANY } from '../../config/company';
import { SectionHeading } from './SectionHeading';
import styles from './About.module.css';

export function About() {
  return (
    <Box component="section" id="o-nas" py={{ base: 0, md: 56 }} className={styles.section}>
      <Container size="lg" px={{ base: 0, md: 'md' }}>
        <InView effect="blur">
          <Box hiddenFrom="md" className={styles.mobile}>
            <div className={styles.intro}>
              <div className={styles.mobileHeading}>
                <span className={styles.lineLeft} />
                <span>O Nas</span>
                <span className={styles.lineRight} />
              </div>

              <div className={styles.car}>
                <Image
                  src="/images/car-o-nas.webp"
                  alt="Samochód Subaru"
                  fill
                  sizes="(max-width: 40rem) 60vw, 384px"
                  className={styles.carImage}
                />
              </div>

              <h2 className={styles.mobileTitle}>
                SERWIS SUBARU –<br />
                USŁUGI SAMOCHODOWE<br />
                GDAŃSK
              </h2>

              <p className={styles.introText}>
                Firma <strong>OES SERWIS</strong> jest serwisem samochodowym specjalizującym się
                głównie w naprawach pojazdów marek japońskich oraz koreańskich, auta europejskie
                jednak nie stanowią dla nas problemu. Oferujemy bardzo dobrą znajomość przede
                wszystkim marki: <strong>SUBARU</strong> i <strong>MAZDA</strong>.
              </p>
            </div>

            <div className={styles.inspectionCard}>
              <GearCheckIcon className={styles.cardIcon} />
              <p className={styles.cardText}>
                Regularne przeglądy techniczne są gwarancją prawidłowego funkcjonowania Państwa
                pojazdów, pozwala nam to zminimalizować wystąpienie nagłej usterki i dbać o
                bezpieczeństwo naszych klientów. Prowadzimy naprawy mechaniczne w pełnym zakresie
                usług samochodów osobowych z silnikami benzynowymi i Diesla.
              </p>
            </div>

            <div className={styles.yearCard}>
              <CalendarClockIcon className={styles.cardIcon} />
              <h3 className={styles.yearTitle}>
                Istniejemy od <span>2012</span> roku
              </h3>
            </div>

            <div className={styles.welcome}>
              <HandshakeIcon className={styles.cardIcon} stroke={1.5} />
              <p className={styles.cardText}>
                Serdecznie zapraszamy do naszego serwisu samochodowego <strong>OES SERWIS</strong>.
                Naszą dewizą jest świadczenie usług o najwyższej jakości przy użyciu nowoczesnego
                sprzętu i części zamiennych.
              </p>
            </div>

            <div className={styles.phoneCard}>
              <PhoneCircleIcon className={styles.cardIcon} />
              <div className={styles.phoneContent}>
                <div className={styles.phoneNumbers}>
                  <a href={COMPANY.phones[0].href}>{COMPANY.phones[0].label}</a> lub{' '}
                  <a href={COMPANY.phones[1].href}>{COMPANY.phones[1].label}</a>
                </div>
                <p>
                  Jeśli chcesz się dowiedzieć ile będzie kosztowała naprawa Twojego samochodu -
                  zadzwoń pod nr telefonu:
                </p>
              </div>
              <SubaruStars className={styles.watermark} />
            </div>

            <div className={styles.engineCard}>
              <div className={styles.engine}>
                <Image
                  src="/images/silnik-o-nas.webp"
                  alt="Silnik Subaru"
                  fill
                  sizes="(max-width: 40rem) 30vw, 180px"
                  className={styles.engineImage}
                />
              </div>
              <CheckCircleIcon className={styles.check} />
              <div className={styles.engineText}>
                <p>
                  <strong>U nas zrobisz okresowy przegląd</strong> swojego{' '}
                  <strong>Subaru po każdych 15 tys. km</strong> zgodnie{' '}
                  <strong>ze standardami ASO.</strong>
                </p>
                <p className={styles.engineNote}>Zarówno z silnikami benzynowymi jak i Diesla.</p>
              </div>
              <SubaruStars className={styles.watermark} />
            </div>

            <div className={styles.buttonRow}>
              <Button
                component="a"
                href="#kontakt"
                radius="xl"
                size="md"
                fz={14}
                rightSection={<IconArrowRight size={17} stroke={2.4} />}
                variant="gradient"
                gradient={{ from: 'brandBlue.6', to: 'brandBlue.9', deg: 135 }}
                className={styles.ctaButton}
              >
                Dowiedz się więcej
              </Button>
            </div>
          </Box>
        </InView>

        <InView effect="blur">
          <Flex justify="flex-end" visibleFrom="md" className={styles.desktopBanner}>
            <Stack gap="sm" align="flex-start" w="52%">
              <SectionHeading title="O Nas" align="left" />

              <Title order={2} fz={26} fw={800} c="#142b4c" lh={1.25}>
                SERWIS SUBARU – USŁUGI SAMOCHODOWE GDAŃSK
              </Title>

              <Text fz={13} lh={1.6} c="#364152">
                Firma OES SERWIS jest serwisem samochodowym specjalizującym się głównie w
                naprawach pojazdów marek japońskich oraz koreańskich, auta europejskie jednak
                nie stanowią dla nas problemu. Oferujemy bardzo dobrą znajomość przede wszystkim
                marki: SUBARU i MAZDA.
              </Text>

              <Text fz={13} lh={1.6} c="#364152">
                Regularne przeglądy techniczne są gwarancją prawidłowego funkcjonowania Państwa
                pojazdów, pozwala nam to zminimalizować wystąpienie nagłej usterki i dbać o
                bezpieczeństwo naszych klientów. Prowadzimy naprawy mechaniczne w pełnym zakresie
                usług samochodów osobowych z silnikami benzynowymi i Diesla.
              </Text>

              <Title order={3} fz={26} fw={800} c="#142b4c" lh={1.25}>
                Istniejemy od 2012 roku
              </Title>

              <Text fz={13} lh={1.6} c="#364152">
                Serdecznie zapraszamy do naszego serwisu samochodowego OES SERWIS. Naszą dewizą
                jest świadczenie usług o najwyższej jakości przy użyciu nowoczesnego sprzętu i
                części zamiennych.
              </Text>

              <Text fz={13} lh={1.6} c="#364152">
                Jeśli chcesz się dowiedzieć ile będzie kosztowała naprawa Twojego samochodu -
                zadzwoń pod nr telefonu: 797-061-490 lub 797-429-491
              </Text>

              <Text fz={13} lh={1.6} c="#364152">
                U nas zrobisz okresowy przegląd swojego Subaru po każdych 15 tys. km zgodnie ze
                standardami ASO. Zarówno z silnikami benzynowymi jak i Diesla.
              </Text>

              <Button
                component="a"
                href="#kontakt"
                mt={6}
                radius="xl"
                size="sm"
                rightSection={<IconArrowRight size={15} stroke={2.4} />}
                variant="gradient"
                gradient={{ from: 'brandBlue.6', to: 'brandBlue.8', deg: 135 }}
                style={{ boxShadow: '0 4px 12px rgba(11, 44, 84, 0.24)' }}
              >
                Dowiedz się więcej
              </Button>
            </Stack>
          </Flex>
        </InView>
      </Container>
    </Box>
  );
}
