// ============================================
// Companies Page (Phase 2 stub)
// ============================================

import { HiOutlineBuildingOffice2 } from 'react-icons/hi2';
import Layout from '../components/Layout';
import PageHeader from '../components/PageHeader';
import GlassCard from '../components/GlassCard';
import ComingSoonPanel from '../components/ComingSoonPanel';
import { useApi } from '../hooks/useApi';
import { api } from '../lib/api';

export default function Companies() {
  const { data: companies, loading } = useApi(() => api.getCompanies());

  return (
    <Layout>
      <PageHeader eyebrow="Contacts" title="Companies" subtitle="Every company you've reached out to, tracked automatically." />

      {loading && <div className="h-40 animate-pulse rounded-card bg-white/[0.04]" />}

      {!loading && (companies?.length ?? 0) > 0 && (
        <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {companies!.map((c) => (
            <GlassCard key={c.id} className="p-5" glowColor="rgba(52,211,153,0.25)">
              <div className="mb-2 flex items-center justify-between">
                <h3 className="font-display text-[15px] font-semibold text-text">{c.name}</h3>
                <span className="rounded-full bg-white/[0.06] px-2 py-0.5 text-[11px] text-text-dim">{c.status}</span>
              </div>
              <p className="text-[13px] text-text-dim">{c.email}</p>
            </GlassCard>
          ))}
        </div>
      )}

      <ComingSoonPanel
        icon={HiOutlineBuildingOffice2}
        message="Search, filter by status, edit notes, and send follow-ups directly from a company card — coming in Phase 2."
      />
    </Layout>
  );
}
