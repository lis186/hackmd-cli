#!/usr/bin/env node
import 'dotenv/config';
import { program } from 'commander';
import { HackMDApiClient } from './services/api.js';

const token = process.env.HACKMD_TOKEN;

if (!token) {
  console.error('Error: HACKMD_TOKEN environment variable is required');
  process.exit(1);
}

const client = new HackMDApiClient(token);

// Helper: wrap async handlers with error handling
function withErrorHandler<T extends unknown[]>(
  handler: (...args: T) => Promise<void>
) {
  return async (...args: T) => {
    try {
      await handler(...args);
    } catch (error) {
      console.error('Error:', (error as Error).message);
      process.exit(1);
    }
  };
}

// Helper: output JSON to stdout
function outputJson(data: unknown) {
  console.log(JSON.stringify(data, null, 2));
}

program
  .name('hackmd')
  .description('CLI tool for HackMD API')
  .version('0.1.0');

// me command
program
  .command('me')
  .description('Get current user profile')
  .action(
    withErrorHandler(async () => {
      const user = await client.getMe();
      outputJson(user);
    })
  );

// history command
program
  .command('history')
  .description('Get user note history')
  .option('-l, --limit <number>', 'Limit number of results', parseInt)
  .action(
    withErrorHandler(async (options) => {
      const history = await client.getHistory(options.limit);
      outputJson(history);
    })
  );

// notes command
const notesCommand = program.command('notes').description('Manage notes');

notesCommand
  .command('list')
  .description('List all user notes')
  .action(
    withErrorHandler(async () => {
      const notes = await client.getNotes();
      outputJson(notes);
    })
  );

notesCommand
  .command('get <noteId>')
  .description('Get a specific note')
  .action(
    withErrorHandler(async (noteId) => {
      const note = await client.getNote(noteId);
      outputJson(note);
    })
  );

notesCommand
  .command('create')
  .description('Create a new note')
  .option('-t, --title <title>', 'Note title')
  .option('-c, --content <content>', 'Note content')
  .option(
    '-r, --read-permission <permission>',
    'Read permission (owner, signed_in, guest)'
  )
  .option(
    '-w, --write-permission <permission>',
    'Write permission (owner, signed_in, guest)'
  )
  .action(
    withErrorHandler(async (options) => {
      const createOptions = {
        title: options.title,
        content: options.content || '# Untitled\n',
        readPermission: options.readPermission,
        writePermission: options.writePermission,
      };
      const note = await client.createNote(createOptions);
      outputJson(note);
    })
  );

notesCommand
  .command('update <noteId>')
  .description('Update a note')
  .option('-c, --content <content>', 'Note content')
  .option(
    '-r, --read-permission <permission>',
    'Read permission (owner, signed_in, guest)'
  )
  .option(
    '-w, --write-permission <permission>',
    'Write permission (owner, signed_in, guest)'
  )
  .option('-p, --permalink <permalink>', 'Note permalink')
  .action(
    withErrorHandler(async (noteId, options) => {
      const updateOptions: Record<string, unknown> = {};
      if (options.content) updateOptions.content = options.content;
      if (options.readPermission)
        updateOptions.readPermission = options.readPermission;
      if (options.writePermission)
        updateOptions.writePermission = options.writePermission;
      if (options.permalink) updateOptions.permalink = options.permalink;

      const note = await client.updateNote(noteId, updateOptions);
      outputJson(note);
    })
  );

notesCommand
  .command('delete <noteId>')
  .description('Delete a note')
  .action(
    withErrorHandler(async (noteId) => {
      await client.deleteNote(noteId);
      console.log(`Note ${noteId} deleted successfully`);
    })
  );

// teams command
const teamsCommand = program.command('teams').description('Manage teams');

teamsCommand
  .command('list')
  .description('List all user teams')
  .action(
    withErrorHandler(async () => {
      const teams = await client.getTeams();
      outputJson(teams);
    })
  );

teamsCommand
  .command('notes <teamPath>')
  .description('List notes for a team')
  .action(
    withErrorHandler(async (teamPath) => {
      const notes = await client.getTeamNotes(teamPath);
      outputJson(notes);
    })
  );

teamsCommand
  .command('note <teamPath> <noteId>')
  .description('Get a team note')
  .action(
    withErrorHandler(async (teamPath, noteId) => {
      const note = await client.getTeamNote(teamPath, noteId);
      outputJson(note);
    })
  );

teamsCommand
  .command('create-note <teamPath>')
  .description('Create a new team note')
  .option('-t, --title <title>', 'Note title')
  .option('-c, --content <content>', 'Note content')
  .option(
    '-r, --read-permission <permission>',
    'Read permission (owner, signed_in, guest)'
  )
  .option(
    '-w, --write-permission <permission>',
    'Write permission (owner, signed_in, guest)'
  )
  .action(
    withErrorHandler(async (teamPath, options) => {
      const createOptions = {
        title: options.title,
        content: options.content || '# Untitled\n',
        readPermission: options.readPermission,
        writePermission: options.writePermission,
      };
      const note = await client.createTeamNote(teamPath, createOptions);
      outputJson(note);
    })
  );

teamsCommand
  .command('update-note <teamPath> <noteId>')
  .description('Update a team note')
  .option('-c, --content <content>', 'Note content')
  .option(
    '-r, --read-permission <permission>',
    'Read permission (owner, signed_in, guest)'
  )
  .option(
    '-w, --write-permission <permission>',
    'Write permission (owner, signed_in, guest)'
  )
  .option('-p, --permalink <permalink>', 'Note permalink')
  .action(
    withErrorHandler(async (teamPath, noteId, options) => {
      const updateOptions: Record<string, unknown> = {};
      if (options.content) updateOptions.content = options.content;
      if (options.readPermission)
        updateOptions.readPermission = options.readPermission;
      if (options.writePermission)
        updateOptions.writePermission = options.writePermission;
      if (options.permalink) updateOptions.permalink = options.permalink;

      const note = await client.updateTeamNote(teamPath, noteId, updateOptions);
      outputJson(note);
    })
  );

teamsCommand
  .command('delete-note <teamPath> <noteId>')
  .description('Delete a team note')
  .action(
    withErrorHandler(async (teamPath, noteId) => {
      await client.deleteTeamNote(teamPath, noteId);
      console.log(`Team note ${noteId} deleted successfully`);
    })
  );

program.parse();
