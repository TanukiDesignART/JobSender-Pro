// ============================================
// Settings Routes
//
// Responsible for the User/Settings page: app info, DB file size,
// resume storage usage, and the current Gmail sending mode.
// No authentication — this is local app configuration, not a user
// account system.
//
// Future improvements:
// - Editable user preferences (default "yourName" for templates, etc.)
// ============================================

const express = require('express');
const fs = require('fs');
const path = require('path');
const asyncHandler = require('../utils/asyncHandler');
const emailService = require('../services/emailService');
const settingsRepository = require('../db/repositories/settingsRepository');
const { UPLOAD_DIR } = require('../middleware/upload');

const router = express.Router();

function directorySizeBytes(dir) {
  if (!fs.existsSync(dir)) return 0;
  return fs.readdirSync(dir).reduce((total, file) => {
    const stat = fs.statSync(path.join(dir, file));
    return total + (stat.isFile() ? stat.size : 0);
  }, 0);
}

router.get('/', asyncHandler(async (_req, res) => {
  const dbPath = path.resolve(__dirname, '../../', process.env.DATABASE_PATH || '../database/jobsender.db');
  const dbSizeBytes = fs.existsSync(dbPath) ? fs.statSync(dbPath).size : 0;

  res.json({
    app: { name: 'JobSender Pro', version: '0.1.0' },
    database: { path: dbPath, sizeBytes: dbSizeBytes },
    storage: { resumesSizeBytes: directorySizeBytes(UPLOAD_DIR) },
    email: {
      mode: emailService.getSendingMode(),
      connectedAccount: settingsRepository.get('google_account_email'),
    },
  });
}));

module.exports = router;
