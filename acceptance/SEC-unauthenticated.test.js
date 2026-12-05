/**
 * SEC-002: Unauthenticated access
 * WHEN any reading-list endpoint is called without a token
 * THEN each returns 401
 *
 * Requirement: SEC-002
 */
const { client } = require('../fixtures/http');

describe('SEC: Unauthenticated access', () => {
  it('GET reading-list returns 401 without token', async () => {
    const { status } = await client.get('/api/articles/reading-list');
    expect(status).toBe(401);
  });

  it('POST save returns 401 without token', async () => {
    const { status } = await client.post('/api/articles/test-slug/reading-list', {});
    expect(status).toBe(401);
  });

  it('DELETE unsave returns 401 without token', async () => {
    const { status } = await client.delete('/api/articles/test-slug/reading-list');
    expect(status).toBe(401);
  });
});
