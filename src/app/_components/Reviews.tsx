import { Box, Container, Group, Paper, SimpleGrid, Stack, Text, Title } from '@mantine/core';
import { IconBrandGoogle, IconStarFilled } from '@tabler/icons-react';

const REVIEWS = [
  {
    author: 'P. Mikołaj',
    text: 'Najlepszy serwis z jakiego miałem okazję korzystać. Pełen profesjonalizm, części i płyny bardzo wysokiej klasy a przy tym normalne ceny. Do tego uprzejma, fachowa ekipa. Zdecydowanie polecam.',
  },
  {
    author: 'P. Mateusz',
    text: 'Polecam serwis osobom które posiadają auta japońskie. Panowie odnaleźli wszystkie usterki i je naprawili w szybkim czasie moja Mazda 6 Gh. Jedynym minusem jest długi czas oczekiwania na wolny termin.',
  },
  {
    author: 'P. Krzysztof',
    text: 'Serwisuję w OES już swoje 5 Subaru. Za każdym razem trafna diagnoza i fachowa obsługa. Chłopaki naprawdę sporo wiedzy i serca wkładają w to co robią. Polecam!',
  },
];

export function Reviews() {
  return (
    <Box component="section" id="opinie" py={46} bg="#ffffff">
      <Container size="lg">
        <Title order={2} ta="center" fz={26} fw={800} c="brandBlue.7" lts="-0.01em">
          Opinie z Google
        </Title>

        <SimpleGrid cols={{ base: 1, md: 3 }} spacing={22} mt={26}>
          {REVIEWS.map((review) => (
            <Paper
              key={review.author}
              radius="md"
              p="lg"
              bd="1px solid #e4ebf2"
              style={{
                background: 'linear-gradient(180deg, #f8fafc 0%, #f1f5f9 100%)',
                boxShadow: '0 6px 16px rgba(15, 23, 42, 0.07)',
              }}
            >
              <Stack justify="space-between" h="100%" gap="md">
                <Stack gap="xs">
                  <Group gap={6}>
                    <IconBrandGoogle size={18} stroke={2.4} color="#ea4335" />
                    <Group gap={2}>
                      {[1, 2, 3, 4, 5].map((star) => (
                        <IconStarFilled key={star} size={13} color="#f59e0b" />
                      ))}
                    </Group>
                  </Group>

                  <Text fz={11.5} lh={1.55} c="#334155">
                    {review.text}
                  </Text>
                </Stack>

                <Text fz={11.5} fw={700} c="brandBlue.7">
                  {review.author}
                </Text>
              </Stack>
            </Paper>
          ))}
        </SimpleGrid>
      </Container>
    </Box>
  );
}
