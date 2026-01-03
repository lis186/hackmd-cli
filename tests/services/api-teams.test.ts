import { describe, it, expect } from 'vitest';
import { HackMDApiClient } from '../../src/services/api.js';
import { mockTeams } from '../helpers/handlers.js';

describe('HackMDApiClient - GET /teams', () => {
  const client = new HackMDApiClient('test-token');

  it('should return all user teams', async () => {
    const teams = await client.getTeams();

    expect(teams).toEqual(mockTeams);
    expect(teams).toHaveLength(2);
  });

  it('should return teams with correct structure', async () => {
    const teams = await client.getTeams();
    const team = teams[0];

    expect(team.id).toBe('team-123');
    expect(team.ownerId).toBe('c4b1f0f8-7a8c-4c5d-8a1e-123456789abc');
    expect(team.path).toBe('my-team');
    expect(team.name).toBe('My Team');
    expect(team.description).toBe('A test team');
  });

  it('should include team metadata', async () => {
    const teams = await client.getTeams();
    const team = teams[0];

    expect(team).toHaveProperty('id');
    expect(team).toHaveProperty('ownerId');
    expect(team).toHaveProperty('path');
    expect(team).toHaveProperty('name');
    expect(team).toHaveProperty('logo');
    expect(team).toHaveProperty('description');
    expect(team).toHaveProperty('visibility');
    expect(team).toHaveProperty('createdAt');
  });

  it('should handle teams with different visibility', async () => {
    const teams = await client.getTeams();

    expect(teams[0].visibility).toBe('private');
    expect(teams[1].visibility).toBe('public');
  });

  it('should have correct createdAt timestamps', async () => {
    const teams = await client.getTeams();

    expect(teams[0].createdAt).toBe(1704067200000);
    expect(teams[1].createdAt).toBe(1704153600000);
  });
});
