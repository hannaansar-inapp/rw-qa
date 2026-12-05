/**
 * Seed performance data: create a reader with 1,000 saves.
 * Creates a performance reader and 1,000 articles, then saves all 1,000.
 * This takes ~20-30 seconds sequentially.
 * Returns { perfReader: { email, token }, perfArticles: [...] }.
 */
const { createUser, createArticle, saveArticle, getReadingList } = require('./http');

// Unique run identifier to avoid conflicts across test runs
const RUN_ID = `prf${Date.now()}`;

async function seedPerformance() {
  // Create a performance reader with unique email
  const perfReader = await createUser(
    `qa-perf-${RUN_ID}@realworld.io`,
    `qa-perf-${RUN_ID}`,
    'password123'
  );

  // Create 1,000 articles
  const perfArticles = [];
  for (let i = 0; i < 1000; i++) {
    const slug = `qa-perf-${RUN_ID}-article-${i}`;
    const article = await createArticle(
      perfReader.token,
      `Performance Article ${RUN_ID} ${i}`,
      slug,
      `Description for performance article ${i}`,
      `Body content for performance article ${i}`,
      ['perf-test']
    );
    perfArticles.push(article);
  }

  // Save all 1,000 articles
  for (const article of perfArticles) {
    await saveArticle(perfReader.token, article.slug);
  }

  // Verify the count
  const { data } = await getReadingList(perfReader.token);
  if (data.articlesCount !== 1000) {
    throw new Error(`Expected 1000 articles in performance reading list, got ${data.articlesCount}`);
  }

  return { perfReader, perfArticles };
}

module.exports = { seedPerformance, RUN_ID };
