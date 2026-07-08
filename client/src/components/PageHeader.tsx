// ============================================
// PageHeader
//
// Responsible for the consistent eyebrow + title + subtitle block
// at the top of every page, optionally with a right-aligned action.
// ============================================

import type { ReactNode } from 'react';
import { motion } from 'framer-motion';

interface PageHeaderProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  action?: ReactNode;
}

export default function PageHeader({ eyebrow, title, subtitle, action }: PageHeaderProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="mb-8 flex flex-wrap items-end justify-between gap-4"
    >
      <div>
        {eyebrow && <p className="mb-1.5 text-xs font-medium uppercase tracking-[0.14em] text-text-faint">{eyebrow}</p>}
        <h1 className="font-display text-[28px] font-semibold tracking-tight text-text">{title}</h1>
        {subtitle && <p className="mt-1.5 text-[14.5px] text-text-dim">{subtitle}</p>}
      </div>
      {action}
    </motion.div>
  );
}
