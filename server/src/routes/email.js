// ============================================
// Email Routes
//
// Responsible for the single most important action in the app:
// sending a templated email with its resume attached, then logging
// the result to history and upserting the recipient's company.
//
// Future improvements:
// - Batch sending (multiple recipients from a CSV)
// - Send-time {{variable}} substitution UI
// - Retry queue for transient Gmail API failures
// ============================================

const express = require('express');
const path = require('path');
const asyncHandler = require('../utils/asyncHandler');
const emailService = require('../services/emailService');
const templateRepository = require('../db/repositories/templateRepository');
const resumeRepository = require('../db/repositories/resumeRepository');
const companyRepository = require('../db/repositories/companyRepository');
const historyRepository = require('../db/repositories/historyRepository');
const { UPLOAD_DIR } = require('../middleware/upload');

const router = express.Router();

router.get('/status', asyncHandler(async (_req, res) => {
  res.json({ mode: emailService.getSendingMode() });
}));

// The New Email screen: pick a recipient + one of the two profile cards
router.post('/send', asyncHandler(async (req, res) => {
  const { recipientEmail, templateId, companyName } = req.body;

  if (!recipientEmail || !templateId) {
    return res.status(400).json({ error: { message: 'recipientEmail and templateId are required' } });
  }

  const template = templateRepository.findById(templateId);
  if (!template) return res.status(404).json({ error: { message: 'Template not found' } });

  const resume = template.resume_id ? resumeRepository.findById(template.resume_id) : null;

  // Find-or-create the company record so History/Companies/Statistics stay in sync automatically
  let company = companyRepository.findByEmail(recipientEmail);
  if (!company) {
    const domain = recipientEmail.split('@')[1] || recipientEmail;
    company = companyRepository.create({
      name: companyName || domain,
      email: recipientEmail,
      category: template.category,
    });
  }

  try {
    const { deliveryMs } = await emailService.sendEmail({
      to: recipientEmail,
      subject: template.subject,
      html: template.html_body,
      attachment: resume ? { fileName: resume.file_name, filePath: path.join(UPLOAD_DIR, resume.file_path) } : null,
    });

    companyRepository.touchLastContact(company.id);

    const record = historyRepository.create({
      recipientEmail,
      companyId: company.id,
      templateId: template.id,
      resumeId: resume ? resume.id : null,
      status: 'sent',
      deliveryMs,
    });

    res.status(201).json({ history: record, deliveryMs });
  } catch (err) {
    historyRepository.create({
      recipientEmail,
      companyId: company.id,
      templateId: template.id,
      resumeId: resume ? resume.id : null,
      status: 'failed',
      errorMessage: err.message,
    });
    res.status(502).json({ error: { message: `Send failed: ${err.message}` } });
  }
}));

module.exports = router;
