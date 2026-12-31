'use client';

import type { ReactNode } from 'react';
import { motion, useReducedMotion } from 'motion/react';

const EFFECTS = {
  'fade-up': { opacity: 0, y: 32 },
  'fade-left': { opacity: 0, x: -100 },
  'fade-right': { opacity: 0, x: 100 },
  'zoom-out': { opacity: 0, scale: 1.5 },
  blur: { opacity: 0, y: 30, scale: 0.95, filter: 'blur(4px)' },
};

const VISIBLE = { opacity: 1, x: 0, y: 0, scale: 1, filter: 'blur(0px)' };

type InViewProps = {
  children: ReactNode;
  effect?: keyof typeof EFFECTS;
  delay?: number;
  className?: string;
};

export function InView({ children, effect = 'fade-up', delay = 0, className }: InViewProps) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      className={className}
      initial={reduceMotion ? { opacity: 0 } : EFFECTS[effect]}
      whileInView={VISIBLE}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.4, delay, ease: 'easeInOut' }}
    >
      {children}
    </motion.div>
  );
}