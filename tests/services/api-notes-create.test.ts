import { describe, it, expect } from 'vitest';
import { HackMDApiClient } from '../../src/services/api.js';

describe('HackMDApiClient - POST /notes', () => {
  const client = new HackMDApiClient('test-token');

  it('should create a note with markdown content', async () => {
    const content = '# New Note\n\nThis is my new note.';
    const note = await client.createNote(content);

    expect(note.id).toContain('new-note-');
    expect(note.title).toBe('Untitled');
    expect(note.content).toBe(content);
  });

  it('should create a note with JSON options', async () => {
    const options = {
      title: 'My New Note',
      content: '# My New Note\n\nContent here.',
      readPermission: 'guest' as const,
      writePermission: 'signed_in' as const,
    };

    const note = await client.createNote(options);

    expect(note.id).toContain('new-note-');
    expect(note.title).toBe('My New Note');
    expect(note.readPermission).toBe('guest');
    expect(note.writePermission).toBe('signed_in');
  });

  it('should return note with all required fields', async () => {
    const note = await client.createNote('# Test');

    expect(note).toHaveProperty('id');
    expect(note).toHaveProperty('title');
    expect(note).toHaveProperty('tags');
    expect(note).toHaveProperty('createdAt');
    expect(note).toHaveProperty('publishType');
    expect(note).toHaveProperty('publishLink');
    expect(note).toHaveProperty('shortId');
    expect(note).toHaveProperty('lastChangedAt');
    expect(note).toHaveProperty('readPermission');
    expect(note).toHaveProperty('writePermission');
  });

  it('should set createdAt to current timestamp', async () => {
    const before = Date.now();
    const note = await client.createNote('# Test');
    const after = Date.now();

    expect(note.createdAt).toBeGreaterThanOrEqual(before);
    expect(note.createdAt).toBeLessThanOrEqual(after);
  });
});
