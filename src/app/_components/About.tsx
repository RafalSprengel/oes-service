import { Box, Button, Container, Flex, Stack, Text, Title } from '@mantine/core';
import { IconArrowRight } from '@tabler/icons-react';
import { useTranslations } from 'next-intl';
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
  const t = useTranslations('About');

  const richStrong = (chunks: React.ReactNode) => <strong>{chunks}</strong>;
  const richPlain = (chunks: React.ReactNode) => <>{chunks}</>;
  const richYear = (chunks: React.ReactNode) => <span>{chunks}</span>;

  return (
    <Box
      component="section"
      id="o-nas"
      py={{ base: 0, md: 56 }}
      className={styles.section}
    >
      <Container
        size="lg"
        px={{ base: 0, md: 'md' }}
      >
        <InView effect="blur">
          <Box
            hiddenFrom="md"
            className={styles.mobile}
          >
            <div className={styles.intro}>
              <div className={styles.mobileHeading}>
                <span className={styles.lineLeft} />
                <span>{t('heading')}</span>
                <span className={styles.lineRight} />
              </div>

              <div className={styles.car}>
                <Image
                  src="/images/car-o-nas.webp"
                  alt={t('carAlt')}
                  fill
                  sizes="(max-width: 40rem) 60vw, 384px"
                  className={styles.carImage}
                />
              </div>

              <h2 className={styles.mobileTitle}>
                {t('mobileTitleLine1')}
                <br />
                {t('mobileTitleLine2')}
                <br />
                {t('mobileTitleLine3')}
              </h2>

              <p className={styles.introText}>
                {t.rich('intro', { strong: richStrong })}
              </p>
            </div>

            <div className={styles.inspectionCard}>
              <GearCheckIcon className={styles.cardIcon} />
              <p className={styles.cardText}>{t('inspection')}</p>
            </div>

            <div className={styles.yearCard}>
              <CalendarClockIcon className={styles.cardIcon} />
              <h3 className={styles.yearTitle}>
                {t.rich('yearTitle', { year: richYear })}
              </h3>
            </div>

            <div className={styles.welcome}>
              <HandshakeIcon
                className={styles.cardIcon}
                stroke={1.5}
              />
              <p className={styles.cardText}>
                {t.rich('welcome', { strong: richStrong })}
              </p>
            </div>

            <div className={styles.phoneCard}>
              <PhoneCircleIcon className={styles.cardIcon} />
              <div className={styles.phoneContent}>
                <div className={styles.phoneNumbers}>
                  <a href={COMPANY.phones[0].href}>{COMPANY.phones[0].label}</a> {t('phoneOr')}{' '}
                  <a href={COMPANY.phones[1].href}>{COMPANY.phones[1].label}</a>
                </div>
                <p>{t('phoneDescription')}</p>
              </div>
              <SubaruStars className={styles.watermark} />
            </div>

            <div className={styles.engineCard}>
              <div className={styles.engine}>
                <Image
                  src="/images/silnik-o-nas.webp"
                  alt={t('engineAlt')}
                  fill
                  sizes="(max-width: 40rem) 30vw, 180px"
                  className={styles.engineImage}
                />
              </div>
              <CheckCircleIcon className={styles.check} />
              <div className={styles.engineText}>
                <p>{t.rich('engineText', { strong: richStrong })}</p>
                <p className={styles.engineNote}>{t('engineNote')}</p>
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
                rightSection={
                  <IconArrowRight
                    size={17}
                    stroke={2.4}
                  />
                }
                variant="gradient"
                gradient={{ from: 'brandBlue.6', to: 'brandBlue.9', deg: 135 }}
                className={styles.ctaButton}
              >
                {t('cta')}
              </Button>
            </div>
          </Box>
        </InView>

        <InView effect="blur">
          <Flex
            justify="flex-end"
            visibleFrom="md"
            className={styles.desktopBanner}
          >
            <Stack
              gap="sm"
              align="flex-start"
              w="52%"
            >
              <SectionHeading
                title={t('heading')}
                align="left"
              />

              <Title
                order={2}
                fz={26}
                fw={800}
                c="#142b4c"
                lh={1.25}
              >
                {t('desktopTitle')}
              </Title>

              <Text
                fz={13}
                lh={1.6}
                c="#364152"
              >
                {t.rich('intro', { strong: richPlain })}
              </Text>

              <Text
                fz={13}
                lh={1.6}
                c="#364152"
              >
                {t('inspection')}
              </Text>

              <Title
                order={3}
                fz={26}
                fw={800}
                c="#142b4c"
                lh={1.25}
              >
                {t.rich('yearTitle', { year: richPlain })}
              </Title>

              <Text
                fz={13}
                lh={1.6}
                c="#364152"
              >
                {t.rich('welcome', { strong: richPlain })}
              </Text>

              <Text
                fz={13}
                lh={1.6}
                c="#364152"
              >
                {t('phoneDescription')} {COMPANY.phones[0].label} {t('phoneOr')}{' '}
                {COMPANY.phones[1].label}
              </Text>

              <Text
                fz={13}
                lh={1.6}
                c="#364152"
              >
                {t.rich('engineText', { strong: richPlain })} {t('engineNote')}
              </Text>

              <Button
                component="a"
                href="#kontakt"
                mt={6}
                radius="xl"
                size="sm"
                rightSection={
                  <IconArrowRight
                    size={15}
                    stroke={2.4}
                  />
                }
                variant="gradient"
                gradient={{ from: 'brandBlue.6', to: 'brandBlue.8', deg: 135 }}
                style={{ boxShadow: '0 4px 12px rgba(11, 44, 84, 0.24)' }}
              >
                {t('cta')}
              </Button>
            </Stack>
          </Flex>
        </InView>
      </Container>
    </Box>
  );
}
