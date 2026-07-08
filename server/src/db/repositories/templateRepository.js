// ============================================
// Template Repository
//
// Responsible for all raw SQL against the `templates` table,
// including the two seeded "default profile" templates that power
// the New Email screen's Developer / Designer cards.
//
// Future improvements:
// - Support {{variable}} placeholder parsing at the repository boundary
// - Track template performance (open/response rate) once tracking pixels exist
// ============================================

const db = require('../connection');

const templateRepository = {
  findAll() {
    return db.prepare('SELECT * FROM templates ORDER BY updated_at DESC').all();
  },

  findById(id) {
    return db.prepare('SELECT * FROM templates WHERE id = ?').get(id);
  },

  findDefaultProfiles() {
    // The two cards shown on the New Email screen
    return db.prepare('SELECT * FROM templates WHERE is_default_profile = 1 ORDER BY category ASC').all();
  },

  create({ name, subject, htmlBody, category, resumeId, isDefaultProfile }) {
    const stmt = db.prepare(`
      INSERT INTO templates (name, subject, html_body, category, resume_id, is_default_profile)
      VALUES (@name, @subject, @htmlBody, @category, @resumeId, @isDefaultProfile)
    `);
    const info = stmt.run({
      name,
      subject,
      htmlBody,
      category: category || 'Custom',
      resumeId: resumeId || null,
      isDefaultProfile: isDefaultProfile ? 1 : 0,
    });
    return templateRepository.findById(info.lastInsertRowid);
  },

  update(id, { name, subject, htmlBody, category, resumeId }) {
    db.prepare(`
      UPDATE templates
      SET name = ?, subject = ?, html_body = ?, category = ?, resume_id = ?, updated_at = datetime('now')
      WHERE id = ?
    `).run(name, subject, htmlBody, category, resumeId || null, id);
    return templateRepository.findById(id);
  },

  duplicate(id) {
    const original = templateRepository.findById(id);
    if (!original) return null;
    return templateRepository.create({
      name: `${original.name} (Copy)`,
      subject: original.subject,
      htmlBody: original.html_body,
      category: original.category,
      resumeId: original.resume_id,
      isDefaultProfile: false,
    });
  },

  remove(id) {
    return db.prepare('DELETE FROM templates WHERE id = ? AND is_default_profile = 0').run(id);
  },
};

module.exports = templateRepository;
