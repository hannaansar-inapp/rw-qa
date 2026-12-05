const axios = require('axios');

const BASE_URL = process.env.BASE_URL || 'http://localhost:3000';

const client = axios.create({
  baseURL: BASE_URL,
  timeout: 10000,
  validateStatus: () => true // always resolve; tests assert status themselves
});

/**
 * Create a reader (user) via the public API.
 * Returns { email, token }.
 */
async function createUser(email, username, password) {
  const { data } = await client.post('/api/users', {
    user: { email, username, password }
  });
  return { email, token: data.user.token };
}

/**
 * Create an article via the public API.
 * Requires authentication.
 * Returns the article object.
 */
async function createArticle(token, title, slug, description, body, tagList) {
  const { data } = await client.post('/api/articles', {
    article: { title, slug, description, body, tagList: tagList || [] }
  }, {
    headers: { Authorization: `Token ${token}` }
  });
  return data.article;
}

/**
 * Save an article to the reader's list.
 * POST /api/articles/:slug/reading-list
 * Returns 200 on success with { article }, 404 on missing/invisible article.
 */
async function saveArticle(token, slug) {
  return client.post(`/api/articles/${slug}/reading-list`, {}, {
    headers: { Authorization: `Token ${token}` }
  });
}

/**
 * Unsave an article from the reader's list.
 * DELETE /api/articles/:slug/reading-list
 * Returns 200 on success with { article }, 404 on missing/invisible article.
 */
async function unsaveArticle(token, slug) {
  return client.delete(`/api/articles/${slug}/reading-list`, {
    headers: { Authorization: `Token ${token}` }
  });
}

/**
 * Get the reader's list.
 * GET /api/articles/reading-list
 * Supports limit/offset pagination.
 * Returns { articles: [...], articlesCount: N }.
 */
async function getReadingList(token, limit, offset) {
  const params = {};
  if (limit !== undefined) params.limit = limit;
  if (offset !== undefined) params.offset = offset;
  return client.get('/api/articles/reading-list', {
    headers: { Authorization: `Token ${token}` },
    params
  });
}

/**
 * Get a single article by slug.
 * Returns the article with inReadingList field.
 */
async function getArticle(slug, token) {
  const headers = token ? { Authorization: `Token ${token}` } : {};
  return client.get(`/api/articles/${slug}`, { headers });
}

/**
 * List articles (public feed).
 * Supports limit/offset, tag and author filtering.
 */
async function listArticles(token, params) {
  const headers = token ? { Authorization: `Token ${token}` } : {};
  return client.get('/api/articles', { headers, params: params || {} });
}

/**
 * Feed articles for a user.
 * Supports limit/offset and author filtering.
 */
async function feedArticles(token, params) {
  const headers = token ? { Authorization: `Token ${token}` } : {};
  return client.get('/api/articles/feed', { headers, params: params || {} });
}

/**
 * Get a profile by username.
 * Returns { username, bio, image, following }.
 */
async function getProfile(username, token) {
  const headers = token ? { Authorization: `Token ${token}` } : {};
  return client.get(`/api/profiles/${username}`, { headers });
}

/**
 * Delete an article (by its author).
 */
async function deleteArticle(token, slug) {
  return client.delete(`/api/articles/${slug}`, {
    headers: { Authorization: `Token ${token}` }
  });
}

module.exports = {
  BASE_URL,
  client,
  createUser,
  createArticle,
  saveArticle,
  unsaveArticle,
  getReadingList,
  getArticle,
  listArticles,
  feedArticles,
  getProfile,
  deleteArticle
};
