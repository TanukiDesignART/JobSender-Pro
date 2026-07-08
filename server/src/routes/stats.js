// ============================================
// Stats Routes
//
// Responsible for exposing the aggregate numbers computed by
// statsService to the Dashboard and Statistics pages.
// ============================================

const express = require('express');
const asyncHandler = require('../utils/asyncHandler');
const statsService = require('../services/statsService');

const router = express.Router();

router.get('/dashboard', asyncHandler(async (_req, res) => {
  res.json(statsService.getDashboardSummary());
}));

router.get('/overview', asyncHandler(async (_req, res) => {
  res.json(statsService.getStatisticsOverview());
}));

module.exports = router;
