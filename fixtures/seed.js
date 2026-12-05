/**
 * Seed data: two readers and articles.
 * Creates two readers and 20 articles with unique identifiers per run.
 * Returns { readerA: { email, token }, readerB: { email, token }, articles: [...] }.
 */
const { createUser, createArticle } = require('./http');

// Unique run identifier to avoid conflicts across test runs
const RUN_ID = `r${Date.now()}`;

async function seed() {
  // Create two readers with unique emails
  const readerA = await createUser(
    `qa-test-a-${RUN_ID}@realworld.io`,
    `qa-reader-a-${RUN_ID}`,
    'password123'
  );

  const readerB = await createUser(
    `qa-test-b-${RUN_ID}@realworld.io`,
    `qa-reader-b-${RUN_ID}`,
    'password123'
  );

  // Create 20 articles using reader A
  const articles = [];
  for (let i = 0; i < 20; i++) {
    const slug = `qa-test-${RUN_ID}-article-${i}`;
    const article = await createArticle(
      readerA.token,
      `QA Test Article ${RUN_ID} ${i}`,
      slug,
      `Description for article ${i}`,
      `Body content for article ${i}`,
      ['qa-test']
    );
    articles.push(article);
  }

  return { readerA, readerB, articles };
}

module.exports = { seed, RUN_ID };
