// ============================================
// API Client
//
// Responsible for every fetch call the frontend makes, wrapped so
// error responses from server/src/middleware/errorHandler.js surface
// as thrown JS errors with a readable message.
//
// Future improvements:
// - Swap for React Query for caching/retries once page count grows
// - Central request cancellation on route change
// ============================================

import type { Company, DashboardSummary, HistoryEntry, Resume, Template } from './types';

async function request<T>(path: string, options: RequestInit = {}): Promise<T> {
  const res = await fetch(`/api${path}`, {
    headers: options.body instanceof FormData ? undefined : { 'Content-Type': 'application/json' },
    ...options,
  });

  if (!res.ok) {
    const body = await res.json().catch(() => ({}));
    throw new Error(body?.error?.message || `Request failed (${res.status})`);
  }

  if (res.status === 204) return undefined as T;
  return res.json();
}

export const api = {
  // Stats
  getDashboardSummary: () => request<DashboardSummary>('/stats/dashboard'),
  getStatisticsOverview: () => request('/stats/overview'),

  // Templates
  getTemplates: () => request<Template[]>('/templates'),
  getDefaultProfiles: () => request<Template[]>('/templates/default-profiles'),

  // Companies
  getCompanies: (params?: { search?: string; status?: string }) => {
    const qs = new URLSearchParams(params as Record<string, string>).toString();
    return request<Company[]>(`/companies${qs ? `?${qs}` : ''}`);
  },

  // Resumes
  getResumes: () => request<Resume[]>('/resumes'),

  // History
  getHistory: (params?: { search?: string; status?: string }) => {
    const qs = new URLSearchParams(params as Record<string, string>).toString();
    return request<HistoryEntry[]>(`/history${qs ? `?${qs}` : ''}`);
  },

  // Email
  getEmailStatus: () => request<{ mode: string }>('/email/status'),
  sendEmail: (payload: { recipientEmail: string; templateId: number; companyName?: string }) =>
    request('/email/send', { method: 'POST', body: JSON.stringify(payload) }),

  // Settings
  getSettings: () => request('/settings'),
};
