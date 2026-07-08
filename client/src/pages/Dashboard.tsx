// ============================================
// Dashboard Page
//
// Responsible for the app's home screen: today/week/month/total
// stat cards, unique companies contacted, recent activity, and
// quick actions into New Email / Templates.
//
// Future improvements:
// - Sparkline trend on each stat card
// - "Recent templates used" ranking (currently folded into activity)
// ============================================

import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
  HiOutlinePaperAirplane,
  HiOutlineCalendarDays,
  HiOutlineChartBarSquare,
  HiOutlineBuildingOffice2,
  HiOutlineDocumentText,
  HiOutlineArrowRight,
} from 'react-icons/hi2';
import Layout from '../components/Layout';
import PageHeader from '../components/PageHeader';
import StatCard from '../components/StatCard';
import GlassCard from '../components/GlassCard';
import { useApi } from '../hooks/useApi';
import { api } from '../lib/api';

function timeAgo(iso: string) {
  const diffMs = Date.now() - new Date(iso.replace(' ', 'T') + 'Z').getTime();
  const mins = Math.floor(diffMs / 60000);
  if (mins < 1) return 'just now';
  if (mins < 60) return `${mins}m ago`;
  const hours = Math.floor(mins / 60);
  if (hours < 24) return `${hours}h ago`;
  return `${Math.floor(hours / 24)}d ago`;
}

export default function Dashboard() {
  const { data, loading, error } = useApi(() => api.getDashboardSummary());

  return (
    <Layout>
      <PageHeader
        eyebrow="Overview"
        title="Dashboard"
        subtitle="A running snapshot of every application you've sent."
        action={
          <Link
            to="/new-email"
            className="flex items-center gap-2 rounded-control bg-gradient-to-br from-violet to-violet-soft px-4 py-2.5 text-[13.5px] font-semibold text-ink shadow-glow-violet transition-transform hover:scale-[1.02] active:scale-[0.98]"
          >
            <HiOutlinePaperAirplane className="h-4 w-4" />
            New Email
          </Link>
        }
      />

      {error && (
        <div className="mb-6 rounded-control border border-rose/30 bg-rose/10 px-4 py-3 text-sm text-rose">
          Couldn't load dashboard data: {error}. Is the API server running on port 4000?
        </div>
      )}

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard label="Sent Today" value={data?.today ?? 0} icon={HiOutlineCalendarDays} accent="violet" />
        <StatCard label="This Week" value={data?.week ?? 0} icon={HiOutlineChartBarSquare} accent="coral" />
        <StatCard label="This Month" value={data?.month ?? 0} icon={HiOutlineChartBarSquare} accent="mint" />
        <StatCard label="Companies Contacted" value={data?.uniqueCompanies ?? 0} icon={HiOutlineBuildingOffice2} accent="violet" />
      </div>

      <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Recent activity */}
        <GlassCard className="p-6 lg:col-span-2" glowColor="rgba(124,111,255,0.25)">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="font-display text-[15px] font-semibold text-text">Recent Activity</h2>
            <Link to="/history" className="flex items-center gap-1 text-xs font-medium text-text-dim hover:text-text">
              View all <HiOutlineArrowRight className="h-3 w-3" />
            </Link>
          </div>

          {loading && (
            <div className="space-y-3">
              {[...Array(4)].map((_, i) => (
                <div key={i} className="h-14 animate-pulse rounded-control bg-white/[0.04]" />
              ))}
            </div>
          )}

          {!loading && (data?.recent?.length ?? 0) === 0 && (
            <div className="flex flex-col items-center justify-center gap-2 py-10 text-center">
              <HiOutlinePaperAirplane className="h-8 w-8 text-text-faint" />
              <p className="text-sm text-text-dim">No emails sent yet — send your first from New Email.</p>
            </div>
          )}

          <ul className="space-y-1.5">
            {data?.recent?.map((entry, i) => (
              <motion.li
                key={entry.id}
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.04 }}
                className="flex items-center justify-between rounded-control px-3 py-3 transition-colors hover:bg-white/[0.03]"
              >
                <div className="flex items-center gap-3">
                  <span
                    className={`h-2 w-2 shrink-0 rounded-full ${
                      entry.status === 'sent' ? 'bg-mint' : 'bg-rose'
                    }`}
                  />
                  <div>
                    <p className="text-[13.5px] font-medium text-text">{entry.company_name || entry.recipient_email}</p>
                    <p className="text-xs text-text-dim">{entry.template_name || 'Custom template'}</p>
                  </div>
                </div>
                <span className="font-mono text-xs text-text-faint">{timeAgo(entry.sent_at)}</span>
              </motion.li>
            ))}
          </ul>
        </GlassCard>

        {/* Quick actions */}
        <div className="flex flex-col gap-4">
          <GlassCard className="p-6" glowColor="rgba(255,159,110,0.3)">
            <h2 className="mb-3 font-display text-[15px] font-semibold text-text">Quick Actions</h2>
            <div className="space-y-2">
              <Link
                to="/new-email"
                className="flex items-center gap-3 rounded-control border border-white/[0.06] px-3.5 py-3 text-[13.5px] text-text transition-colors hover:bg-white/[0.04]"
              >
                <HiOutlinePaperAirplane className="h-4 w-4 text-violet-soft" />
                Send an application
              </Link>
              <Link
                to="/templates"
                className="flex items-center gap-3 rounded-control border border-white/[0.06] px-3.5 py-3 text-[13.5px] text-text transition-colors hover:bg-white/[0.04]"
              >
                <HiOutlineDocumentText className="h-4 w-4 text-coral-soft" />
                Edit a template
              </Link>
              <Link
                to="/companies"
                className="flex items-center gap-3 rounded-control border border-white/[0.06] px-3.5 py-3 text-[13.5px] text-text transition-colors hover:bg-white/[0.04]"
              >
                <HiOutlineBuildingOffice2 className="h-4 w-4 text-mint" />
                Browse companies
              </Link>
            </div>
          </GlassCard>

          <GlassCard className="p-6" glowColor="rgba(52,211,153,0.25)">
            <h2 className="mb-1 font-display text-[15px] font-semibold text-text">Total Sent</h2>
            <p className="font-mono text-3xl font-medium text-mint">{(data?.total ?? 0).toLocaleString()}</p>
            <p className="mt-1 text-xs text-text-dim">All-time applications sent through JobSender Pro.</p>
          </GlassCard>
        </div>
      </div>
    </Layout>
  );
}
