/**
 * HackMD API Types
 * Based on https://api.hackmd.io/v1/docs/swagger.json
 */

export type NotePermissionRole = 'owner' | 'signed_in' | 'guest';

export type CommentPermissionType = 'disabled' | 'forbidden' | 'owners' | 'signed_in_users' | 'everyone';

export interface User {
  id: string;
  name: string;
  email: string | null;
  userPath: string;
  photo: string;
  teams: TeamInfo[];
}

export interface TeamInfo {
  id: string;
  ownerId: string;
  path: string;
  name: string;
  logo: string;
  description: string;
  visibility: 'public' | 'private';
  createdAt: number;
}

export interface Team {
  id: string;
  ownerId: string;
  path: string;
  name: string;
  logo: string;
  description: string;
  visibility: 'public' | 'private';
  createdAt: number;
}

export interface Note {
  id: string;
  title: string;
  tags: string[];
  createdAt: number;
  publishType: 'edit' | 'view' | 'slide' | 'book';
  publishedAt: number | null;
  permalink: string | null;
  publishLink: string;
  shortId: string;
  lastChangedAt: number;
  lastChangeUser: {
    name: string;
    photo: string;
    biography: string | null;
    userPath: string;
  } | null;
  userPath: string | null;
  teamPath: string | null;
  readPermission: NotePermissionRole;
  writePermission: NotePermissionRole;
  content?: string;
}

export interface NoteHistory {
  id: string;
  title: string;
  tags: string[];
  createdAt: number;
  publishType: 'edit' | 'view' | 'slide' | 'book';
  publishedAt: number | null;
  permalink: string | null;
  publishLink: string;
  shortId: string;
  lastChangedAt: number;
  lastChangeUser: {
    name: string;
    photo: string;
    biography: string | null;
    userPath: string;
  } | null;
  userPath: string | null;
  teamPath: string | null;
  readPermission: NotePermissionRole;
  writePermission: NotePermissionRole;
}

export interface CreateNoteOptions {
  title?: string;
  content?: string;
  readPermission?: NotePermissionRole;
  writePermission?: NotePermissionRole;
  commentPermission?: CommentPermissionType;
  permalink?: string;
}

export interface UpdateNoteOptions {
  content?: string;
  readPermission?: NotePermissionRole;
  writePermission?: NotePermissionRole;
  permalink?: string | null;
}
