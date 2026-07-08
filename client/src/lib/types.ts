// ============================================
// Shared Types
//
// Responsible for mirroring the backend's row shapes so every page
// and component shares one source of truth for API data.
//
// Future improvements:
// - Generate these from the SQLite schema / an OpenAPI spec
// ============================================

export interface Resume {
  id: number;
  name: string;
  file_name: string;
  file_path: string;
  mime_type: string;
  size_bytes: number;
  category: string;
  created_at: string;
  updated_at: string;
}

export interface Template {
  id: number;
  name: string;
  subject: string;
  html_body: string;
  category: 'Developer' | 'Designer' | 'Custom';
  resume_id: number | null;
  is_default_profile: 0 | 1;
  created_at: string;
  updated_at: string;
}

export interface Company {
  id: number;
  name: string;
  email: string;
  website: string | null;
  notes: string | null;
  category: string;
  status: 'Contacted' | 'Interview' | 'Rejected' | 'Approved' | 'Pending';
  last_contact: string | null;
  created_at: string;
  updated_at: string;
}

export interface HistoryEntry {
  id: number;
  recipient_email: string;
  company_id: number | null;
  company_name: string | null;
  template_id: number | null;
  template_name: string | null;
  resume_id: number | null;
  resume_name: string | null;
  status: 'sent' | 'failed';
  error_message: string | null;
  delivery_ms: number | null;
  sent_at: string;
}

export interface DashboardSummary {
  today: number;
  week: number;
  month: number;
  total: number;
  uniqueCompanies: number;
  recent: HistoryEntry[];
}
