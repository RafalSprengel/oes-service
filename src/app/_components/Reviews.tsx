import { Box, Container, Group, Paper, SimpleGrid, Stack, Text } from '@mantine/core';
import { IconStarFilled } from '@tabler/icons-react';
import { InView } from '../../components/animations/InView';
import GoogleGLogo from '../../components/icons/Google-logo';
import { SectionHeading } from './SectionHeading';
import styles from './Reviews.module.css';

const REVIEWS = [
  {
    author: 'P. Mikołaj',
    text: 'Najlepszy serwis, z jakiego miałem okazję korzystać. Pełen profesjonalizm, części i płyny bardzo wysokiej klasy, a przy tym normalne ceny. Do tego uprzejma, fachowa ekipa. Zdecydowanie polecam.',
  },
  {
    author: 'P. Mateusz',
    text: 'Polecam serwis osobom, które posiadają auta japońskie. Panowie odnaleźli wszystkie usterki i naprawili je w szybkim czasie w mojej Maździe 6 GH. Jedynym minusem jest długi czas oczekiwania na wolny termin, ale jest to spowodowane tym, że naprawdę Panowie znają się na swojej pracy.',
  },
  {
    author: 'P. Krzysztof',
    text: 'Serwisuję w OES już swoje 5. Subaru. Za każdym razem trafna diagnoza i fachowa obsługa. Chłopaki naprawdę sporo wiedzy i serca wkładają w to, co robią. Polecam!',
  },
];


export function Reviews() {
  return (
    <Box component="section" id="opinie" py={{ base: 'xl', md: 56 }} bg="#ffffff">
      <Container size="lg" px={{ base: 'xs', md: 'md' }}>
        <SectionHeading title="Opinie z Google" />

        <SimpleGrid cols={{ base: 1, md: 3 }} spacing={22}>
          {REVIEWS.map((review, index) => (
            <InView key={review.author} effect="fade-up" delay={index * 0.1}>
              <Paper
                h="100%"
                radius="md"
                p="lg"
                bd="1px solid #e4ebf2"
                className={styles.card}
              >
                <Stack justify="space-between" h="100%" gap="md">
                  <Stack gap="xs">
                    <Group gap={6}>
                      <GoogleGLogo width={18} height={18} />
                      <Group gap={2}>
                        {[1, 2, 3, 4, 5].map((star) => (
                          <IconStarFilled key={star} size={13} color="#f59e0b" />
                        ))}
                      </Group>
                    </Group>

                    <Text fz={13.5} lh={1.55} c="var(--color-text-muted)">
                      {review.text}
                    </Text>
                  </Stack>

                  <Text fz={13} fw={700} c="brandBlue.7">
                    {review.author}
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
