// ============================================
// StatCard
//
// Responsible for one Dashboard/Statistics metric tile: a mono-face
// number that counts up from zero on mount, a label, and an icon
// tinted to the card's accent.
// ============================================

import type { IconType } from 'react-icons';
import GlassCard from './GlassCard';
import { useCountUp } from '../hooks/useCountUp';

interface StatCardProps {
  label: string;
  value: number;
  icon: IconType;
  accent?: 'violet' | 'coral' | 'mint';
}

const ACCENT_STYLES = {
  violet: { text: 'text-violet-soft', glow: 'rgba(124,111,255,0.35)', bg: 'bg-violet/10' },
  coral: { text: 'text-coral-soft', glow: 'rgba(255,159,110,0.35)', bg: 'bg-coral/10' },
  mint: { text: 'text-mint', glow: 'rgba(52,211,153,0.35)', bg: 'bg-mint/10' },
};

export default function StatCard({ label, value, icon: Icon, accent = 'violet' }: StatCardProps) {
  const animated = useCountUp(value);
  const styles = ACCENT_STYLES[accent];

  return (
    <GlassCard glowColor={styles.glow} className="p-6">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm text-text-dim">{label}</p>
          <p className="mt-2 font-mono text-4xl font-medium tracking-tight text-text">{animated.toLocaleString()}</p>
        </div>
        <div className={`flex h-10 w-10 items-center justify-center rounded-full ${styles.bg}`}>
          <Icon className={`h-5 w-5 ${styles.text}`} />
        </div>
      </div>
    </GlassCard>
  );
}
