/**
 * RS-009: Empty
 * WHEN reader A has no saves
 * THEN the list is empty with articlesCount: 0
 *
 * Requirement: FR-009
 */
const { seed, cleanup } = require('../fixtures');
const { getReadingList } = require('../fixtures/http');

describe('RS-009: Empty', () => {
  let readerB, readerAToken, articles;

  beforeAll(async () => {
    const seeded = await seed();
    readerAToken = seeded.readerA.token;
    readerB = seeded.readerB;
    articles = seeded.articles;
  });

  afterAll(async () => {
    await cleanup(readerAToken, articles);
  });

  it('RS-009: empty list returns articles: [] and articlesCount: 0', async () => {
    const { data } = await getReadingList(readerB.token);

    expect(data.articles).toEqual([]);
    expect(data.articlesCount).toBe(0);
  });
});
