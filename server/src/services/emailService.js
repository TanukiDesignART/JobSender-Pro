// ============================================
// Email Service
//
// Responsible for sending emails through the user's own Gmail
// account, preferring OAuth2 (via a stored refresh token) and
// falling back to SMTP + App Password if OAuth2 isn't configured.
// Never accepts or stores raw credentials outside env vars / the
// settings table's refresh token.
//
// Future improvements:
// - Outlook support
// - Yahoo support
// - Multiple accounts
// - Queue system (BullMQ) so large batches don't block the request
// - Scheduled sending
// ============================================

const { google } = require('googleapis');
const nodemailer = require('nodemailer');
const settingsRepository = require('../db/repositories/settingsRepository');

const OAUTH_SCOPES = ['https://www.googleapis.com/auth/gmail.send'];

function getOAuthClient() {
  return new google.auth.OAuth2(
    process.env.GOOGLE_CLIENT_ID,
    process.env.GOOGLE_CLIENT_SECRET,
    process.env.GOOGLE_REDIRECT_URI
  );
}

function isOAuthConfigured() {
  return Boolean(
    process.env.GOOGLE_CLIENT_ID &&
      process.env.GOOGLE_CLIENT_SECRET &&
      settingsRepository.get('google_refresh_token')
  );
}

function isAppPasswordConfigured() {
  return Boolean(process.env.GMAIL_USER && process.env.GMAIL_APP_PASSWORD);
}

/** Builds the Google consent screen URL the user visits once to grant access. */
function getAuthUrl() {
  const oAuth2Client = getOAuthClient();
  return oAuth2Client.generateAuthUrl({
    access_type: 'offline',
    prompt: 'consent',
    scope: OAUTH_SCOPES,
  });
}

/** Exchanges an OAuth "code" query param for tokens and persists the refresh token. */
async function handleOAuthCallback(code) {
  const oAuth2Client = getOAuthClient();
  const { tokens } = await oAuth2Client.getToken(code);
  if (tokens.refresh_token) {
    settingsRepository.set('google_refresh_token', tokens.refresh_token);
  }
  if (tokens.access_token) {
    // The user's own address, so the "from" field can be derived automatically
    oAuth2Client.setCredentials(tokens);
    const oauth2 = google.oauth2({ auth: oAuth2Client, version: 'v2' });
    const { data } = await oauth2.userinfo.get();
    if (data.email) settingsRepository.set('google_account_email', data.email);
  }
  return true;
}

/** Builds a ready-to-use Nodemailer transporter, OAuth2 preferred. */
async function buildTransporter() {
  if (isOAuthConfigured()) {
    const oAuth2Client = getOAuthClient();
    oAuth2Client.setCredentials({ refresh_token: settingsRepository.get('google_refresh_token') });
    const { token: accessToken } = await oAuth2Client.getAccessToken();

    return nodemailer.createTransport({
      service: 'gmail',
      auth: {
        type: 'OAuth2',
        user: settingsRepository.get('google_account_email'),
        clientId: process.env.GOOGLE_CLIENT_ID,
        clientSecret: process.env.GOOGLE_CLIENT_SECRET,
        refreshToken: settingsRepository.get('google_refresh_token'),
        accessToken,
      },
    });
  }

  if (isAppPasswordConfigured()) {
    return nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: process.env.GMAIL_USER,
        pass: process.env.GMAIL_APP_PASSWORD,
      },
    });
  }

  throw new Error(
    'No Gmail sending method configured. Set up OAuth2 (visit /api/auth/google) or GMAIL_USER + GMAIL_APP_PASSWORD in .env.'
  );
}

/**
 * Sends one email with an optional file attachment.
 * @returns {Promise<{ deliveryMs: number }>}
 */
async function sendEmail({ to, subject, html, attachment }) {
  const startedAt = Date.now();
  const transporter = await buildTransporter();

  const from = isOAuthConfigured()
    ? settingsRepository.get('google_account_email')
    : process.env.GMAIL_USER;

  const mailOptions = {
    from,
    to,
    subject,
    html,
  };

  if (attachment) {
    mailOptions.attachments = [
      {
        filename: attachment.fileName,
        path: attachment.filePath,
      },
    ];
  }

  await transporter.sendMail(mailOptions);
  return { deliveryMs: Date.now() - startedAt };
}

function getSendingMode() {
  if (isOAuthConfigured()) return 'oauth2';
  if (isAppPasswordConfigured()) return 'app_password';
  return 'not_configured';
}

module.exports = {
  getAuthUrl,
  handleOAuthCallback,
  sendEmail,
  getSendingMode,
  isOAuthConfigured,
  isAppPasswordConfigured,
};
