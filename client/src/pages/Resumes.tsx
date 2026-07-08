// ============================================
// Resumes Page (Phase 2 stub)
// ============================================

import { HiOutlineDocumentDuplicate } from 'react-icons/hi2';
import Layout from '../components/Layout';
import PageHeader from '../components/PageHeader';
import GlassCard from '../components/GlassCard';
import ComingSoonPanel from '../components/ComingSoonPanel';
import { useApi } from '../hooks/useApi';
import { api } from '../lib/api';

function formatSize(bytes: number) {
  return `${(bytes / 1024).toFixed(0)} KB`;
}

export default function Resumes() {
  const { data: resumes, loading } = useApi(() => api.getResumes());

  return (
    <Layout>
      <PageHeader eyebrow="Files" title="Resumes" subtitle="The files your templates attach when you send." />

      {loading && <div className="h-40 animate-pulse rounded-card bg-white/[0.04]" />}

      {!loading && (resumes?.length ?? 0) > 0 && (
        <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {resumes!.map((r) => (
            <GlassCard key={r.id} className="p-5" glowColor="rgba(255,159,110,0.25)">
              <h3 className="font-display text-[15px] font-semibold text-text">{r.name}</h3>
              <p className="mt-1 text-[13px] text-text-dim">{r.file_name}</p>
              <p className="mt-2 font-mono text-xs text-text-faint">{formatSize(r.size_bytes)}</p>
            </GlassCard>
          ))}
        </div>
      )}

      <ComingSoonPanel
        icon={HiOutlineDocumentDuplicate}
        message="Drag-and-drop upload, in-browser preview, and one-click replace are coming in Phase 2."
      />
    </Layout>
  );
}
