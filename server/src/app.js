// ============================================
// Express App
//
// Responsible for wiring middleware and mounting every route module.
// Kept separate from index.js so it can be imported directly in
// tests without binding to a port.
//
// Future improvements:
// - Rate limiting (express-rate-limit) on /api/email/send
// - Helmet for security headers
// ============================================

const express = require('express');
const cors = require('cors');
const path = require('path');
const errorHandler = require('./middleware/errorHandler');

const templatesRouter = require('./routes/templates');
const resumesRouter = require('./routes/resumes');
const companiesRouter = require('./routes/companies');
const historyRouter = require('./routes/history');
const emailRouter = require('./routes/email');
const authRouter = require('./routes/auth');
const statsRouter = require('./routes/stats');
const settingsRouter = require('./routes/settings');

const { seedDefaultProfiles } = require('./db/seed');

seedDefaultProfiles();

const app = express();

app.use(cors({ origin: process.env.CLIENT_URL || 'http://localhost:5173' }));
app.use(express.json({ limit: '2mb' }));

app.get('/api/health', (_req, res) => res.json({ ok: true }));

app.use('/api/templates', templatesRouter);
app.use('/api/resumes', resumesRouter);
app.use('/api/companies', companiesRouter);
app.use('/api/history', historyRouter);
app.use('/api/email', emailRouter);
app.use('/api/auth', authRouter);
app.use('/api/stats', statsRouter);
app.use('/api/settings', settingsRouter);

// Serve the built frontend in production as a single-process deploy
if (process.env.NODE_ENV === 'production') {
  const clientDist = path.resolve(__dirname, '../../client/dist');
  app.use(express.static(clientDist));
  app.get('*', (_req, res) => res.sendFile(path.join(clientDist, 'index.html')));
}

app.use(errorHandler);

module.exports = app;
