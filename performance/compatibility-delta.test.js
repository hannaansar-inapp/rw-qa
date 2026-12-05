/**
 * NFR-PERF-002: Compatibility delta
 * WHEN a reader with zero saves calls GET /articles and /articles/feed
 * THEN the before/after delta is reported
 *
 * Requirement: NFR-PERF-002
 * Note: Does not assert pass/fail — tolerance is unapproved.
 */
const { seed, cleanup } = require('../fixtures');
const { listArticles, feedArticles } = require('../fixtures/http');

describe('NFR-PERF-002: Compatibility delta', () => {
  let readerA, readerB, articles;

  beforeAll(async () => {
    const seeded = await seed();
    readerA = seeded.readerA;
    readerB = seeded.readerB;
    articles = seeded.articles;
  });

  afterAll(async () => {
    await cleanup(readerA.token, articles);
  });

  it('NFR-PERF-002: list articles delta (zero saves)', async () => {
    // Measure list articles with zero saves
    const iterations = 50;
    const latencies = [];

    for (let i = 0; i < iterations; i++) {
      const start = Date.now();
      await listArticles(readerB.token, { limit: 10, offset: 0 });
      const end = Date.now();
      latencies.push(end - start);
    }

    const sorted = latencies.sort((a, b) => a - b);
    const p95Index = Math.floor(sorted.length * 0.95);
    const p95 = sorted[p95Index];

    console.log(`\nNFR-PERF-002: List articles (zero saves)`);
    console.log(`  p95 latency: ${p95} ms`);
    console.log(`  This value should be compared with the 1,000 saves delta from latency-1000-saves.test.js`);
    console.log(`  Tolerance: unapproved (no pass/fail verdict)`);
    console.log(`  iterations: ${iterations}\n`);

    expect(latencies).toHaveLength(iterations);
  }, 30000);

  it('NFR-PERF-002: feed articles delta (zero saves)', async () => {
    // Measure feed articles with zero saves
    const iterations = 50;
    const latencies = [];

    for (let i = 0; i < iterations; i++) {
      const start = Date.now();
      await feedArticles(readerB.token, { limit: 10, offset: 0 });
      const end = Date.now();
      latencies.push(end - start);
    }

    const sorted = latencies.sort((a, b) => a - b);
    const p95Index = Math.floor(sorted.length * 0.95);
    const p95 = sorted[p95Index];

    console.log(`\nNFR-PERF-002: Feed articles (zero saves)`);
    console.log(`  p95 latency: ${p95} ms`);
    console.log(`  This value should be compared with the 1,000 saves delta from latency-1000-saves.test.js`);
    console.log(`  Tolerance: unapproved (no pass/fail verdict)`);
    console.log(`  iterations: ${iterations}\n`);

    expect(latencies).toHaveLength(iterations);
  }, 30000);
});
