// ============================================
// Sidebar
//
// Responsible for the permanent left navigation. Uses React Router's
// NavLink so the active route gets a distinct glass-highlight pill
// with no page reloads. Fixed width, always visible (desktop-first
// per spec — collapses to icon rail below `lg` in a later pass).
//
// Future improvements:
// - Collapsible/icon-only mode for laptop breakpoint
// - Keyboard shortcut hints (Raycast-style) next to each item
// ============================================

import { NavLink } from 'react-router-dom';
import {
  HiOutlineSquares2X2,
  HiOutlinePaperAirplane,
  HiOutlineDocumentText,
  HiOutlineDocumentDuplicate,
  HiOutlineClock,
  HiOutlineBuildingOffice2,
  HiOutlineChartBar,
  HiOutlineCog6Tooth,
  HiOutlineUserCircle,
} from 'react-icons/hi2';

const NAV_ITEMS = [
  { to: '/', label: 'Dashboard', icon: HiOutlineSquares2X2, end: true },
  { to: '/new-email', label: 'New Email', icon: HiOutlinePaperAirplane },
  { to: '/templates', label: 'Templates', icon: HiOutlineDocumentText },
  { to: '/resumes', label: 'Resumes', icon: HiOutlineDocumentDuplicate },
  { to: '/history', label: 'History', icon: HiOutlineClock },
  { to: '/companies', label: 'Companies', icon: HiOutlineBuildingOffice2 },
  { to: '/statistics', label: 'Statistics', icon: HiOutlineChartBar },
  { to: '/settings', label: 'Settings', icon: HiOutlineCog6Tooth },
];

export default function Sidebar() {
  return (
    <aside className="fixed inset-y-0 left-0 z-20 hidden w-64 flex-col border-r border-white/[0.06] bg-white/[0.02] backdrop-blur-glass lg:flex">
      <div className="flex items-center gap-2.5 px-6 py-7">
        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-violet to-coral font-display text-sm font-bold text-ink">
          J
        </div>
        <span className="font-display text-[15px] font-semibold tracking-tight">JobSender Pro</span>
      </div>

      <nav className="flex-1 space-y-1 px-3">
        {NAV_ITEMS.map(({ to, label, icon: Icon, end }) => (
          <NavLink
            key={to}
            to={to}
            end={end}
            className={({ isActive }) =>
              `flex items-center gap-3 rounded-control px-3.5 py-2.5 text-[13.5px] font-medium transition-colors ${
                isActive
                  ? 'bg-white/[0.07] text-text shadow-[inset_0_0_0_1px_rgba(255,255,255,0.08)]'
                  : 'text-text-dim hover:bg-white/[0.04] hover:text-text'
              }`
            }
          >
            <Icon className="h-[18px] w-[18px] shrink-0" />
            {label}
          </NavLink>
        ))}
      </nav>

      <NavLink
        to="/settings"
        className="mx-3 mb-5 flex items-center gap-3 rounded-control px-3.5 py-3 text-[13px] text-text-dim transition-colors hover:bg-white/[0.04] hover:text-text"
      >
        <HiOutlineUserCircle className="h-[20px] w-[20px]" />
        <span>Your Account</span>
      </NavLink>
    </aside>
  );
}
