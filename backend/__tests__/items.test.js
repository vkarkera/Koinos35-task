const request = require('supertest');
const app = require('../src/index');

describe('GET /api/items', () => {
  it('returns all items', async () => {
    const res = await request(app).get('/api/items').expect(200);
    expect(Array.isArray(res.body)).toBe(true);
    expect(res.body.length).toBeGreaterThan(0);
  });

  it('supports search q param', async () => {
    const res = await request(app).get('/api/items?q=Laptop').expect(200);
    expect(res.body.every(i => /laptop/i.test(i.name))).toBe(true);
  });

  it('supports pagination', async () => {
    const res = await request(app).get('/api/items?limit=2&page=2').expect(200);
    expect(res.body.length).toBeLessThanOrEqual(2);
  });

  it('GET /api/items/:id returns item or 404', async () => {
    const ok = await request(app).get('/api/items/1').expect(200);
    expect(ok.body).toHaveProperty('id', 1);
    await request(app).get('/api/items/999999').expect(404);
  });
});
