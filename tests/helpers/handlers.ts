import { http, HttpResponse } from 'msw';
import type { User, Team, Note, NoteHistory } from '../../src/types/api.js';

const API_BASE_URL = 'https://api.hackmd.io/v1';

// Mock data based on actual API responses
export const mockUser: User = {
  id: 'c4b1f0f8-7a8c-4c5d-8a1e-123456789abc',
  name: 'Test User',
  email: 'test@example.com',
  userPath: 'testuser',
  photo: 'https://hackmd.io/static/images/user-default.png',
  teams: [
    {
      id: 'team-123',
      ownerId: 'c4b1f0f8-7a8c-4c5d-8a1e-123456789abc',
      path: 'my-team',
      name: 'My Team',
      logo: 'https://hackmd.io/static/images/team-default.png',
      description: 'A test team',
      visibility: 'private',
      createdAt: 1704067200000,
    },
  ],
};

export const mockTeams: Team[] = [
  {
    id: 'team-123',
    ownerId: 'c4b1f0f8-7a8c-4c5d-8a1e-123456789abc',
    path: 'my-team',
    name: 'My Team',
    logo: 'https://hackmd.io/static/images/team-default.png',
    description: 'A test team',
    visibility: 'private',
    createdAt: 1704067200000,
  },
  {
    id: 'team-456',
    ownerId: 'c4b1f0f8-7a8c-4c5d-8a1e-123456789abc',
    path: 'another-team',
    name: 'Another Team',
    logo: 'https://hackmd.io/static/images/team-default.png',
    description: 'Another test team',
    visibility: 'public',
    createdAt: 1704153600000,
  },
];

export const mockNote: Note = {
  id: 'note-abc123',
  title: 'Test Note',
  tags: ['test', 'demo'],
  createdAt: 1704067200000,
  publishType: 'view',
  publishedAt: 1704067200000,
  permalink: null,
  publishLink: 'https://hackmd.io/@testuser/note-abc123',
  shortId: 'abc123',
  lastChangedAt: 1704153600000,
  lastChangeUser: {
    name: 'Test User',
    photo: 'https://hackmd.io/static/images/user-default.png',
    biography: null,
    userPath: 'testuser',
  },
  userPath: 'testuser',
  teamPath: null,
  readPermission: 'guest',
  writePermission: 'signed_in',
};

export const mockNoteWithContent: Note = {
  ...mockNote,
  content: '# Test Note\n\nThis is a test note content.',
};

export const mockNotes: Note[] = [
  mockNote,
  {
    id: 'note-def456',
    title: 'Another Note',
    tags: ['another'],
    createdAt: 1704153600000,
    publishType: 'edit',
    publishedAt: null,
    permalink: 'my-permalink',
    publishLink: 'https://hackmd.io/@testuser/my-permalink',
    shortId: 'def456',
    lastChangedAt: 1704240000000,
    lastChangeUser: null,
    userPath: 'testuser',
    teamPath: null,
    readPermission: 'owner',
    writePermission: 'owner',
  },
];

export const mockHistory: NoteHistory[] = [
  {
    id: 'note-abc123',
    title: 'Test Note',
    tags: ['test', 'demo'],
    createdAt: 1704067200000,
    publishType: 'view',
    publishedAt: 1704067200000,
    permalink: null,
    publishLink: 'https://hackmd.io/@testuser/note-abc123',
    shortId: 'abc123',
    lastChangedAt: 1704153600000,
    lastChangeUser: {
      name: 'Test User',
      photo: 'https://hackmd.io/static/images/user-default.png',
      biography: null,
      userPath: 'testuser',
    },
    userPath: 'testuser',
    teamPath: null,
    readPermission: 'guest',
    writePermission: 'signed_in',
  },
];

export const mockTeamNotes: Note[] = [
  {
    id: 'team-note-789',
    title: 'Team Note',
    tags: ['team', 'shared'],
    createdAt: 1704067200000,
    publishType: 'view',
    publishedAt: null,
    permalink: null,
    publishLink: 'https://hackmd.io/@my-team/team-note-789',
    shortId: 'xyz789',
    lastChangedAt: 1704153600000,
    lastChangeUser: {
      name: 'Test User',
      photo: 'https://hackmd.io/static/images/user-default.png',
      biography: null,
      userPath: 'testuser',
    },
    userPath: null,
    teamPath: 'my-team',
    readPermission: 'signed_in',
    writePermission: 'signed_in',
  },
];

