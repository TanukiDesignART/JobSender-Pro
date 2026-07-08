// ============================================
// Resume Repository
//
// Responsible for all raw SQL against the `resumes` table.
// Nothing outside this file should write SQL that touches `resumes`.
//
// Future improvements:
// - Soft delete + version history instead of hard delete/replace
// - Store multiple file variants (original + optimized preview)
// ============================================

const db = require('../connection');

const resumeRepository = {
  findAll() {
    return db.prepare('SELECT * FROM resumes ORDER BY updated_at DESC').all();
  },

  findById(id) {
    return db.prepare('SELECT * FROM resumes WHERE id = ?').get(id);
  },

  create({ name, fileName, filePath, mimeType, sizeBytes, category }) {
    const stmt = db.prepare(`
      INSERT INTO resumes (name, file_name, file_path, mime_type, size_bytes, category)
      VALUES (@name, @fileName, @filePath, @mimeType, @sizeBytes, @category)
    `);
    const info = stmt.run({ name, fileName, filePath, mimeType, sizeBytes, category: category || 'General' });
    return resumeRepository.findById(info.lastInsertRowid);
  },

  replaceFile(id, { fileName, filePath, mimeType, sizeBytes }) {
    db.prepare(`
      UPDATE resumes
      SET file_name = ?, file_path = ?, mime_type = ?, size_bytes = ?, updated_at = datetime('now')
      WHERE id = ?
    `).run(fileName, filePath, mimeType, sizeBytes, id);
    return resumeRepository.findById(id);
  },

  rename(id, name) {
    db.prepare(`UPDATE resumes SET name = ?, updated_at = datetime('now') WHERE id = ?`).run(name, id);
    return resumeRepository.findById(id);
  },

  remove(id) {
    return db.prepare('DELETE FROM resumes WHERE id = ?').run(id);
  },
};

module.exports = resumeRepository;
