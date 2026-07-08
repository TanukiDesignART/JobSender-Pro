// ============================================
// Templates Routes
//
// Responsible for CRUD + duplicate on the `templates` table.
//
// Future improvements:
// - {{variable}} placeholder validation before save
// - AI-generated draft endpoint (POST /templates/generate)
// ============================================

const express = require('express');
const asyncHandler = require('../utils/asyncHandler');
const templateRepository = require('../db/repositories/templateRepository');

const router = express.Router();

router.get('/', asyncHandler(async (_req, res) => {
  res.json(templateRepository.findAll());
}));

router.get('/default-profiles', asyncHandler(async (_req, res) => {
  res.json(templateRepository.findDefaultProfiles());
}));

router.get('/:id', asyncHandler(async (req, res) => {
  const template = templateRepository.findById(req.params.id);
  if (!template) return res.status(404).json({ error: { message: 'Template not found' } });
  res.json(template);
}));

router.post('/', asyncHandler(async (req, res) => {
  const { name, subject, htmlBody, category, resumeId } = req.body;
  if (!name || !subject || !htmlBody) {
    return res.status(400).json({ error: { message: 'name, subject, and htmlBody are required' } });
  }
  const template = templateRepository.create({ name, subject, htmlBody, category, resumeId });
  res.status(201).json(template);
}));

router.put('/:id', asyncHandler(async (req, res) => {
  const { name, subject, htmlBody, category, resumeId } = req.body;
  const template = templateRepository.update(req.params.id, { name, subject, htmlBody, category, resumeId });
  res.json(template);
}));

router.post('/:id/duplicate', asyncHandler(async (req, res) => {
  const copy = templateRepository.duplicate(req.params.id);
  if (!copy) return res.status(404).json({ error: { message: 'Template not found' } });
  res.status(201).json(copy);
}));

router.delete('/:id', asyncHandler(async (req, res) => {
  templateRepository.remove(req.params.id);
  res.status(204).end();
}));

module.exports = router;
