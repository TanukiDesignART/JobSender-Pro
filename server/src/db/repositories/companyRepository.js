// ============================================
// Company Repository
//
// Responsible for all raw SQL against the `companies` table.
//
// Future improvements:
// - Full CRM fields (contact person, phone, LinkedIn URL)
// - Deduplication by domain when auto-creating from a sent email
// ============================================

const db = require('../connection');

const companyRepository = {
  findAll({ search, status } = {}) {
    let query = 'SELECT * FROM companies WHERE 1=1';
    const params = [];
    if (search) {
      query += ' AND (name LIKE ? OR email LIKE ?)';
      params.push(`%${search}%`, `%${search}%`);
    }
    if (status) {
      query += ' AND status = ?';
      params.push(status);
    }
    query += ' ORDER BY updated_at DESC';
    return db.prepare(query).all(...params);
  },

  findById(id) {
    return db.prepare('SELECT * FROM companies WHERE id = ?').get(id);
  },

  findByEmail(email) {
    return db.prepare('SELECT * FROM companies WHERE email = ?').get(email);
  },

  create({ name, email, website, notes, category, status }) {
    const stmt = db.prepare(`
      INSERT INTO companies (name, email, website, notes, category, status, last_contact)
      VALUES (@name, @email, @website, @notes, @category, @status, datetime('now'))
    `);
    const info = stmt.run({
      name,
      email,
      website: website || null,
      notes: notes || null,
      category: category || 'General',
      status: status || 'Contacted',
    });
    return companyRepository.findById(info.lastInsertRowid);
  },

  touchLastContact(id) {
    db.prepare(`UPDATE companies SET last_contact = datetime('now'), updated_at = datetime('now') WHERE id = ?`).run(id);
  },

  update(id, { name, email, website, notes, category, status }) {
    db.prepare(`
      UPDATE companies
      SET name = ?, email = ?, website = ?, notes = ?, category = ?, status = ?, updated_at = datetime('now')
      WHERE id = ?
    `).run(name, email, website, notes, category, status, id);
    return companyRepository.findById(id);
  },

  remove(id) {
    return db.prepare('DELETE FROM companies WHERE id = ?').run(id);
  },
};

module.exports = companyRepository;
