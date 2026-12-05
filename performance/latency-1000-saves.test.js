/**
 * NFR-PERF-001: Latency at 1,000 saves
 * WHEN a reader with 1,000 saves performs add, remove and list-of-10
 * THEN p95 latency is measured and reported against the < 300 ms target
 *
 * Requirement: NFR-PERF-001
 */
const { seedPerformance, cleanup } = require('../fixtures');
const { saveArticle, unsaveArticle, getReadingList, getArticle, listArticles } = require('../fixtures/http');

describe('NFR-PERF-001: Latency at 1,000 saves', () => {
  let perfReader, perfArticles;

  beforeAll(async () => {
    console.log('Seeding 1,000 saves for performance test...');
    ({ perfReader, perfArticles } = await seedPerformance());
    console.log('Seeding complete.');
  }, 120000); // Allow 2 minutes for seeding

  afterAll(async () => {
    await cleanup(perfReader.token, perfArticles);
  }, 120000); // Allow 2 minutes for cleanup of 1000+ articles

  it('NFR-PERF-001: p95 latency for list-of-10', async () => {
    const latencies = [];
    const iterations = 100;

    for (let i = 0; i < iterations; i++) {
      const start = Date.now();
      await getReadingList(perfReader.token, 10, 0);
      const end = Date.now();
      latencies.push(end - start);
    }

    // Calculate p95
    const sorted = latencies.sort((a, b) => a - b);
    const p95Index = Math.floor(sorted.length * 0.95);
    const p95 = sorted[p95Index];

    console.log(`\nNFR-PERF-001: List of 10 (1,000 saves)`);
    console.log(`  p95 latency: ${p95} ms`);
    console.log(`  target: < 300 ms`);
    console.log(`  measured: ${p95} ms (pass/fail: ${p95 < 300 ? 'PASS' : 'FAIL'})`);
    console.log(`  iterations: ${iterations}\n`);

    // Report but do not assert pass/fail for unapproved tolerance
    // The report is informational
    expect(latencies).toHaveLength(iterations);
  }, 60000);

  it('NFR-PERF-001: p95 latency for add', async () => {
    const latencies = [];
    const iterations = 50;
    const unsavedArticles = perfArticles.slice(950); // Articles not yet saved

    for (let i = 0; i < iterations && i < unsavedArticles.length; i++) {
      const start = Date.now();
      await saveArticle(perfReader.token, unsavedArticles[i].slug);
      const end = Date.now();
      latencies.push(end - start);
    }

    // Calculate p95
    const sorted = latencies.sort((a, b) => a - b);
    const p95Index = Math.floor(sorted.length * 0.95);
    const p95 = sorted[p95Index] || 0;

    console.log(`\nNFR-PERF-001: Add (1,000 saves)`);
    console.log(`  p95 latency: ${p95} ms`);
    console.log(`  target: < 300 ms`);
    console.log(`  measured: ${p95} ms (pass/fail: ${p95 < 300 ? 'PASS' : 'FAIL'})`);
    console.log(`  iterations: ${latencies.length}\n`);

    expect(latencies.length).toBeGreaterThan(0);
  }, 60000);

  it('NFR-PERF-001: p95 latency for remove', async () => {
    const latencies = [];
    const iterations = 50;

    for (let i = 0; i < iterations; i++) {
      const article = perfArticles[i];
      const start = Date.now();
      await unsaveArticle(perfReader.token, article.slug);
      const end = Date.now();
      latencies.push(end - start);
    }

    // Calculate p95
    const sorted = latencies.sort((a, b) => a - b);
    const p95Index = Math.floor(sorted.length * 0.95);
    const p95 = sorted[p95Index];

    console.log(`\nNFR-PERF-001: Remove (1,000 saves)`);
    console.log(`  p95 latency: ${p95} ms`);
    console.log(`  target: < 300 ms`);
    console.log(`  measured: ${p95} ms (pass/fail: ${p95 < 300 ? 'PASS' : 'FAIL'})`);
    console.log(`  iterations: ${iterations}\n`);

    expect(latencies).toHaveLength(iterations);
  }, 60000);
});
