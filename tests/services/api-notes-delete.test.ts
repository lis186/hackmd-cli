import { describe, it, expect } from 'vitest';
import { HackMDApiClient } from '../../src/services/api.js';

describe('HackMDApiClient - DELETE /notes/:noteId', () => {
  const client = new HackMDApiClient('test-token');

  it('should delete an existing note', async () => {
    // Should not throw
    await expect(client.deleteNote('note-abc123')).resolves.toBeUndefined();
  });

  it('should throw error for non-existent note', async () => {
    await expect(client.deleteNote('non-existent')).rejects.toThrow();
  });

  it('should return void on successful deletion', async () => {
    const result = await client.deleteNote('note-abc123');
    expect(result).toBeUndefined();
  });
});
