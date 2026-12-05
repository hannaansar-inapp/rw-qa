/**
 * SEC-001/SEC-002: Cross-reader access control
 * WHEN reader B calls add, remove or list with A's identifiers or no identifiers
 * THEN B can never read or change A's list
 *
 * Requirement: SEC-001, SEC-002
 */
const { seed, seedReadingList, cleanup } = require('../fixtures');
const { saveArticle, unsaveArticle, getReadingList, client } = require('../fixtures/http');

describe('SEC: Cross-reader access control', () => {
  let readerA, readerB, articles;

  beforeAll(async () => {
    const seeded = await seed();
    readerA = seeded.readerA;
    readerB = seeded.readerB;
    articles = seeded.articles;
    await seedReadingList(readerA, articles);
  });

  afterAll(async () => {
    await cleanup(readerA.token, articles);
  });

  it("SEC-001: reader B cannot see reader A's saved articles", async () => {
    const { data } = await getReadingList(readerB.token);
    expect(data.articles).toEqual([]);
    expect(data.articlesCount).toBe(0);
  });

  it('SEC-001: reader B cannot save articles on behalf of reader A', async () => {
    const slug = articles[15].slug; // Not yet saved by either

    // Reader B saves the article
    await saveArticle(readerB.token, slug);

    // Reader A's list should be unchanged
    const { data: listA } = await getReadingList(readerA.token, 20);
    expect(listA.articlesCount).toBe(15); // Original 15, no additions from B
  });

  it("SEC-001: reader B cannot remove articles from reader A's list", async () => {
    const slug = articles[0].slug; // Saved by A
    const beforeCount = (await getReadingList(readerA.token, 20)).data.articlesCount;

    // Reader B tries to unsave A's article
    await unsaveArticle(readerB.token, slug);

    // Reader A's list should still have the article
    const { data: listA } = await getReadingList(readerA.token, 20);
    expect(listA.articlesCount).toBe(beforeCount);
    expect(listA.articles.some(a => a.slug === slug)).toBe(true);
  });

  it('SEC-002: unauthenticated access to reading-list returns 401', async () => {
    const { status } = await client.get('/api/articles/reading-list');
    expect(status).toBe(401);
  });
});
