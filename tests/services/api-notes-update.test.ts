import { describe, it, expect } from 'vitest';
import { HackMDApiClient } from '../../src/services/api.js';

describe('HackMDApiClient - PATCH /notes/:noteId', () => {
  const client = new HackMDApiClient('test-token');

  it('should update note content', async () => {
    const updatedNote = await client.updateNote('note-abc123', {
      content: '# Updated Content\n\nNew content here.',
    });

    expect(updatedNote.id).toBe('note-abc123');
    expect(updatedNote.content).toBe('# Updated Content\n\nNew content here.');
  });

  it('should update note permissions', async () => {
    const updatedNote = await client.updateNote('note-abc123', {
      readPermission: 'owner',
      writePermission: 'owner',
    });

    expect(updatedNote.readPermission).toBe('owner');
    expect(updatedNote.writePermission).toBe('owner');
  });

  it('should update note permalink', async () => {
    const updatedNote = await client.updateNote('note-abc123', {
      permalink: 'my-custom-permalink',
    });

    expect(updatedNote.permalink).toBe('my-custom-permalink');
  });

  it('should update lastChangedAt timestamp', async () => {
    const before = Date.now();
    const updatedNote = await client.updateNote('note-abc123', {
      content: '# Test',
    });
    const after = Date.now();

    expect(updatedNote.lastChangedAt).toBeGreaterThanOrEqual(before);
    expect(updatedNote.lastChangedAt).toBeLessThanOrEqual(after);
  });

  it('should throw error for non-existent note', async () => {
    await expect(
      client.updateNote('non-existent', { content: '# Test' })
    ).rejects.toThrow();
  });

  it('should support partial updates', async () => {
    const updatedNote = await client.updateNote('note-abc123', {
      readPermission: 'signed_in',
    });

    // Other fields should remain unchanged
    expect(updatedNote.id).toBe('note-abc123');
    expect(updatedNote.title).toBe('Test Note');
    expect(updatedNote.readPermission).toBe('signed_in');
  });
});
