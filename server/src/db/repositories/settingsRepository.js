// ============================================
// Settings Repository
//
// Responsible for a small key/value store used for things that
// aren't quite "app config" (those live in .env) but do need to
// persist across restarts — chiefly the Gmail OAuth2 refresh token.
//
// Future improvements:
// - Encrypt sensitive values at rest (refresh token) instead of plain text
// - Per-user settings once multi-account support lands
// ============================================

const db = require('../connection');

const settingsRepository = {
  get(key) {
    const row = db.prepare('SELECT value FROM settings WHERE key = ?').get(key);
    return row ? row.value : null;
  },

  set(key, value) {
    db.prepare(`
      INSERT INTO settings (key, value) VALUES (?, ?)
      ON CONFLICT(key) DO UPDATE SET value = excluded.value
    `).run(key, value);
  },

  remove(key) {
    db.prepare('DELETE FROM settings WHERE key = ?').run(key);
  },

  all() {
    return db.prepare('SELECT * FROM settings').all();
  },
};

module.exports = settingsRepository;
