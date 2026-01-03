import { describe, it, expect } from 'vitest';
import { HackMDApiClient } from '../../src/services/api.js';
import { mockTeamNotes } from '../helpers/handlers.js';

describe('HackMDApiClient - GET /teams/:teamPath/notes', () => {
  const client = new HackMDApiClient('test-token');

  it('should return all team notes', async () => {
    const notes = await client.getTeamNotes('my-team');

    expect(notes).toEqual(mockTeamNotes);
    expect(notes).toHaveLength(1);
  });

  it('should return notes with correct structure', async () => {
    const notes = await client.getTeamNotes('my-team');
    const note = notes[0];

    expect(note.id).toBe('team-note-789');
    expect(note.title).toBe('Team Note');
    expect(note.tags).toEqual(['team', 'shared']);
    expect(note.teamPath).toBe('my-team');
    expect(note.userPath).toBeNull();
  });

  it('should throw error for non-existent team', async () => {
    await expect(client.getTeamNotes('non-existent')).rejects.toThrow();
  });
});

describe('HackMDApiClient - POST /teams/:teamPath/notes', () => {
  const client = new HackMDApiClient('test-token');

  it('should create a team note with markdown content', async () => {
    const content = '# Team Note\n\nShared content.';
    const note = await client.createTeamNote('my-team', content);

    expect(note.id).toContain('new-team-note-');
    expect(note.teamPath).toBe('my-team');
    expect(note.content).toBe(content);
  });

  it('should create a team note with JSON options', async () => {
    const options = {
      title: 'New Team Note',
      content: '# Shared Note\n\nTeam content.',
      readPermission: 'signed_in' as const,
      writePermission: 'signed_in' as const,
    };

    const note = await client.createTeamNote('my-team', options);

    expect(note.id).toContain('new-team-note-');
    expect(note.title).toBe('New Team Note');
    expect(note.teamPath).toBe('my-team');
  });

  it('should throw error for non-existent team', async () => {
    await expect(
      client.createTeamNote('non-existent', '# Test')
    ).rejects.toThrow();
  });
});

describe('HackMDApiClient - GET /teams/:teamPath/notes/:noteId', () => {
  const client = new HackMDApiClient('test-token');

  it('should return a single team note with content', async () => {
    const note = await client.getTeamNote('my-team', 'team-note-789');

    expect(note.id).toBe('team-note-789');
    expect(note.content).toBe('# Team Note\n\nThis is team note content.');
    expect(note.teamPath).toBe('my-team');
  });

  it('should throw error for non-existent team', async () => {
    await expect(
      client.getTeamNote('non-existent', 'team-note-789')
    ).rejects.toThrow();
  });

  it('should throw error for non-existent note', async () => {
    await expect(
      client.getTeamNote('my-team', 'non-existent')
    ).rejects.toThrow();
  });
});

describe('HackMDApiClient - PATCH /teams/:teamPath/notes/:noteId', () => {
  const client = new HackMDApiClient('test-token');

  it('should update a team note', async () => {
    const updatedNote = await client.updateTeamNote(
      'my-team',
      'team-note-789',
      {
        content: '# Updated Team Note',
        readPermission: 'owner',
      }
    );

    expect(updatedNote.id).toBe('team-note-789');
    expect(updatedNote.content).toBe('# Updated Team Note');
    expect(updatedNote.readPermission).toBe('owner');
  });

  it('should throw error for non-existent team', async () => {
    await expect(
      client.updateTeamNote('non-existent', 'team-note-789', { content: '#' })
    ).rejects.toThrow();
  });

  it('should throw error for non-existent note', async () => {
    await expect(
      client.updateTeamNote('my-team', 'non-existent', { content: '#' })
    ).rejects.toThrow();
  });
});

describe('HackMDApiClient - DELETE /teams/:teamPath/notes/:noteId', () => {
  const client = new HackMDApiClient('test-token');

  it('should delete a team note', async () => {
    await expect(
      client.deleteTeamNote('my-team', 'team-note-789')
    ).resolves.toBeUndefined();
  });

  it('should throw error for non-existent team', async () => {
    await expect(
      client.deleteTeamNote('non-existent', 'team-note-789')
    ).rejects.toThrow();
  });

  it('should throw error for non-existent note', async () => {
    await expect(
      client.deleteTeamNote('my-team', 'non-existent')
    ).rejects.toThrow();
  });
});
