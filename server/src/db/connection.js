// ============================================
// Database Connection
//
// Responsible for opening the single shared SQLite connection used
// by every repository, and running the schema migration on boot.
//
// Uses Node's built-in `node:sqlite` module (stable enough as of
// Node 22+) rather than `better-sqlite3`. This is a deliberate
// choice: better-sqlite3 is a native addon that must be compiled
// per platform/Node version via node-gyp, which is exactly the kind
// of "works on my machine" install failure this project should
// avoid for a downloadable desktop-first app. node:sqlite ships
// inside Node itself, so `npm install` never needs a C++ toolchain.
//
// Future improvements:
// - Swap for a `pg` Pool when migrating to PostgreSQL — every
//   repository consumes this same exported `db` shape, so the
//   migration surface is isolated to this file + schema.js
// - Revisit if node:sqlite graduates out of "experimental" and its
//   API changes; pin the Node engines range in package.json accordingly
// - Connection pooling once concurrent write load justifies it
// ============================================

const path = require('path');
const fs = require('fs');
const { DatabaseSync } = require('node:sqlite');
const { migrate } = require('./schema');

const DATABASE_PATH = process.env.DATABASE_PATH || '../database/jobsender.db';
const resolvedPath = path.resolve(__dirname, '../../', DATABASE_PATH);

// Ensure the database directory exists before opening the file
fs.mkdirSync(path.dirname(resolvedPath), { recursive: true });

const db = new DatabaseSync(resolvedPath);
db.exec('PRAGMA journal_mode = WAL');
db.exec('PRAGMA foreign_keys = ON');

migrate(db);

module.exports = db;
