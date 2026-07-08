// ============================================
// Companies Routes
//
// Responsible for CRUD + search/filter on the `companies` table.
//
// Future improvements:
// - Bulk import from CSV
// - Full CRM: contact person, deal-stage pipeline view
// ============================================

const express = require('express');
const asyncHandler = require('../utils/asyncHandler');
const companyRepository = require('../db/repositories/companyRepository');

const router = express.Router();

router.get('/', asyncHandler(async (req, res) => {
  const { search, status } = req.query;
  res.json(companyRepository.findAll({ search, status }));
}));

router.post('/', asyncHandler(async (req, res) => {
  const { name, email, website, notes, category, status } = req.body;
  if (!name || !email) return res.status(400).json({ error: { message: 'name and email are required' } });
  res.status(201).json(companyRepository.create({ name, email, website, notes, category, status }));
}));

router.put('/:id', asyncHandler(async (req, res) => {
  const { name, email, website, notes, category, status } = req.body;
  res.json(companyRepository.update(req.params.id, { name, email, website, notes, category, status }));
}));

router.delete('/:id', asyncHandler(async (req, res) => {
  companyRepository.remove(req.params.id);
  res.status(204).end();
}));

module.exports = router;
