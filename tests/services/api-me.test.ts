import { describe, it, expect } from 'vitest';
import { HackMDApiClient } from '../../src/services/api.js';
import { mockUser } from '../helpers/handlers.js';

describe('HackMDApiClient - GET /me', () => {
  const client = new HackMDApiClient('test-token');

  it('should return the current user profile', async () => {
    const user = await client.getMe();

    expect(user).toEqual(mockUser);
    expect(user.id).toBe('c4b1f0f8-7a8c-4c5d-8a1e-123456789abc');
    expect(user.name).toBe('Test User');
    expect(user.email).toBe('test@example.com');
    expect(user.userPath).toBe('testuser');
  });

  it('should include user teams', async () => {
    const user = await client.getMe();

    expect(user.teams).toHaveLength(1);
    expect(user.teams[0].path).toBe('my-team');
    expect(user.teams[0].name).toBe('My Team');
  });

  it('should have correct team structure', async () => {
    const user = await client.getMe();
    const team = user.teams[0];

    expect(team).toHaveProperty('id');
    expect(team).toHaveProperty('ownerId');
    expect(team).toHaveProperty('path');
    expect(team).toHaveProperty('name');
    expect(team).toHaveProperty('logo');
    expect(team).toHaveProperty('description');
    expect(team).toHaveProperty('visibility');
    expect(team).toHaveProperty('createdAt');
  });
});
