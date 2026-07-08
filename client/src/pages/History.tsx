// ============================================
// History Page (Phase 2 stub)
//
// The CSV export button is fully functional today since the backend
// route already exists; the rest of the table UI is Phase 2.
// ============================================

import { HiOutlineClock, HiOutlineArrowDownTray } from 'react-icons/hi2';
import Layout from '../components/Layout';
import PageHeader from '../components/PageHeader';
import GlassCard from '../components/GlassCard';
import ComingSoonPanel from '../components/ComingSoonPanel';
import { useApi } from '../hooks/useApi';
import { api } from '../lib/api';

export default function History() {
  const { data: history, loading } = useApi(() => api.getHistory());

  return (
    <Layout>
      <PageHeader
        eyebrow="Log"
        title="History"
        subtitle="Every email JobSender Pro has sent on your behalf."
        action={
          <a
            href="/api/history/export.csv"
            className="flex items-center gap-2 rounded-control border border-white/[0.08] px-4 py-2.5 text-[13.5px] font-medium text-text transition-colors hover:bg-white/[0.04]"
          >
            <HiOutlineArrowDownTray className="h-4 w-4" />
            Export CSV
          </a>
        }
      />

      {loading && <div className="h-40 animate-pulse rounded-card bg-white/[0.04]" />}

      {!loading && (history?.length ?? 0) > 0 && (
        <GlassCard className="mb-6 divide-y divide-white/[0.06] p-2" glowColor="rgba(124,111,255,0.2)">
          {history!.slice(0, 10).map((h) => (
            <div key={h.id} className="flex items-center justify-between px-4 py-3">
              <div>
                <p className="text-[13.5px] font-medium text-text">{h.company_name || h.recipient_email}</p>
                <p className="text-xs text-text-dim">{h.template_name}</p>
              </div>
              <span className={`text-xs font-medium ${h.status === 'sent' ? 'text-mint' : 'text-rose'}`}>{h.status}</span>
            </div>
          ))}
        </GlassCard>
      )}

      <ComingSoonPanel icon={HiOutlineClock} message="Search, sort, filter, and PDF export land in Phase 2." />
    </Layout>
  );
}
