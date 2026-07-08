// ============================================
// Layout
//
// Responsible for the shell every route renders inside: animated
// background, fixed sidebar, and a scrollable content column with
// consistent max-width and padding.
// ============================================

import type { ReactNode } from 'react';
import Sidebar from './Sidebar';
import AnimatedBackground from './AnimatedBackground';

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen">
      <AnimatedBackground />
      <Sidebar />
      <main className="lg:pl-64">
        <div className="mx-auto max-w-6xl px-6 py-10 lg:px-10">{children}</div>
      </main>
    </div>
  );
}
