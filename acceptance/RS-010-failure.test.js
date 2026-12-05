/**
 * RS-010: Failure
 * WHEN an add fails (e.g., duplicate, missing article)
 * THEN the response is an error and the article is not marked saved
 *
 * Requirement: FR-010
 */
const { seed, seedReadingList, cleanup } = require('../fixtures');
const { saveArticle, getReadingList } = require('../fixtures/http');

describe('RS-010: Failure', () => {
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

  it('RS-010: saving a missing article returns 404', async () => {
    const { status } = await saveArticle(readerA.token, 'non-existent-article-slug');
    expect(status).toBe(404);
  });

  it('RS-010: duplicate save returns 200 (idempotent) with no extra entry', async () => {
    const slug = articles[0].slug;
    const beforeCount = (await getReadingList(readerA.token)).data.articlesCount;

    // Save the same article again
    const { status } = await saveArticle(readerA.token, slug);
    expect(status).toBe(200);

    // Count should be unchanged
    const afterCount = (await getReadingList(readerA.token)).data.articlesCount;
    expect(afterCount).toBe(beforeCount);
  });
});
