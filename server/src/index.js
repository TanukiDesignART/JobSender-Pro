// ============================================
// Server Entry Point
//
// Responsible only for loading environment variables and binding
// the Express app (app.js) to a port. Business logic never lives
// in this file.
// ============================================

require('dotenv').config();
const app = require('./app');

const PORT = process.env.PORT || 4000;

app.listen(PORT, () => {
  console.log(`JobSender Pro API listening on http://localhost:${PORT}`);
});
