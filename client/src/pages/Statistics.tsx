// ============================================
// Statistics Page (Phase 2 stub)
// ============================================

import { HiOutlineChartBar } from 'react-icons/hi2';
import Layout from '../components/Layout';
import PageHeader from '../components/PageHeader';
import ComingSoonPanel from '../components/ComingSoonPanel';

export default function Statistics() {
  return (
    <Layout>
      <PageHeader eyebrow="Insights" title="Statistics" subtitle="Daily, weekly, and monthly send volume, response rate, and status breakdowns." />
      <ComingSoonPanel
        icon={HiOutlineChartBar}
        message="Animated line, bar, and pie charts (via Recharts) covering send volume and application status land in Phase 2. The /api/stats/overview endpoint is already live."
      />
    </Layout>
  );
}
