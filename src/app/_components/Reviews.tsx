import { Box, Container, Group, Paper, SimpleGrid, Stack, Text } from '@mantine/core';
import { IconStarFilled } from '@tabler/icons-react';
import { useTranslations } from 'next-intl';
import { InView } from '../../components/animations/InView';
import GoogleGLogo from '../../components/icons/Google-logo';
import { SectionHeading } from './SectionHeading';
import styles from './Reviews.module.css';

const REVIEW_IDS = ['mikolaj', 'mateusz', 'krzysztof'] as const;

export function Reviews() {
  const t = useTranslations('Reviews');
  const translatedNote = t('translatedNote');

  return (
    <Box
      component="section"
      id="opinie"
      py={{ base: 'xl', md: 56 }}
      bg="#ffffff"
    >
      <Container
        size="lg"
        px={{ base: 'xs', md: 'md' }}
      >
        <SectionHeading title={t('heading')} />

        <SimpleGrid
          cols={{ base: 1, md: 3 }}
          spacing={22}
        >
          {REVIEW_IDS.map((reviewId, index) => (
            <InView
              key={reviewId}
              effect="fade-up"
              delay={index * 0.1}
            >
              <Paper
                h="100%"
                radius="md"
                p="lg"
                bd="1px solid #e4ebf2"
                className={styles.card}
              >
                <Stack
                  justify="space-between"
                  h="100%"
                  gap="md"
                >
                  <Stack gap="xs">
                    <Group gap={6}>
                      <GoogleGLogo
                        width={18}
                        height={18}
                      />
                      <Group gap={2}>
                        {[1, 2, 3, 4, 5].map((star) => (
                          <IconStarFilled
                            key={star}
                            size={13}
                            color="#f59e0b"
                          />
                        ))}
                      </Group>
                    </Group>

                    <Text
                      fz={13.5}
                      lh={1.55}
                      c="var(--color-text-muted)"
                    >
                      {t(`items.${reviewId}.text`)}
                    </Text>

                    {translatedNote && (
                      <Text
                        fz={11}
                        fs="italic"
                        c="#6c7989"
                      >
                        {translatedNote}
                      </Text>
                    )}
                  </Stack>

                  <Text
                    fz={13}
                    fw={700}
                    c="brandBlue.7"
                  >
                    {t(`items.${reviewId}.author`)}
                  </Text>
                </Stack>
              </Paper>
            </InView>
          ))}
        </SimpleGrid>
      </Container>
    </Box>
  );
}
