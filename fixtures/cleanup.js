/**
 * Cleanup: delete test-created records.
 * Removes all articles created during the test run.
 * Uses the articles array to delete in reverse order (to handle cascades).
 */
const { client, deleteArticle } = require('./http');

/**
 * Delete articles created by the test suite.
 * Any article in the passed array is deleted.
 * This is called in afterAll to ensure cleanup.
 */
async function cleanup(readerToken, articles) {
  if (!articles || articles.length === 0) return;
  // Delete articles in reverse order (to handle save cascades)
  for (let i = articles.length - 1; i >= 0; i--) {
    const slug = articles[i].slug;
    try {
      await deleteArticle(readerToken, slug);
    } catch (err) {
      // 404 is acceptable (already deleted or invisible)
      if (err.response?.status !== 404) {
        throw err;
      }
    }
  }
}

module.exports = { cleanup };
