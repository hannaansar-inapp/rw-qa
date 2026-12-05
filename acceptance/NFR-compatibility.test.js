/**
 * NFR-COMPAT-001: Compatibility
 * WHEN existing article responses are compared with inReadingList stripped
 * THEN every other field is unchanged
 *
 * Requirement: NFR-COMPAT-001
 */
const { seed, seedReadingList, cleanup } = require('../fixtures');
const { getArticle, listArticles } = require('../fixtures/http');

describe('NFR-COMPAT-001: Compatibility', () => {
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

  it('get article response has only inReadingList as new field', async () => {
    const { data } = await getArticle(articles[0].slug, readerA.token);
    const article = data.article;

    // Expected fields from original contract
    const expectedFields = ['slug', 'title', 'description', 'body', 'tagList',
      'createdAt', 'updatedAt', 'favoritesCount', 'favorited', 'author', 'inReadingList'];

    // Only inReadingList should be the new field; all others are original
    const fields = Object.keys(article);
    for (const field of fields) {
      if (field !== 'inReadingList') {
        expect(expectedFields).toContain(field);
      }
    }

    // inReadingList must be present
    expect('inReadingList' in article).toBe(true);
  });

  it('list articles response has only inReadingList as new field per article', async () => {
    const { data } = await listArticles(readerA.token, { limit: 5, offset: 0 });
    const expectedFields = ['slug', 'title', 'description', 'body', 'tagList',
      'createdAt', 'updatedAt', 'favoritesCount', 'favorited', 'author', 'inReadingList'];

    for (const article of data.articles) {
      const fields = Object.keys(article);
      for (const field of fields) {
        if (field !== 'inReadingList') {
          expect(expectedFields).toContain(field);
        }
      }
    }
  });
});
