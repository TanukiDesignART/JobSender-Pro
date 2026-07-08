// ============================================
// Resumes Routes
//
// Responsible for upload, replace, rename, delete, and download of
// resume files, backed by Multer for the multipart handling.
//
// Future improvements:
// - Return a generated preview thumbnail alongside the raw file
// - Track which templates reference a resume before allowing delete
// ============================================

const express = require('express');
const path = require('path');
const fs = require('fs');
const asyncHandler = require('../utils/asyncHandler');
const { upload, UPLOAD_DIR } = require('../middleware/upload');
const resumeRepository = require('../db/repositories/resumeRepository');

const router = express.Router();

router.get('/', asyncHandler(async (_req, res) => {
  res.json(resumeRepository.findAll());
}));

router.post('/', upload.single('file'), asyncHandler(async (req, res) => {
  if (!req.file) return res.status(400).json({ error: { message: 'A resume file is required' } });
  const resume = resumeRepository.create({
    name: req.body.name || req.file.originalname,
    fileName: req.file.originalname,
    filePath: req.file.filename,
    mimeType: req.file.mimetype,
    sizeBytes: req.file.size,
    category: req.body.category,
  });
  res.status(201).json(resume);
}));

router.put('/:id/file', upload.single('file'), asyncHandler(async (req, res) => {
  const existing = resumeRepository.findById(req.params.id);
  if (!existing) return res.status(404).json({ error: { message: 'Resume not found' } });
  if (!req.file) return res.status(400).json({ error: { message: 'A replacement file is required' } });

  // Remove the old physical file before pointing at the new one
  const oldPath = path.join(UPLOAD_DIR, existing.file_path);
  if (fs.existsSync(oldPath)) fs.unlinkSync(oldPath);

  const updated = resumeRepository.replaceFile(req.params.id, {
    fileName: req.file.originalname,
    filePath: req.file.filename,
    mimeType: req.file.mimetype,
    sizeBytes: req.file.size,
  });
  res.json(updated);
}));

router.put('/:id', asyncHandler(async (req, res) => {
  const updated = resumeRepository.rename(req.params.id, req.body.name);
  res.json(updated);
}));

router.get('/:id/download', asyncHandler(async (req, res) => {
  const resume = resumeRepository.findById(req.params.id);
  if (!resume) return res.status(404).json({ error: { message: 'Resume not found' } });
  res.download(path.join(UPLOAD_DIR, resume.file_path), resume.file_name);
}));

router.delete('/:id', asyncHandler(async (req, res) => {
  const resume = resumeRepository.findById(req.params.id);
  if (resume) {
    const filePath = path.join(UPLOAD_DIR, resume.file_path);
    if (fs.existsSync(filePath)) fs.unlinkSync(filePath);
  }
  resumeRepository.remove(req.params.id);
  res.status(204).end();
}));

module.exports = router;
