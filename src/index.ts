#!/usr/bin/env node
import 'dotenv/config';
import { program } from 'commander';
import { createApiClient } from './services/api.js';

const token = process.env.HACKMD_TOKEN;

if (!token) {
  console.error('Error: HACKMD_TOKEN environment variable is required');
  process.exit(1);
}

const client = createApiClient(token);

program
  .name('hackmd')
  .description('CLI tool for HackMD API')
  .version('0.1.0');

// me command
program
  .command('me')
  .description('Get current user profile')
  .action(async () => {
    try {
      const user = await client.getMe();
      console.log(JSON.stringify(user, null, 2));
    } catch (error) {
      console.error('Error:', (error as Error).message);
      process.exit(1);
    }
  });

// history command
program
  .command('history')
  .description('Get user note history')
  .option('-l, --limit <number>', 'Limit number of results', parseInt)
  .action(async (options) => {
    try {
      const history = await client.getHistory(options.limit);
      console.log(JSON.stringify(history, null, 2));
    } catch (error) {
      console.error('Error:', (error as Error).message);
      process.exit(1);
    }
  });

// notes command
const notesCommand = program.command('notes').description('Manage notes');

notesCommand
  .command('list')
  .description('List all user notes')
  .action(async () => {
    try {
      const notes = await client.getNotes();
      console.log(JSON.stringify(notes, null, 2));
    } catch (error) {
      console.error('Error:', (error as Error).message);
      process.exit(1);
    }
  });

notesCommand
  .command('get <noteId>')
  .description('Get a specific note')
  .action(async (noteId) => {
    try {
      const note = await client.getNote(noteId);
      console.log(JSON.stringify(note, null, 2));
    } catch (error) {
      console.error('Error:', (error as Error).message);
      process.exit(1);
    }
  });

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
  .action(async (options) => {
    try {
      const createOptions = {
        title: options.title,
        content: options.content || '# Untitled\n',
        readPermission: options.readPermission,
        writePermission: options.writePermission,
      };
      const note = await client.createNote(createOptions);
      console.log(JSON.stringify(note, null, 2));
    } catch (error) {
      console.error('Error:', (error as Error).message);
      process.exit(1);
    }
  });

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
  .action(async (noteId, options) => {
    try {
      const updateOptions: Record<string, unknown> = {};
      if (options.content) updateOptions.content = options.content;
      if (options.readPermission)
        updateOptions.readPermission = options.readPermission;
      if (options.writePermission)
        updateOptions.writePermission = options.writePermission;
      if (options.permalink) updateOptions.permalink = options.permalink;

      const note = await client.updateNote(noteId, updateOptions);
      console.log(JSON.stringify(note, null, 2));
    } catch (error) {
      console.error('Error:', (error as Error).message);
      process.exit(1);
    }
  });

notesCommand
  .command('delete <noteId>')
  .description('Delete a note')
  .action(async (noteId) => {
    try {
      await client.deleteNote(noteId);
      console.log(`Note ${noteId} deleted successfully`);
    } catch (error) {
      console.error('Error:', (error as Error).message);
      process.exit(1);
    }
  });

// teams command
const teamsCommand = program.command('teams').description('Manage teams');

teamsCommand
  .command('list')
  .description('List all user teams')
  .action(async () => {
    try {
      const teams = await client.getTeams();
      console.log(JSON.stringify(teams, null, 2));
    } catch (error) {
      console.error('Error:', (error as Error).message);
      process.exit(1);
    }
  });

teamsCommand
  .command('notes <teamPath>')
  .description('List notes for a team')
  .action(async (teamPath) => {
    try {
      const notes = await client.getTeamNotes(teamPath);
      console.log(JSON.stringify(notes, null, 2));
    } catch (error) {
      console.error('Error:', (error as Error).message);
      process.exit(1);
    }
  });

teamsCommand
  .command('note <teamPath> <noteId>')
  .description('Get a team note')
  .action(async (teamPath, noteId) => {
    try {
      const note = await client.getTeamNote(teamPath, noteId);
      console.log(JSON.stringify(note, null, 2));
    } catch (error) {
      console.error('Error:', (error as Error).message);
      process.exit(1);
    }
  });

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
  .action(async (teamPath, options) => {
    try {
      const createOptions = {
        title: options.title,
        content: options.content || '# Untitled\n',
        readPermission: options.readPermission,
        writePermission: options.writePermission,
      };
      const note = await client.createTeamNote(teamPath, createOptions);
      console.log(JSON.stringify(note, null, 2));
    } catch (error) {
      console.error('Error:', (error as Error).message);
      process.exit(1);
    }
  });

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
  .action(async (teamPath, noteId, options) => {
    try {
      const updateOptions: Record<string, unknown> = {};
      if (options.content) updateOptions.content = options.content;
      if (options.readPermission)
        updateOptions.readPermission = options.readPermission;
      if (options.writePermission)
        updateOptions.writePermission = options.writePermission;
      if (options.permalink) updateOptions.permalink = options.permalink;

      const note = await client.updateTeamNote(teamPath, noteId, updateOptions);
      console.log(JSON.stringify(note, null, 2));
    } catch (error) {
      console.error('Error:', (error as Error).message);
      process.exit(1);
    }
  });

teamsCommand
  .command('delete-note <teamPath> <noteId>')
  .description('Delete a team note')
  .action(async (teamPath, noteId) => {
    try {
      await client.deleteTeamNote(teamPath, noteId);
      console.log(`Team note ${noteId} deleted successfully`);
    } catch (error) {
      console.error('Error:', (error as Error).message);
      process.exit(1);
    }
  });

program.parse();
