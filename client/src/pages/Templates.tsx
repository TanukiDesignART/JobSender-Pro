// ============================================
// Templates Page (Phase 2 stub)
//
// Responsible for listing real template rows from the API today;
// full create/edit/duplicate/preview UI is a Phase 2 item.
// ============================================

import { HiOutlineDocumentText } from 'react-icons/hi2';
import Layout from '../components/Layout';
import PageHeader from '../components/PageHeader';
import GlassCard from '../components/GlassCard';
import ComingSoonPanel from '../components/ComingSoonPanel';
import { useApi } from '../hooks/useApi';
import { api } from '../lib/api';

export default function Templates() {
  const { data: templates, loading } = useApi(() => api.getTemplates());

  return (
    <Layout>
      <PageHeader eyebrow="Content" title="Templates" subtitle="Every subject line and message body available to New Email." />

      {loading && <div className="h-40 animate-pulse rounded-card bg-white/[0.04]" />}

      {!loading && (templates?.length ?? 0) > 0 && (
        <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {templates!.map((t) => (
            <GlassCard key={t.id} className="p-5" glowColor="rgba(124,111,255,0.25)">
              <p className="text-xs font-medium uppercase tracking-wide text-text-faint">{t.category}</p>
              <h3 className="mt-1 font-display text-[15px] font-semibold text-text">{t.name}</h3>
              <p className="mt-2 line-clamp-2 text-[13px] text-text-dim">{t.subject}</p>
            </GlassCard>
          ))}
        </div>
      )}

      <ComingSoonPanel
        icon={HiOutlineDocumentText}
        message="Create, edit, duplicate, and preview templates — with dynamic {{variables}} — from right here."
      />
    </Layout>
  );
}
