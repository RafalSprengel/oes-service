'use client';

import { useEffect, useRef } from 'react';
import {
  Anchor,
  Box,
  Burger,
  Button,
  Container,
  Drawer,
  Group,
  Stack,
} from '@mantine/core';
import { useDisclosure } from '@mantine/hooks';
import { IconPhone } from '@tabler/icons-react';
import { useLocale, useTranslations } from 'next-intl';
import OesSerwisLogo from '../../components/icons/Oes-serwis-logo.jsx';
import { COMPANY } from '../../config/company';
import { LanguageSwitcher } from './LanguageSwitcher';
import styles from './Header.module.css';

const NAV_ITEMS = [
  { id: 'home', href: '#top' },
  { id: 'services', href: '#uslugi' },
  { id: 'about', href: '#o-nas' },
  { id: 'contact', href: '#kontakt' },
] as const;

const SKEW = Math.tan((14 * Math.PI) / 180);
const RADIUS = 6;
const BLEED = 8;

function indicatorPath(left: number, width: number, height: number) {
  const skew = (SKEW * height) / 2;
  const points = [
    [left + skew, 0],
    [left + width + skew, 0],
    [left + width - skew, height],
    [left - skew, height],
  ];

  const corners = points.map(([x, y], i) => {
    const towards = ([tx, ty]: number[]) => {
      const ratio = RADIUS / Math.hypot(tx - x, ty - y);
      return `${x + (tx - x) * ratio} ${y + (ty - y) * ratio}`;
    };
    return `${i === 0 ? 'M' : 'L'} ${towards(points[(i + 3) % 4])} Q ${x} ${y} ${towards(points[(i + 1) % 4])}`;
  });

  return `path("${corners.join(' ')} Z")`;
}

export function Header() {
  const t = useTranslations('Header');
  const locale = useLocale();
  const [opened, { toggle, close }] = useDisclosure(false);

  const navRef = useRef<HTMLDivElement>(null);
  const indicatorRef = useRef<HTMLDivElement>(null);
  const linkRefs = useRef<Record<string, HTMLAnchorElement | null>>({});

  useEffect(() => {
    const nav = navRef.current;
    const indicator = indicatorRef.current;
    if (!nav || !indicator) return;

    let frame = 0;

    const updateIndicator = () => {
      frame = 0;
      if (nav.offsetWidth === 0) return;

      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;

      const stops = NAV_ITEMS.map((item, i) => {
        const section = document.getElementById(item.href.slice(1));
        const top = section ? section.getBoundingClientRect().top + window.scrollY : 0;
        return Math.min(top, maxScroll - (NAV_ITEMS.length - 1 - i));
      });

      let from = 0;
      while (from < stops.length - 2 && window.scrollY >= stops[from + 1]) from += 1;

      const distance = stops[from + 1] - stops[from];
      const progress = Math.min(Math.max((window.scrollY - stops[from]) / distance, 0), 1);

      const start = linkRefs.current[NAV_ITEMS[from].href];
      const end = linkRefs.current[NAV_ITEMS[from + 1].href];
      if (!start || !end) return;

      const left = start.offsetLeft + (end.offsetLeft - start.offsetLeft) * progress;
      const width = start.offsetWidth + (end.offsetWidth - start.offsetWidth) * progress;

      indicator.style.clipPath = indicatorPath(left + BLEED, width, indicator.offsetHeight);
      indicator.style.visibility = 'visible';
    };

    const scheduleUpdate = () => {
      if (!frame) frame = window.requestAnimationFrame(updateIndicator);
    };

    updateIndicator();

    const observer = new ResizeObserver(scheduleUpdate);
    observer.observe(nav);
    observer.observe(document.body);
    window.addEventListener('scroll', scheduleUpdate, { passive: true });
    window.addEventListener('resize', scheduleUpdate);

    return () => {
      window.cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener('scroll', scheduleUpdate);
      window.removeEventListener('resize', scheduleUpdate);
    };
  }, [locale]);

  return (
    <Box
      component="header"
      pos="sticky"
      top={0}
      h={76}
      className={styles.header}
    >
      <Container size="lg" h="100%">
        <Group
          h="100%"
          justify="space-between"
          wrap="nowrap"
        >
          <Anchor
            href="#top"
            className={styles.logo}
            style={{ display: 'inline-flex', alignItems: 'center' }}
          >
            <OesSerwisLogo
              width={180}
              height={69}
            />
          </Anchor>

          <Group
            component="nav"
            ref={navRef}
            gap={0}
            visibleFrom="md"
            className={styles.nav}
          >
            {NAV_ITEMS.map((item) => (
              <Anchor
                key={item.id}
                ref={(el: HTMLAnchorElement | null) => {
                  linkRefs.current[item.href] = el;
                }}
                href={item.href}
                className={styles.navLink}
              >
                {t(`nav.${item.id}`)}
              </Anchor>
            ))}

            <div
              ref={indicatorRef}
              aria-hidden="true"
              className={styles.indicator}
            >
              {NAV_ITEMS.map((item) => (
                <Anchor
                  key={item.id}
                  component="span"
                  className={`${styles.navLink} ${styles.navLinkActive}`}
                >
                  {t(`nav.${item.id}`)}
                </Anchor>
              ))}
            </div>
          </Group>

          <Group gap="xs" wrap="nowrap">
            <Box visibleFrom="md">
              <LanguageSwitcher />
            </Box>
            <Button
              component="a"
              href={COMPANY.phones[0].href}
              radius="xl"
              size="xs"
              fw={700}
              leftSection={
                <IconPhone
                  size={14}
                  stroke={2.4}
                />
              }
              variant="gradient"
              gradient={{ from: 'brandBlue.6', to: 'brandBlue.9', deg: 135 }}
              className={styles.phoneButton}
            >
              {COMPANY.phones[0].label}
            </Button>
            <Burger
              opened={opened}
              onClick={toggle}
              hiddenFrom="md"
              size="sm"
              color="var(--mantine-color-brandBlue-8)"
              aria-label={t('openMenu')}
            />
          </Group>
        </Group>
      </Container>

      <Drawer
        opened={opened}
        onClose={close}
        position="right"
        size="xs"
        title="OES SERWIS"
        hiddenFrom="md"
      >
        <Stack gap="md" mt="md">
          {NAV_ITEMS.map((item) => (
            <Anchor
              key={item.id}
              href={item.href}
              onClick={close}
              fz={16}
              fw={600}
              c="#1c2430"
              underline="never"
            >
              {t(`nav.${item.id}`)}
            </Anchor>
          ))}
          <Box mt="sm">
            <LanguageSwitcher fullWidth />
          </Box>
        </Stack>
      </Drawer>
    </Box>
  );
}
