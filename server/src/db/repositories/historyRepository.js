// ============================================
// History Repository
//
// Responsible for all raw SQL against the `history` table — the
// append-mostly log every dashboard/statistics number is derived from.
//
// Future improvements:
// - Pagination (LIMIT/OFFSET or cursor-based) once volumes grow
// - Full-text search across recipient/company
// ============================================

const db = require('../connection');

const historyRepository = {
  findAll({ search, status, limit } = {}) {
    let query = `
      SELECT h.*, c.name AS company_name, t.name AS template_name, r.name AS resume_name
      FROM history h
      LEFT JOIN companies c ON c.id = h.company_id
      LEFT JOIN templates t ON t.id = h.template_id
      LEFT JOIN resumes r ON r.id = h.resume_id
      WHERE 1=1
    `;
    const params = [];
    if (search) {
      query += ' AND (h.recipient_email LIKE ? OR c.name LIKE ?)';
      params.push(`%${search}%`, `%${search}%`);
    }
    if (status) {
      query += ' AND h.status = ?';
      params.push(status);
    }
    query += ' ORDER BY h.sent_at DESC';
    if (limit) {
      query += ' LIMIT ?';
      params.push(limit);
    }
    return db.prepare(query).all(...params);
  },

  create({ recipientEmail, companyId, templateId, resumeId, status, errorMessage, deliveryMs }) {
    const stmt = db.prepare(`
      INSERT INTO history (recipient_email, company_id, template_id, resume_id, status, error_message, delivery_ms)
      VALUES (@recipientEmail, @companyId, @templateId, @resumeId, @status, @errorMessage, @deliveryMs)
    `);
    const info = stmt.run({
      recipientEmail,
      companyId: companyId || null,
      templateId: templateId || null,
      resumeId: resumeId || null,
      status,
      errorMessage: errorMessage || null,
      deliveryMs: deliveryMs || null,
    });
    return db.prepare('SELECT * FROM history WHERE id = ?').get(info.lastInsertRowid);
  },

  countSince(isoDate) {
    return db.prepare(`SELECT COUNT(*) AS count FROM history WHERE sent_at >= ? AND status = 'sent'`).get(isoDate).count;
  },

  countAll() {
    return db.prepare(`SELECT COUNT(*) AS count FROM history WHERE status = 'sent'`).get().count;
  },

  countUniqueCompanies() {
    return db.prepare(`SELECT COUNT(DISTINCT company_id) AS count FROM history WHERE company_id IS NOT NULL`).get().count;
  },

  dailyCountsForRange(days) {
    return db.prepare(`
      SELECT date(sent_at) AS day, COUNT(*) AS count
      FROM history
      WHERE status = 'sent' AND sent_at >= datetime('now', ?)
      GROUP BY date(sent_at)
      ORDER BY day ASC
    `).all(`-${days} days`);
  },
};

module.exports = historyRepository;
