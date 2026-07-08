// ============================================
// App
//
// Responsible for top-level routing only. Each page owns its own
// Layout wrap so pages can eventually opt out (e.g. a future
// full-bleed template preview) without restructuring this file.
// ============================================

import { Routes, Route } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import Dashboard from './pages/Dashboard';
import NewEmail from './pages/NewEmail';
import Templates from './pages/Templates';
import Resumes from './pages/Resumes';
import Companies from './pages/Companies';
import History from './pages/History';
import Statistics from './pages/Statistics';
import Settings from './pages/Settings';

export default function App() {
  return (
    <>
      <Toaster
        position="top-right"
        toastOptions={{
          style: {
            background: 'rgba(20,20,28,0.9)',
            color: '#F5F5F7',
            border: '1px solid rgba(255,255,255,0.08)',
            borderRadius: '14px',
            backdropFilter: 'blur(20px)',
            fontSize: '13.5px',
          },
        }}
      />
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/new-email" element={<NewEmail />} />
        <Route path="/templates" element={<Templates />} />
        <Route path="/resumes" element={<Resumes />} />
        <Route path="/companies" element={<Companies />} />
        <Route path="/history" element={<History />} />
        <Route path="/statistics" element={<Statistics />} />
        <Route path="/settings" element={<Settings />} />
      </Routes>
    </>
  );
}
