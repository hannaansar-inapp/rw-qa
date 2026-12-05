/**
 * Fixture index — re-exports all seeding and cleanup functions.
 */
const seed = require('./seed');
const seedReadingList = require('./seed-reading-list');
const seedPerformance = require('./seed-performance');
const cleanup = require('./cleanup');

module.exports = {
  ...seed,
  ...seedReadingList,
  ...seedPerformance,
  ...cleanup
};
