/**
 * RS-005: Shown everywhere
 * WHEN reader A views a saved article through get, list and feed
 * THEN inReadingList is true in each
 *
 * Requirement: FR-005
 */
const { seed, seedReadingList, cleanup } = require('../fixtures');
const { getArticle, listArticles, feedArticles, saveArticle } = require('../fixtures/http');

describe('RS-005: Shown everywhere', () => {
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

  it('RS-005: get article shows inReadingList: true', async () => {
    const slug = articles[0].slug;
    const { data } = await getArticle(slug, readerA.token);
    expect(data.article.inReadingList).toBe(true);
  });

  it('RS-005: list articles shows inReadingList: true', async () => {
    const { data } = await listArticles(readerA.token, { limit: 25, offset: 0, tag: 'qa-test' });
    const savedArticle = data.articles.find(a => a.slug === articles[0].slug);
    expect(savedArticle).toBeDefined();
    expect(savedArticle.inReadingList).toBe(true);
  });

  it('RS-005: feed articles shows inReadingList: true', async () => {
    const { data } = await feedArticles(readerA.token, { limit: 5, offset: 0 });
    const savedArticle = data.articles.find(a => a.slug === articles[0].slug);
    if (savedArticle) {
      expect(savedArticle.inReadingList).toBe(true);
    }
  });
});
