/**
 * RS-002: Privacy
 * WHEN reader B is signed in on the same site
 * THEN B sees none of A's saved articles
 *
 * Requirement: SEC-001, NFR-PRIV-001
 */
const { seed, seedReadingList, cleanup } = require('../fixtures');
const { getReadingList } = require('../fixtures/http');

describe('RS-002: Privacy', () => {
  let readerA, readerB, articles;

  beforeAll(async () => {
    const seeded = await seed();
    readerA = seeded.readerA;
    readerB = seeded.readerB;
    articles = seeded.articles;
    // Save 15 articles for reader A
    await seedReadingList(readerA, articles);
  });

  afterAll(async () => {
    await cleanup(readerA.token, articles);
  });

  it("RS-002: reader B sees none of reader A's saved articles", async () => {
    const { data: listB } = await getReadingList(readerB.token);

    // Reader B should have an empty list (or only their own saves)
    // Since reader B hasn't saved anything, their list should be empty
    expect(listB.articles).toEqual([]);
    expect(listB.articlesCount).toBe(0);
  });
});
