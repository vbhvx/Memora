import { describe, it, expect, beforeAll } from 'vitest';
import { NextRequest } from 'next/server';
import crypto from 'crypto';
import { db } from '@/db/client';
import { users } from '@/db/schema';
import { signSessionToken } from '@/server/auth/session';
import { GET, PATCH } from '@/app/api/v1/auth/me/route';

describe('Integration: profile and onboarding', () => {
  let token: string;

  const call = (method: 'GET' | 'PATCH', body?: unknown) => {
    const req = new NextRequest('http://localhost/api/v1/auth/me', {
      method,
      headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
      body: body === undefined ? undefined : JSON.stringify(body),
    });
    return method === 'GET' ? GET(req) : PATCH(req);
  };

  beforeAll(async () => {
    const id = `usr_${crypto.randomUUID()}`;
    const email = `onboard_${Date.now()}@example.com`;
    await db.insert(users).values({ id, email, name: 'New Person', passwordHash: 'hash' });
    token = await signSessionToken({ id, email, name: 'New Person' });
  });

  it('starts a new account as not onboarded', async () => {
    const { user } = await (await call('GET')).json();
    expect(user.onboardedAt).toBeNull();
    expect(user.preferences).toEqual({});
  });

  it('saves name and preferences and marks onboarding complete', async () => {
    const res = await call('PATCH', {
      name: '  Priya  ',
      onboarded: true,
      preferences: { useCases: ['study'], aiSummaries: false },
    });
    expect(res.status).toBe(200);
    const { user } = await res.json();
    expect(user.name).toBe('Priya');
    expect(user.onboardedAt).not.toBeNull();
    expect(user.preferences).toEqual({ useCases: ['study'], aiSummaries: false });
  });

  it('merges later preference changes instead of replacing them', async () => {
    const { user } = await (await call('PATCH', { preferences: { defaultView: 'list' } })).json();
    expect(user.preferences).toEqual({ useCases: ['study'], aiSummaries: false, defaultView: 'list' });
  });

  it('keeps the original onboarding time on repeat calls', async () => {
    const first = (await (await call('GET')).json()).user.onboardedAt;
    const again = (await (await call('PATCH', { onboarded: true })).json()).user.onboardedAt;
    expect(again).toBe(first);
  });

  it('rejects an empty name and unknown use cases', async () => {
    expect((await call('PATCH', { name: '   ' })).status).toBe(400);
    expect((await call('PATCH', { preferences: { useCases: ['crypto'] } })).status).toBe(400);
  });
});