export const handlers = [
  // GET /me
  http.get(`${API_BASE_URL}/me`, ({ request }) => {
    const authHeader = request.headers.get('Authorization');
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return HttpResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }
    return HttpResponse.json(mockUser);
  }),

  // GET /history
  http.get(`${API_BASE_URL}/history`, ({ request }) => {
    const authHeader = request.headers.get('Authorization');
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return HttpResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }
    const url = new URL(request.url);
    const limit = url.searchParams.get('limit');
    if (limit) {
      return HttpResponse.json(mockHistory.slice(0, parseInt(limit)));
    }
    return HttpResponse.json(mockHistory);
  }),

  // GET /notes
  http.get(`${API_BASE_URL}/notes`, ({ request }) => {
    const authHeader = request.headers.get('Authorization');
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return HttpResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }
    return HttpResponse.json(mockNotes);
  }),

  // POST /notes
  http.post(`${API_BASE_URL}/notes`, async ({ request }) => {
    const authHeader = request.headers.get('Authorization');
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return HttpResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }
    const contentType = request.headers.get('Content-Type');
    let newNote: Note;

    if (contentType === 'text/markdown') {
      const content = await request.text();
      newNote = {
        ...mockNote,
        id: 'new-note-' + Date.now(),
        title: 'Untitled',
        content,
        createdAt: Date.now(),
        lastChangedAt: Date.now(),
      };
    } else {
      const body = (await request.json()) as Record<string, unknown>;
      newNote = {
        ...mockNote,
        id: 'new-note-' + Date.now(),
        title: (body.title as string) || 'Untitled',
        content: body.content as string | undefined,
        readPermission:
          (body.readPermission as Note['readPermission']) || 'guest',
        writePermission:
          (body.writePermission as Note['writePermission']) || 'signed_in',
        createdAt: Date.now(),
        lastChangedAt: Date.now(),
      };
    }
    return HttpResponse.json(newNote, { status: 201 });
  }),

  // GET /notes/:noteId
  http.get(`${API_BASE_URL}/notes/:noteId`, ({ request, params }) => {
    const authHeader = request.headers.get('Authorization');
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return HttpResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }
    const { noteId } = params;
    if (noteId === mockNote.id || noteId === 'note-abc123') {
      return HttpResponse.json(mockNoteWithContent);
    }
    return HttpResponse.json({ error: 'Note not found' }, { status: 404 });
  }),

  // PATCH /notes/:noteId
  http.patch(`${API_BASE_URL}/notes/:noteId`, async ({ request, params }) => {
    const authHeader = request.headers.get('Authorization');
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return HttpResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }
    const { noteId } = params;
    if (noteId !== mockNote.id && noteId !== 'note-abc123') {
      return HttpResponse.json({ error: 'Note not found' }, { status: 404 });
    }
    const body = (await request.json()) as Record<string, unknown>;
    const updatedNote = {
      ...mockNoteWithContent,
      ...body,
      lastChangedAt: Date.now(),
    };
    return HttpResponse.json(updatedNote);
  }),

  // DELETE /notes/:noteId
  http.delete(`${API_BASE_URL}/notes/:noteId`, ({ request, params }) => {
    const authHeader = request.headers.get('Authorization');
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return HttpResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }
    const { noteId } = params;
    if (noteId !== mockNote.id && noteId !== 'note-abc123') {
      return HttpResponse.json({ error: 'Note not found' }, { status: 404 });
    }
    return new HttpResponse(null, { status: 204 });
  }),

  // GET /teams
  http.get(`${API_BASE_URL}/teams`, ({ request }) => {
    const authHeader = request.headers.get('Authorization');
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return HttpResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }
    return HttpResponse.json(mockTeams);
  }),

  // GET /teams/:teamPath/notes
  http.get(`${API_BASE_URL}/teams/:teamPath/notes`, ({ request, params }) => {
    const authHeader = request.headers.get('Authorization');
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return HttpResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }
    const { teamPath } = params;
    if (teamPath !== 'my-team') {
      return HttpResponse.json({ error: 'Team not found' }, { status: 404 });
    }
    return HttpResponse.json(mockTeamNotes);
  }),

  // POST /teams/:teamPath/notes
  http.post(
    `${API_BASE_URL}/teams/:teamPath/notes`,
    async ({ request, params }) => {
      const authHeader = request.headers.get('Authorization');
      if (!authHeader || !authHeader.startsWith('Bearer ')) {
        return HttpResponse.json({ error: 'Unauthorized' }, { status: 401 });
      }
      const { teamPath } = params;
      if (teamPath !== 'my-team') {
        return HttpResponse.json({ error: 'Team not found' }, { status: 404 });
      }
      const contentType = request.headers.get('Content-Type');
      let newNote: Note;

      if (contentType === 'text/markdown') {
        const content = await request.text();
        newNote = {
          ...mockTeamNotes[0],
          id: 'new-team-note-' + Date.now(),
          title: 'Untitled',
          content,
          createdAt: Date.now(),
          lastChangedAt: Date.now(),
        };
      } else {
        const body = (await request.json()) as Record<string, unknown>;
        newNote = {
          ...mockTeamNotes[0],
          id: 'new-team-note-' + Date.now(),
          title: (body.title as string) || 'Untitled',
          content: body.content as string | undefined,
          createdAt: Date.now(),
          lastChangedAt: Date.now(),
        };
      }
      return HttpResponse.json(newNote, { status: 201 });
    }
  ),

  // GET /teams/:teamPath/notes/:noteId
  http.get(
    `${API_BASE_URL}/teams/:teamPath/notes/:noteId`,
    ({ request, params }) => {
      const authHeader = request.headers.get('Authorization');
      if (!authHeader || !authHeader.startsWith('Bearer ')) {
        return HttpResponse.json({ error: 'Unauthorized' }, { status: 401 });
      }
      const { teamPath, noteId } = params;
      if (teamPath !== 'my-team') {
        return HttpResponse.json({ error: 'Team not found' }, { status: 404 });
      }
      if (noteId !== 'team-note-789') {
        return HttpResponse.json({ error: 'Note not found' }, { status: 404 });
      }
      return HttpResponse.json({
        ...mockTeamNotes[0],
        content: '# Team Note\n\nThis is team note content.',
      });
    }
  ),

  // PATCH /teams/:teamPath/notes/:noteId
  http.patch(
    `${API_BASE_URL}/teams/:teamPath/notes/:noteId`,
    async ({ request, params }) => {
      const authHeader = request.headers.get('Authorization');
      if (!authHeader || !authHeader.startsWith('Bearer ')) {
        return HttpResponse.json({ error: 'Unauthorized' }, { status: 401 });
      }
      const { teamPath, noteId } = params;
      if (teamPath !== 'my-team') {
        return HttpResponse.json({ error: 'Team not found' }, { status: 404 });
      }
      if (noteId !== 'team-note-789') {
        return HttpResponse.json({ error: 'Note not found' }, { status: 404 });
      }
      const body = (await request.json()) as Record<string, unknown>;
      const updatedNote = {
        ...mockTeamNotes[0],
        content: '# Team Note\n\nThis is team note content.',
        ...body,
        lastChangedAt: Date.now(),
      };
      return HttpResponse.json(updatedNote);
    }
  ),

  // DELETE /teams/:teamPath/notes/:noteId
  http.delete(
    `${API_BASE_URL}/teams/:teamPath/notes/:noteId`,
    ({ request, params }) => {
      const authHeader = request.headers.get('Authorization');
      if (!authHeader || !authHeader.startsWith('Bearer ')) {
        return HttpResponse.json({ error: 'Unauthorized' }, { status: 401 });
      }
      const { teamPath, noteId } = params;
      if (teamPath !== 'my-team') {
        return HttpResponse.json({ error: 'Team not found' }, { status: 404 });
      }
      if (noteId !== 'team-note-789') {
        return HttpResponse.json({ error: 'Note not found' }, { status: 404 });
      }
      return new HttpResponse(null, { status: 204 });
    }
  ),
];
