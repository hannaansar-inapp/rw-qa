/**
 * RS-004: Anonymous
 * WHEN anonymous (no token) calls reading-list endpoints
 * THEN each returns 401
 *
 * Requirement: SEC-002
 */
const { client } = require('../fixtures/http');

describe('RS-004: Anonymous', () => {
  it('RS-004: GET reading-list without token returns 401', async () => {
    const { status } = await client.get('/api/articles/reading-list');
    expect(status).toBe(401);
  });

  it('RS-004: POST save without token returns 401', async () => {
    const { status } = await client.post('/api/articles/test-slug/reading-list', {});
    expect(status).toBe(401);
  });

  it('RS-004: DELETE unsave without token returns 401', async () => {
    const { status } = await client.delete('/api/articles/test-slug/reading-list');
    expect(status).toBe(401);
  });
});
