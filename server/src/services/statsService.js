// ============================================
// Stats Service
//
// Responsible for turning raw history rows into the aggregate
// numbers the Dashboard and Statistics pages display. Keeping this
// logic out of the route handlers means both pages can share it.
//
// Future improvements:
// - Cache aggregates and invalidate on new history rows instead of
//   recomputing on every request
// - Response-rate / interview-rate metrics once companies.status is
//   used consistently by the user
// ============================================

const historyRepository = require('../db/repositories/historyRepository');
const companyRepository = require('../db/repositories/companyRepository');

function startOfTodayIso() {
  const d = new Date();
  d.setHours(0, 0, 0, 0);
  return d.toISOString();
}

function daysAgoIso(days) {
  const d = new Date();
  d.setDate(d.getDate() - days);
  return d.toISOString();
}

function getDashboardSummary() {
  const today = historyRepository.countSince(startOfTodayIso());
  const week = historyRepository.countSince(daysAgoIso(7));
  const month = historyRepository.countSince(daysAgoIso(30));
  const total = historyRepository.countAll();
  const uniqueCompanies = historyRepository.countUniqueCompanies();
  const recent = historyRepository.findAll({ limit: 8 });

  return { today, week, month, total, uniqueCompanies, recent };
}

function getStatisticsOverview() {
  const daily = historyRepository.dailyCountsForRange(30);
  const companiesByStatus = companyRepository.findAll();
  const statusCounts = companiesByStatus.reduce((acc, c) => {
    acc[c.status] = (acc[c.status] || 0) + 1;
    return acc;
  }, {});

  return {
    dailySeries: daily,
    statusCounts,
    totals: {
      total: historyRepository.countAll(),
      uniqueCompanies: historyRepository.countUniqueCompanies(),
    },
  };
}

module.exports = { getDashboardSummary, getStatisticsOverview };
