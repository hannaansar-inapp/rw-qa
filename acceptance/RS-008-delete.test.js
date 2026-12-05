/**
 * RS-008: Delete
 * WHEN a saved article is deleted
 * THEN it is removed from A's list with no error
 *
 * Requirement: FR-008
 */
const { seed, seedReadingList, cleanup } = require('../fixtures');
const { getReadingList, deleteArticle } = require('../fixtures/http');

describe('RS-008: Delete', () => {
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

  it('RS-008: deleted article is removed from the reading list', async () => {
    const slug = articles[0].slug;

    // Verify the article is in the list (use limit 20 to get all 15 saved articles)
    const before = await getReadingList(readerA.token, 20);
    const beforeCount = before.data.articlesCount;
    expect(before.data.articles.some(a => a.slug === slug)).toBe(true);

    // Delete the article
    const { status } = await deleteArticle(readerA.token, slug);
    expect(status).toBe(204);

    // Verify the article is no longer in the list
    const after = await getReadingList(readerA.token, 20);
    expect(after.data.articlesCount).toBe(beforeCount - 1);
    const slugs = after.data.articles.map(a => a.slug);
    expect(slugs).not.toContain(slug);
  });
});
