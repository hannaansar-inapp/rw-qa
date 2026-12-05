/**
 * RS-006: No favourites effect
 * WHEN reader A saves an article
 * THEN favoritesCount, favorited and the profile are unchanged
 *
 * Requirement: NFR-PRIV-001
 */
const { seed, seedReadingList, cleanup } = require('../fixtures');
const { getArticle, getProfile } = require('../fixtures/http');

describe('RS-006: No favourites effect', () => {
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

  it('RS-006: saving does not change favoritesCount or favorited', async () => {
    const slug = articles[0].slug;

    // Get article before save (as reader B)
    const before = await getArticle(slug, readerB.token);
    const favCountBefore = before.data.article.favoritesCount;
    const favoritedBefore = before.data.article.favorited;

    // Reader A saves the article
    await seedReadingList(readerA, articles);

    // Get article after save (as reader B)
    const after = await getArticle(slug, readerB.token);
    const favCountAfter = after.data.article.favoritesCount;
    const favoritedAfter = after.data.article.favorited;

    // Favourites should be unchanged
    expect(favCountAfter).toBe(favCountBefore);
    expect(favoritedAfter).toBe(favoritedBefore);
  });

  it('RS-006: saving does not change the profile', async () => {
    const before = await getProfile(readerA.username, readerB.token);
    await seedReadingList(readerA, articles);
    const after = await getProfile(readerA.username, readerB.token);

    // Profile fields should be unchanged
    expect(after.data.profile).toEqual(before.data.profile);
  });
});
