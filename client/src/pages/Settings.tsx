// ============================================
// Settings Page
//
// Responsible for the "User" screen from the spec: no login, just
// app info, database/storage usage, and the current Gmail sending
// mode (OAuth2 vs App Password vs not configured).
// ============================================

import { HiOutlineCircleStack, HiOutlineEnvelope, HiOutlineInformationCircle } from 'react-icons/hi2';
import Layout from '../components/Layout';
import PageHeader from '../components/PageHeader';
import GlassCard from '../components/GlassCard';
import { useApi } from '../hooks/useApi';
import { api } from '../lib/api';

function formatBytes(bytes: number) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / 1024 / 1024).toFixed(1)} MB`;
}

const MODE_LABEL: Record<string, string> = {
  oauth2: 'Gmail OAuth2 (connected)',
  app_password: 'Gmail App Password',
  not_configured: 'Not configured',
};

export default function Settings() {
  const { data, loading } = useApi<any>(() => api.getSettings());

  return (
    <Layout>
      <PageHeader eyebrow="Account" title="Settings" subtitle="Application info, storage usage, and how JobSender Pro sends mail." />

      {loading && <div className="h-64 animate-pulse rounded-card bg-white/[0.04]" />}

      {!loading && data && (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <GlassCard className="p-6" glowColor="rgba(124,111,255,0.25)">
            <HiOutlineInformationCircle className="mb-3 h-6 w-6 text-violet-soft" />
            <p className="text-xs text-text-dim">Application</p>
            <p className="mt-1 font-display text-lg font-semibold text-text">{data.app.name}</p>
            <p className="text-xs text-text-faint">v{data.app.version}</p>
          </GlassCard>

          <GlassCard className="p-6" glowColor="rgba(255,159,110,0.25)">
            <HiOutlineEnvelope className="mb-3 h-6 w-6 text-coral-soft" />
            <p className="text-xs text-text-dim">Email Sending</p>
            <p className="mt-1 font-display text-lg font-semibold text-text">{MODE_LABEL[data.email.mode]}</p>
            {data.email.connectedAccount && <p className="text-xs text-text-faint">{data.email.connectedAccount}</p>}
            {data.email.mode === 'not_configured' && (
              <a href="/api/auth/google" className="mt-3 inline-block text-xs font-medium text-violet-soft hover:underline">
                Connect Gmail →
              </a>
            )}
          </GlassCard>

          <GlassCard className="p-6" glowColor="rgba(52,211,153,0.25)">
            <HiOutlineCircleStack className="mb-3 h-6 w-6 text-mint" />
            <p className="text-xs text-text-dim">Storage</p>
            <p className="mt-1 font-display text-lg font-semibold text-text">{formatBytes(data.database.sizeBytes + data.storage.resumesSizeBytes)}</p>
            <p className="text-xs text-text-faint">
              DB {formatBytes(data.database.sizeBytes)} · Resumes {formatBytes(data.storage.resumesSizeBytes)}
            </p>
          </GlassCard>
        </div>
      )}
    </Layout>
  );
}
