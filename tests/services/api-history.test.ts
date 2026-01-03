import { describe, it, expect } from 'vitest';
import { HackMDApiClient } from '../../src/services/api.js';
import { mockHistory } from '../helpers/handlers.js';

describe('HackMDApiClient - GET /history', () => {
  const client = new HackMDApiClient('test-token');

  it('should return user note history', async () => {
    const history = await client.getHistory();

    expect(history).toEqual(mockHistory);
    expect(history).toHaveLength(1);
  });

  it('should return history with correct note structure', async () => {
    const history = await client.getHistory();
    const note = history[0];

    expect(note.id).toBe('note-abc123');
    expect(note.title).toBe('Test Note');
    expect(note.tags).toEqual(['test', 'demo']);
    expect(note.publishType).toBe('view');
  });

  it('should include lastChangeUser info', async () => {
    const history = await client.getHistory();
    const note = history[0];

    expect(note.lastChangeUser).not.toBeNull();
    expect(note.lastChangeUser?.name).toBe('Test User');
    expect(note.lastChangeUser?.userPath).toBe('testuser');
  });

  it('should support limit parameter', async () => {
    const history = await client.getHistory(1);

    expect(history).toHaveLength(1);
  });

  it('should have correct permission fields', async () => {
    const history = await client.getHistory();
    const note = history[0];

    expect(note.readPermission).toBe('guest');
    expect(note.writePermission).toBe('signed_in');
  });
});
