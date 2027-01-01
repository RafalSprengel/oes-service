import { Box, Button, Container } from '@mantine/core';
import { IconArrowRight, IconClockFilled, IconMapPinFilled, IconPhoneFilled } from '@tabler/icons-react';
import { useTranslations } from 'next-intl';
import { InView } from '../../components/animations/InView';
import { COMPANY } from '../../config/company';
import { SectionHeading } from './SectionHeading';
import styles from './Contact.module.css';

export function Contact() {
  const t = useTranslations('Contact');

  return (
    <Box
      component="section"
      id="kontakt"
      py={{ base: 'xl', md: 56 }}
      className={styles.section}
    >
      <Container
        size="lg"
        px={{ base: 'xs', md: 'md' }}
      >
        <SectionHeading title={t('heading')} />

        <InView effect="blur">
          <div className={styles.card}>
            <div className={styles.grid}>
              <div className={styles.info}>
                <p className={styles.subtitle}>{t('subtitle')}</p>

                <div className={styles.list}>
                  <div className={styles.row}>
                    <div className={styles.iconCircle}>
                      <IconMapPinFilled
                        size={18}
                        color="#ffffff"
                      />
                    </div>
                    <div className={styles.rowText}>{COMPANY.address}</div>
                  </div>

                  <div className={styles.row}>
                    <div className={styles.iconCircle}>
                      <IconPhoneFilled
                        size={18}
                        color="#ffffff"
                      />
                    </div>
                    <div className={styles.phoneLinks}>
                      {COMPANY.phones.map((phone) => (
                        <a
                          key={phone.href}
                          href={phone.href}
                          className={styles.link}
                        >
                          {phone.label}
                        </a>
                      ))}
                    </div>
                  </div>

                  <div className={styles.row}>
                    <div className={styles.iconCircle}>
                      <IconClockFilled
                        size={18}
                        color="#ffffff"
                      />
                    </div>
                    <div>
                      <div className={styles.rowSubtext}>{t('hoursLabel')}</div>
                      <div className={styles.rowText}>{t('hoursValue')}</div>
                    </div>
                  </div>
                </div>

                <Button
                  component="a"
                  href={COMPANY.phones[0].href}
                  radius="xl"
                  size="xs"
                  fw={700}
                  rightSection={
                    <IconArrowRight
                      size={14}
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

              <div className={styles.mapWrapper}>
                <iframe
                  title={t('mapTitle', { address: COMPANY.address })}
                  src={COMPANY.mapsEmbedUrl}
                  className={styles.mapFrame}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>
          </div>
        </InView>
      </Container>
    </Box>
  );
}
