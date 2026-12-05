/**
 * RS-001: Save and list
 * WHEN reader A saves two articles
 * THEN both appear in A's list with the later save first
 *
 * Requirement: FR-001, FR-002
 */
const { seed, seedReadingList, cleanup } = require('../fixtures');
const { saveArticle, getReadingList } = require('../fixtures/http');

describe('RS-001: Save and list', () => {
  let readerA, articles, savedSlugs;

  beforeAll(async () => {
    const seeded = await seed();
    readerA = seeded.readerA;
    articles = seeded.articles;
    savedSlugs = await seedReadingList(readerA, articles);
  });

  afterAll(async () => {
    await cleanup(readerA.token, articles);
  });

  it('RS-001: both saved articles appear in the list with later save first', async () => {
    const { data } = await getReadingList(readerA.token);

    // The most recently saved articles should be in the first page
    expect(data.articles).toBeDefined();
    expect(data.articlesCount).toBeGreaterThan(1);

    // Use the two most recently saved articles (last two in savedSlugs array)
    // These are the most recent saves so they appear on the first page
    const recentSlugs = savedSlugs.slice(-2);
    expect(data.articles.map(a => a.slug)).toContain(recentSlugs[0]);
    expect(data.articles.map(a => a.slug)).toContain(recentSlugs[1]);

    // Articles are ordered by save time descending (later saves first)
    // The last saved article should appear before the second-to-last saved
    const idx0 = data.articles.findIndex(a => a.slug === recentSlugs[0]);
    const idx1 = data.articles.findIndex(a => a.slug === recentSlugs[1]);
    expect(idx0).toBeGreaterThan(idx1);
  });
});
