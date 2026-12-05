/**
 * Seed reading list: save 15 articles for reader A.
 * Uses the seeded articles from seed.js.
 * Returns the list of saved slugs.
 */
const { saveArticle, getReadingList } = require('./http');

async function seedReadingList(readerA, articles) {
  // Save 15 articles for reader A (more than 10 for paging tests)
  const savedSlugs = articles.slice(0, 15).map(a => a.slug);

  for (const slug of savedSlugs) {
    await saveArticle(readerA.token, slug);
  }

  // Verify the list
  const { data } = await getReadingList(readerA.token);
  if (data.articlesCount !== 15) {
    throw new Error(`Expected 15 articles in reading list, got ${data.articlesCount}`);
  }

  return savedSlugs;
}

module.exports = { seedReadingList };
