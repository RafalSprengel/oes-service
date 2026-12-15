import { Box, Group, Title, type MantineSpacing, type StyleProp } from '@mantine/core';
import styles from './SectionHeading.module.css';

type SectionHeadingProps = {
  title: string;
  align?: 'center' | 'left';
  mb?: StyleProp<MantineSpacing>;
};

export function SectionHeading({ title, align = 'center', mb = 26 }: SectionHeadingProps) {
  if (align === 'left') {
    return (
      <Group align="center" gap="md" w="100%">
        <Title order={2} fz={{ base: 16, md: 18 }} fw={700} c="var(--color-heading)">
          {title}
        </Title>
        <Box className={styles.lineRight} />
      </Group>
    );
  }

  return (
    <Group align="center" gap="md" mb={mb}>
      <Box className={styles.lineLeft} />
      <Title
        order={2}
        ta="center"
        fz={{ base: 22, md: 26 }}
        fw={800}
        c="var(--color-heading)"
        lts="-0.01em"
      >
        {title}
      </Title>
      <Box className={styles.lineRight} />
    </Group>
  );
}
