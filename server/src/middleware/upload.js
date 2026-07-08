// ============================================
// Upload Middleware
//
// Responsible for accepting resume uploads (PDF / DOCX only) via
// Multer, storing them under server/uploads/resumes with a collision-
// safe file name.
//
// Future improvements:
// - Stream large files to cloud storage (S3) instead of local disk
// - Virus scanning hook before a file is accepted
// ============================================

const path = require('path');
const fs = require('fs');
const multer = require('multer');

const UPLOAD_DIR = path.resolve(__dirname, '../../uploads/resumes');
fs.mkdirSync(UPLOAD_DIR, { recursive: true });

const ALLOWED_MIME_TYPES = new Set([
  'application/pdf',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document', // .docx
]);

const storage = multer.diskStorage({
  destination: (_req, _file, cb) => cb(null, UPLOAD_DIR),
  filename: (_req, file, cb) => {
    const unique = `${Date.now()}-${Math.round(Math.random() * 1e9)}`;
    const ext = path.extname(file.originalname);
    cb(null, `${unique}${ext}`);
  },
});

const fileFilter = (_req, file, cb) => {
  if (!ALLOWED_MIME_TYPES.has(file.mimetype)) {
    return cb(new Error('Only PDF and DOCX resumes are supported.'));
  }
  cb(null, true);
};

const maxSizeBytes = Number(process.env.MAX_UPLOAD_MB || 10) * 1024 * 1024;

const upload = multer({ storage, fileFilter, limits: { fileSize: maxSizeBytes } });

module.exports = { upload, UPLOAD_DIR };
