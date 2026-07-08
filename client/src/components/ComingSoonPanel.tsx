// ============================================
// ComingSoonPanel
//
// Responsible for a consistent, on-brand placeholder for pages
// whose full UI lands in Phase 2 (see ROADMAP.md). Still shows real
// data where an endpoint already exists, so the page is never an
// empty shell.
// ============================================

import type { IconType } from 'react-icons';
import GlassCard from './GlassCard';

interface ComingSoonPanelProps {
  icon: IconType;
  message: string;
}

export default function ComingSoonPanel({ icon: Icon, message }: ComingSoonPanelProps) {
  return (
    <GlassCard className="flex flex-col items-center gap-3 px-8 py-16 text-center" glowColor="rgba(124,111,255,0.2)">
      <div className="flex h-14 w-14 items-center justify-center rounded-full bg-white/[0.06]">
        <Icon className="h-6 w-6 text-text-dim" />
      </div>
      <p className="max-w-sm text-[14px] text-text-dim">{message}</p>
      <p className="text-xs text-text-faint">Full UI lands in Phase 2 — see ROADMAP.md</p>
    </GlassCard>
  );
}
