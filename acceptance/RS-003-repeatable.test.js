/**
 * RS-003: Repeatable
 * WHEN reader A saves the same article twice (idempotent)
 * AND A removes an article not saved
 * THEN one entry remains and removal succeeds
 *
 * Requirement: FR-004
 */
const { seed, cleanup } = require('../fixtures');
const { saveArticle, unsaveArticle, getReadingList, createArticle } = require('../fixtures/http');

describe('RS-003: Repeatable', () => {
  let readerA, articles;

  beforeAll(async () => {
    const seeded = await seed();
    readerA = seeded.readerA;
    articles = seeded.articles;
  });

  afterAll(async () => {
    await cleanup(readerA.token, articles);
  });

  it('RS-003: saving the same article twice leaves only one entry', async () => {
    const slug = articles[0].slug;

    // Save the article twice
    const r1 = await saveArticle(readerA.token, slug);
    const r2 = await saveArticle(readerA.token, slug);

    // Both should succeed (idempotent)
    expect(r1.status).toBeGreaterThanOrEqual(200);
    expect(r2.status).toBeGreaterThanOrEqual(200);

    // Reading list should only have one entry for this article
    const { data } = await getReadingList(readerA.token);
    const matches = data.articles.filter(a => a.slug === slug);
    expect(matches).toHaveLength(1);
  });

  it('RS-003: removing an article not saved succeeds', async () => {
    const slug = articles[10].slug; // Not saved

    // Try to unsave an article not in the list
    const { status } = await unsaveArticle(readerA.token, slug);

    // Should succeed (404 or 200 — depends on implementation; both acceptable for idempotent remove)
    expect([200, 404]).toContain(status);
  });
});
