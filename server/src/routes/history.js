// ============================================
// History Routes
//
// Responsible for reading the sent-email log, plus CSV export.
// Rows are written by the /api/email/send route, not here.
//
// Future improvements:
// - PDF export
// - Cursor-based pagination
// ============================================

const express = require('express');
const asyncHandler = require('../utils/asyncHandler');
const historyRepository = require('../db/repositories/historyRepository');

const router = express.Router();

router.get('/', asyncHandler(async (req, res) => {
  const { search, status } = req.query;
  res.json(historyRepository.findAll({ search, status }));
}));

router.get('/export.csv', asyncHandler(async (_req, res) => {
  const rows = historyRepository.findAll({});
  const header = 'Recipient,Company,Date,Template,Resume,Status,Delivery (ms)\n';
  const body = rows
    .map((r) =>
      [
        r.recipient_email,
        r.company_name || '',
        r.sent_at,
        r.template_name || '',
        r.resume_name || '',
        r.status,
        r.delivery_ms || '',
      ]
        .map((field) => `"${String(field).replace(/"/g, '""')}"`)
        .join(',')
    )
    .join('\n');

  res.setHeader('Content-Type', 'text/csv');
  res.setHeader('Content-Disposition', 'attachment; filename="jobsender-history.csv"');
  res.send(header + body);
}));

module.exports = router;
