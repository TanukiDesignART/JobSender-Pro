// ============================================
// Auth Routes
//
// Responsible for the Gmail OAuth2 handshake only — there is no
// application login/session, per the product spec (see User page).
//
// Future improvements:
// - Support re-authenticating a different Gmail account
// - Token revocation endpoint
// ============================================

const express = require('express');
const asyncHandler = require('../utils/asyncHandler');
const emailService = require('../services/emailService');

const router = express.Router();

router.get('/google', (_req, res) => {
  res.redirect(emailService.getAuthUrl());
});

router.get('/google/callback', asyncHandler(async (req, res) => {
  const { code } = req.query;
  if (!code) return res.status(400).send('Missing authorization code.');
  await emailService.handleOAuthCallback(code);
  const clientUrl = process.env.CLIENT_URL || 'http://localhost:5173';
  res.redirect(`${clientUrl}/settings?connected=1`);
}));

module.exports = router;
