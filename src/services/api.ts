import { ofetch, type FetchOptions } from 'ofetch';
import type {
  User,
  Team,
  Note,
  NoteHistory,
  CreateNoteOptions,
  UpdateNoteOptions,
} from '../types/api.js';

const API_BASE_URL = 'https://api.hackmd.io/v1';

export class HackMDApiClient {
  private token: string;
  private baseUrl: string;

  constructor(token: string, baseUrl: string = API_BASE_URL) {
    this.token = token;
    this.baseUrl = baseUrl;
  }

  private async request<T>(
    path: string,
    options: FetchOptions<'json'> = {}
  ): Promise<T> {
    const response = await ofetch<T>(`${this.baseUrl}${path}`, {
      ...options,
      headers: {
        Authorization: `Bearer ${this.token}`,
        'Content-Type': 'application/json',
        ...options.headers,
      },
    });
    return response;
  }

  // User endpoints
  async getMe(): Promise<User> {
    return this.request<User>('/me');
  }

  async getHistory(limit?: number): Promise<NoteHistory[]> {
    const query = limit ? { limit: limit.toString() } : undefined;
    return this.request<NoteHistory[]>('/history', { query });
  }

  // Notes endpoints
  async getNotes(): Promise<Note[]> {
    return this.request<Note[]>('/notes');
  }

  async createNote(options: CreateNoteOptions | string): Promise<Note> {
    const body =
      typeof options === 'string' ? options : JSON.stringify(options);
    const contentType =
      typeof options === 'string' ? 'text/markdown' : 'application/json';

    return this.request<Note>('/notes', {
      method: 'POST',
      body,
      headers: {
        'Content-Type': contentType,
      },
    });
  }

  async getNote(noteId: string): Promise<Note> {
    return this.request<Note>(`/notes/${noteId}`);
  }

  async updateNote(noteId: string, options: UpdateNoteOptions): Promise<Note> {
    return this.request<Note>(`/notes/${noteId}`, {
      method: 'PATCH',
      body: options,
    });
  }

  async deleteNote(noteId: string): Promise<void> {
    await this.request<void>(`/notes/${noteId}`, {
      method: 'DELETE',
    });
  }

  // Teams endpoints
  async getTeams(): Promise<Team[]> {
    return this.request<Team[]>('/teams');
  }

  // Team notes endpoints
  async getTeamNotes(teamPath: string): Promise<Note[]> {
    return this.request<Note[]>(`/teams/${teamPath}/notes`);
  }

  async createTeamNote(
    teamPath: string,
    options: CreateNoteOptions | string
  ): Promise<Note> {
    const body =
      typeof options === 'string' ? options : JSON.stringify(options);
    const contentType =
      typeof options === 'string' ? 'text/markdown' : 'application/json';

    return this.request<Note>(`/teams/${teamPath}/notes`, {
      method: 'POST',
      body,
      headers: {
        'Content-Type': contentType,
      },
    });
  }

  async getTeamNote(teamPath: string, noteId: string): Promise<Note> {
    return this.request<Note>(`/teams/${teamPath}/notes/${noteId}`);
  }

  async updateTeamNote(
    teamPath: string,
    noteId: string,
    options: UpdateNoteOptions
  ): Promise<Note> {
    return this.request<Note>(`/teams/${teamPath}/notes/${noteId}`, {
      method: 'PATCH',
      body: options,
    });
  }

  async deleteTeamNote(teamPath: string, noteId: string): Promise<void> {
    await this.request<void>(`/teams/${teamPath}/notes/${noteId}`, {
      method: 'DELETE',
    });
  }
}

export function createApiClient(token: string): HackMDApiClient {
  return new HackMDApiClient(token);
}
