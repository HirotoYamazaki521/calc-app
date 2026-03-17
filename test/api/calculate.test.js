const request = require('supertest');
const app = require('../../src/server');

describe('POST /api/calculate', () => {
  it('adds two numbers', async () => {
    const res = await request(app)
      .post('/api/calculate')
      .send({ a: 3, b: 4, operator: '+' });
    expect(res.status).toBe(200);
    expect(res.body.result).toBe(7);
  });

  it('subtracts two numbers', async () => {
    const res = await request(app)
      .post('/api/calculate')
      .send({ a: 10, b: 3, operator: '-' });
    expect(res.status).toBe(200);
    expect(res.body.result).toBe(7);
  });

  it('multiplies two numbers', async () => {
    const res = await request(app)
      .post('/api/calculate')
      .send({ a: 4, b: 5, operator: '*' });
    expect(res.status).toBe(200);
    expect(res.body.result).toBe(20);
  });

  it('divides two numbers', async () => {
    const res = await request(app)
      .post('/api/calculate')
      .send({ a: 10, b: 2, operator: '/' });
    expect(res.status).toBe(200);
    expect(res.body.result).toBe(5);
  });

  it('raises to a power', async () => {
    const res = await request(app)
      .post('/api/calculate')
      .send({ a: 2, b: 8, operator: '**' });
    expect(res.status).toBe(200);
    expect(res.body.result).toBe(256);
  });

  it('returns 400 on division by zero', async () => {
    const res = await request(app)
      .post('/api/calculate')
      .send({ a: 5, b: 0, operator: '/' });
    expect(res.status).toBe(400);
    expect(res.body.error).toBe('Division by zero');
  });

  it('returns 400 on invalid operator', async () => {
    const res = await request(app)
      .post('/api/calculate')
      .send({ a: 1, b: 2, operator: '%' });
    expect(res.status).toBe(400);
    expect(res.body.error).toMatch(/Invalid operator/);
  });

  it('returns 400 on non-numeric input', async () => {
    const res = await request(app)
      .post('/api/calculate')
      .send({ a: 'hello', b: 2, operator: '+' });
    expect(res.status).toBe(400);
    expect(res.body.error).toMatch(/Invalid value/);
  });

  it('returns 400 on missing fields', async () => {
    const res = await request(app)
      .post('/api/calculate')
      .send({ a: 1, operator: '+' });
    expect(res.status).toBe(400);
    expect(res.body.error).toMatch(/Invalid value/);
  });
});
