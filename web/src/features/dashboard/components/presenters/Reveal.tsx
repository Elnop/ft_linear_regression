import { motion } from 'motion/react';
import type { ReactNode } from 'react';
import { revealMotion } from '@/features/dashboard/lib/revealMotion.ts';

type RevealProps = {
  visible: boolean;
  from: { x?: number; y?: number };
  className?: string;
  label?: string;
  as?: 'div' | 'section' | 'aside' | 'header' | 'footer';
  children: ReactNode;
};

export function Reveal({ visible, from, className, label, as = 'div', children }: RevealProps) {
  const Tag = motion[as];
  return (
    <Tag
      className={className}
      aria-label={label}
      aria-hidden={visible ? undefined : true}
      inert={!visible}
      initial={false}
      {...revealMotion(visible, from)}
    >
      {children}
    </Tag>
  );
}
