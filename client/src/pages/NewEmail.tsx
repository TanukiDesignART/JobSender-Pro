// ============================================
// New Email Page
//
// Responsible for the app's core workflow: type one recipient email,
// pick Developer or Designer, confirm, send. This is the screen the
// entire product exists to make fast.
//
// Future improvements:
// - {{variable}} fill-in step before the confirm dialog
// - Support arbitrary (non-default) templates as a third/fourth card
// ============================================

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { HiOutlineCodeBracket, HiOutlinePaintBrush, HiOutlineCheckCircle, HiOutlineXMark } from 'react-icons/hi2';
import toast from 'react-hot-toast';
import Layout from '../components/Layout';
import PageHeader from '../components/PageHeader';
import GlassCard from '../components/GlassCard';
import { useApi } from '../hooks/useApi';
import { api } from '../lib/api';
import type { Template } from '../lib/types';

const CARD_META: Record<string, { icon: typeof HiOutlineCodeBracket; glow: string; gradient: string; blurb: string }> = {
  Developer: {
    icon: HiOutlineCodeBracket,
    glow: 'rgba(124,111,255,0.4)',
    gradient: 'from-violet/20 to-transparent',
    blurb: 'Subject, message, and resume tuned for software roles.',
  },
  Designer: {
    icon: HiOutlinePaintBrush,
    glow: 'rgba(255,159,110,0.4)',
    gradient: 'from-coral/20 to-transparent',
    blurb: 'Subject, message, and resume tuned for UI/UX roles.',
  },
};

function isValidEmail(value: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

export default function NewEmail() {
  const { data: profiles, loading } = useApi(() => api.getDefaultProfiles());
  const [recipient, setRecipient] = useState('');
  const [pendingTemplate, setPendingTemplate] = useState<Template | null>(null);
  const [sending, setSending] = useState(false);
  const [justSent, setJustSent] = useState(false);

  const emailValid = isValidEmail(recipient);

  async function handleConfirmSend() {
    if (!pendingTemplate) return;
    setSending(true);
    try {
      await api.sendEmail({ recipientEmail: recipient, templateId: pendingTemplate.id });
      setPendingTemplate(null);
      setSending(false);
      setJustSent(true);
      toast.success(`Sent to ${recipient}`);
      setTimeout(() => {
        setJustSent(false);
        setRecipient('');
      }, 2200);
    } catch (err) {
      setSending(false);
      toast.error(err instanceof Error ? err.message : 'Send failed');
    }
  }

  return (
    <Layout>
      <PageHeader
        eyebrow="Send"
        title="New Email"
        subtitle="Enter the recipient, then choose the profile that matches the role."
      />

      <GlassCard className="mb-8 p-6" glowColor="rgba(124,111,255,0.2)">
        <label htmlFor="recipient" className="mb-2 block text-xs font-medium uppercase tracking-wide text-text-dim">
          Recipient Email
        </label>
        <input
          id="recipient"
          type="email"
          value={recipient}
          onChange={(e) => setRecipient(e.target.value)}
          placeholder="hiring@company.com"
          className="w-full rounded-control border border-white/[0.08] bg-black/20 px-4 py-3.5 text-[15px] text-text placeholder:text-text-faint outline-none transition-colors focus:border-violet/50"
        />
      </GlassCard>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        {loading &&
          [0, 1].map((i) => <div key={i} className="h-72 animate-pulse rounded-card bg-white/[0.04]" />)}

        {profiles?.map((template) => {
          const meta = CARD_META[template.category] ?? CARD_META.Developer;
          const Icon = meta.icon;
          return (
            <motion.div key={template.id} whileTap={emailValid ? { scale: 0.98 } : undefined}>
              <GlassCard
                as="button"
                glowColor={meta.glow}
                className={`flex h-72 w-full flex-col items-center justify-center gap-4 bg-gradient-to-br p-8 text-center ${meta.gradient} ${
                  emailValid ? 'cursor-pointer' : 'cursor-not-allowed opacity-50'
                }`}
                onClick={() => emailValid && setPendingTemplate(template)}
              >
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-white/[0.06]">
                  <Icon className="h-7 w-7 text-text" />
                </div>
                <div>
                  <h3 className="font-display text-xl font-semibold text-text">{template.name}</h3>
                  <p className="mt-1.5 text-[13.5px] text-text-dim">{meta.blurb}</p>
                </div>
              </GlassCard>
            </motion.div>
          );
        })}
      </div>

      {!emailValid && recipient.length > 0 && (
        <p className="mt-4 text-center text-xs text-rose">Enter a valid email address to enable the cards above.</p>
      )}
      {!emailValid && recipient.length === 0 && (
        <p className="mt-4 text-center text-xs text-text-faint">Type a recipient email above, then pick a card to send instantly.</p>
      )}

      {/* Confirmation dialog */}
      <AnimatePresence>
        {pendingTemplate && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm px-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => !sending && setPendingTemplate(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 12 }}
              transition={{ type: 'spring', stiffness: 300, damping: 26 }}
              onClick={(e) => e.stopPropagation()}
              className="glass-panel w-full max-w-md p-7"
            >
              <div className="mb-4 flex items-start justify-between">
                <h3 className="font-display text-lg font-semibold text-text">Confirm send</h3>
                <button
                  onClick={() => !sending && setPendingTemplate(null)}
                  className="rounded-full p-1 text-text-dim hover:bg-white/[0.06] hover:text-text"
                >
                  <HiOutlineXMark className="h-5 w-5" />
                </button>
              </div>
              <p className="text-[14px] text-text-dim">
                Send <span className="font-medium text-text">{pendingTemplate.name}</span> to
              </p>
              <p className="mt-1 font-mono text-[15px] text-violet-soft">{recipient}</p>
              <p className="mt-3 text-[13px] text-text-faint">
                Subject: <span className="text-text-dim">{pendingTemplate.subject}</span>
              </p>

              <div className="mt-6 flex gap-3">
                <button
                  onClick={() => setPendingTemplate(null)}
                  disabled={sending}
                  className="flex-1 rounded-control border border-white/[0.08] px-4 py-2.5 text-[13.5px] font-medium text-text-dim transition-colors hover:bg-white/[0.04] disabled:opacity-50"
                >
                  Cancel
                </button>
                <button
                  onClick={handleConfirmSend}
                  disabled={sending}
                  className="flex-1 rounded-control bg-gradient-to-br from-violet to-violet-soft px-4 py-2.5 text-[13.5px] font-semibold text-ink transition-transform hover:scale-[1.02] disabled:opacity-70 disabled:hover:scale-100"
                >
                  {sending ? 'Sending…' : 'Send Email'}
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Success animation */}
      <AnimatePresence>
        {justSent && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.7 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              transition={{ type: 'spring', stiffness: 260, damping: 20 }}
              className="glass-panel flex flex-col items-center gap-3 px-12 py-10"
            >
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.1, type: 'spring', stiffness: 400, damping: 15 }}
              >
                <HiOutlineCheckCircle className="h-16 w-16 text-mint" />
              </motion.div>
              <p className="font-display text-lg font-semibold text-text">Application sent</p>
              <p className="text-sm text-text-dim">Logged to History automatically.</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </Layout>
  );
}
