import { describe, it, expect } from 'vitest';
import { HackMDApiClient } from '../../src/services/api.js';
import { mockNotes, mockNoteWithContent } from '../helpers/handlers.js';

describe('HackMDApiClient - GET /notes', () => {
  const client = new HackMDApiClient('test-token');

  it('should return all user notes', async () => {
    const notes = await client.getNotes();

    expect(notes).toEqual(mockNotes);
    expect(notes).toHaveLength(2);
  });

  it('should return notes with correct structure', async () => {
    const notes = await client.getNotes();
    const note = notes[0];

    expect(note.id).toBe('note-abc123');
    expect(note.title).toBe('Test Note');
    expect(note.tags).toEqual(['test', 'demo']);
    expect(note.shortId).toBe('abc123');
    expect(note.publishLink).toBe('https://hackmd.io/@testuser/note-abc123');
  });

  it('should have correct timestamps', async () => {
    const notes = await client.getNotes();
    const note = notes[0];

    expect(note.createdAt).toBe(1704067200000);
    expect(note.lastChangedAt).toBe(1704153600000);
    expect(note.publishedAt).toBe(1704067200000);
  });

  it('should handle notes with permalink', async () => {
    const notes = await client.getNotes();
    const noteWithPermalink = notes[1];

    expect(noteWithPermalink.permalink).toBe('my-permalink');
    expect(noteWithPermalink.publishLink).toBe(
      'https://hackmd.io/@testuser/my-permalink'
    );
  });

  it('should handle notes without lastChangeUser', async () => {
    const notes = await client.getNotes();
    const noteWithoutUser = notes[1];

    expect(noteWithoutUser.lastChangeUser).toBeNull();
  });
});

describe('HackMDApiClient - GET /notes/:noteId', () => {
  const client = new HackMDApiClient('test-token');

  it('should return a single note with content', async () => {
    const note = await client.getNote('note-abc123');

    expect(note).toEqual(mockNoteWithContent);
    expect(note.id).toBe('note-abc123');
    expect(note.content).toBe('# Test Note\n\nThis is a test note content.');
  });

  it('should return note metadata', async () => {
    const note = await client.getNote('note-abc123');

    expect(note.title).toBe('Test Note');
    expect(note.tags).toEqual(['test', 'demo']);
    expect(note.readPermission).toBe('guest');
    expect(note.writePermission).toBe('signed_in');
  });

  it('should throw error for non-existent note', async () => {
    await expect(client.getNote('non-existent')).rejects.toThrow();
  });
});
