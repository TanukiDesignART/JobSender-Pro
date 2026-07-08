// ============================================
// Database Schema
//
// Responsible for defining and creating every table JobSender Pro
// needs, in a single idempotent migration run at server boot.
//
// Future improvements:
// - Real migration files (e.g. via `kysely` or `drizzle-kit`) instead
//   of a single CREATE TABLE IF NOT EXISTS pass
// - Move this file's SQL into versioned .sql migration scripts
// - Add indexes as table sizes grow beyond a few thousand rows
// ============================================

/**
 * Runs all CREATE TABLE statements against the given database
 * instance (a node:sqlite DatabaseSync). Safe to call on every
 * server start — every statement is guarded with IF NOT EXISTS.
 */
function migrate(db) {
  db.exec(`
    -- Resumes: the physical files a template can attach
    CREATE TABLE IF NOT EXISTS resumes (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      file_name TEXT NOT NULL,
      file_path TEXT NOT NULL,
      mime_type TEXT NOT NULL,
      size_bytes INTEGER NOT NULL,
      category TEXT DEFAULT 'General',
      created_at TEXT NOT NULL DEFAULT (datetime('now')),
      updated_at TEXT NOT NULL DEFAULT (datetime('now'))
    );

    -- Templates: reusable subject + HTML body + resume pairing
    CREATE TABLE IF NOT EXISTS templates (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      subject TEXT NOT NULL,
      html_body TEXT NOT NULL,
      category TEXT NOT NULL DEFAULT 'Custom', -- Developer | Designer | Custom
      resume_id INTEGER REFERENCES resumes(id) ON DELETE SET NULL,
      is_default_profile INTEGER NOT NULL DEFAULT 0, -- 1 for the two seeded New Email cards
      created_at TEXT NOT NULL DEFAULT (datetime('now')),
      updated_at TEXT NOT NULL DEFAULT (datetime('now'))
    );

    -- Companies: lightweight CRM record, auto-created or manually managed
    CREATE TABLE IF NOT EXISTS companies (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      email TEXT NOT NULL,
      website TEXT,
      notes TEXT,
      category TEXT DEFAULT 'General',
      status TEXT DEFAULT 'Contacted', -- Contacted | Interview | Rejected | Approved | Pending
      last_contact TEXT,
      created_at TEXT NOT NULL DEFAULT (datetime('now')),
      updated_at TEXT NOT NULL DEFAULT (datetime('now'))
    );

    -- History: an immutable log of every send attempt
    CREATE TABLE IF NOT EXISTS history (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      recipient_email TEXT NOT NULL,
      company_id INTEGER REFERENCES companies(id) ON DELETE SET NULL,
      template_id INTEGER REFERENCES templates(id) ON DELETE SET NULL,
      resume_id INTEGER REFERENCES resumes(id) ON DELETE SET NULL,
      status TEXT NOT NULL DEFAULT 'sent', -- sent | failed
      error_message TEXT,
      delivery_ms INTEGER,
      sent_at TEXT NOT NULL DEFAULT (datetime('now'))
    );

    -- Settings: single-row key/value-ish table for app + OAuth state
    CREATE TABLE IF NOT EXISTS settings (
      key TEXT PRIMARY KEY,
      value TEXT
    );
  `);
}

module.exports = { migrate };
