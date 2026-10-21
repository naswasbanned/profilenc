import { describe, expect, it, vi, beforeAll, afterAll } from 'vitest';
import express from 'express';

const calls = [];

vi.mock('../config/db.js', () => ({
  query: vi.fn(async (sql, params) => {
    calls.push({ sql, params });
    return {
      rows: [
        {
          username: 'ada',
          display_name: 'Ada Lovelace',
          avatar_url: null,
          bio: '  First programmer.  ',
          template_slug: 'developer',
          created_at: '2026-01-02T00:00:00.000Z',
          content_data: null,
        },
        {
          username: 'grace',
          display_name: null,
          avatar_url: '/uploads/grace.png',
          bio: null,
          template_slug: 'gamer',
          created_at: '2026-01-03T00:00:00.000Z',
          content_data: {
            tabs: [
              { blocks: [{ type: 'skills', data: {} }] },
              { blocks: [{ type: 'hero', data: { tagline: '  Compiler pioneer.  ' } }] },
            ],
          },
        },
        {
          username: 'broken',
          display_name: 'Broken JSON',
          avatar_url: null,
          bio: null,
          template_slug: null,
          created_at: '2026-01-01T00:00:00.000Z',
          content_data: '{not json',
        },
      ],
    };
  }),
}));

const { default: userRoutes } = await import('./users.js');

let server;
let base;

beforeAll(async () => {
  const app = express();
  app.use(express.json());
  app.use('/api/u', userRoutes);
  await new Promise((resolve) => {
    server = app.listen(0, resolve);
  });
  base = `http://127.0.0.1:${server.address().port}/api/u`;
});

afterAll(() => server.close());

describe('GET /api/u', () => {
  it('lists only public profiles with the CreatorProfileCard shape', async () => {
    const res = await fetch(base);
    expect(res.status).toBe(200);

    expect(calls).toHaveLength(1);
    expect(calls[0].sql).toContain('WHERE u.is_public = true');
    expect(calls[0].sql).toContain('ORDER BY u.created_at DESC');
    expect(calls[0].params).toBeUndefined();

    expect(await res.json()).toEqual([
      {
        username: 'ada',
        displayName: 'Ada Lovelace',
        avatarUrl: null,
        bio: 'First programmer.',
        headline: 'First programmer.',
        templateSlug: 'developer',
        createdAt: '2026-01-02T00:00:00.000Z',
      },
      {
        username: 'grace',
        displayName: null,
        avatarUrl: '/uploads/grace.png',
        bio: 'Compiler pioneer.',
        headline: 'Compiler pioneer.',
        templateSlug: 'gamer',
        createdAt: '2026-01-03T00:00:00.000Z',
      },
      {
        username: 'broken',
        displayName: 'Broken JSON',
        avatarUrl: null,
        bio: null,
        headline: null,
        templateSlug: null,
        createdAt: '2026-01-01T00:00:00.000Z',
      },
    ]);
  });
});
