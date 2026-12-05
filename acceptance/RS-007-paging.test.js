/**
 * RS-007: Paging
 * WHEN reader A has more than 10 saves
 * THEN the list pages correctly and articlesCount is right
 *
 * Requirement: FR-007
 */
const { seed, seedReadingList, cleanup } = require('../fixtures');
const { getReadingList } = require('../fixtures/http');

describe('RS-007: Paging', () => {
  let readerA, articles;

  beforeAll(async () => {
    const seeded = await seed();
    readerA = seeded.readerA;
    articles = seeded.articles;
    await seedReadingList(readerA, articles);
  });

  afterAll(async () => {
    await cleanup(readerA.token, articles);
  });

  it('RS-007: first page returns correct count and articlesCount is total', async () => {
    const { data } = await getReadingList(readerA.token, 10, 0);

    // Should return 10 articles on the first page
    expect(data.articles).toHaveLength(10);
    // Total count should be 15
    expect(data.articlesCount).toBe(15);
  });

  it('RS-007: second page returns remaining articles', async () => {
    const { data } = await getReadingList(readerA.token, 10, 10);

    // Should return the remaining 5 articles
    expect(data.articles).toHaveLength(5);
    expect(data.articlesCount).toBe(15);
  });

  it('RS-007: out-of-range offset returns empty list', async () => {
    const { data } = await getReadingList(readerA.token, 10, 100);

    expect(data.articles).toEqual([]);
    expect(data.articlesCount).toBe(15);
  });
});
