import { SlashCommandBuilder, REST, Routes } from 'discord.js';
import { env } from '../utils/env';
import { logger } from '../utils/logger';

const commands = [
  new SlashCommandBuilder()
    .setName('create-character')
    .setDescription('Create a new AI character companion'),

  new SlashCommandBuilder()
    .setName('show-figure')
    .setDescription('Generate a figure image of your character'),

  new SlashCommandBuilder()
    .setName('customize-character')
    .setDescription('Customize and manage your characters'),
].map(command => command.toJSON());

export async function registerCommands(clientId: string): Promise<void> {
  const rest = new REST().setToken(env.DISCORD_TOKEN);

  try {
    logger.info('Started refreshing application (/) commands.');

    await rest.put(
      Routes.applicationCommands(clientId),
      { body: commands },
    );

    logger.info('Successfully reloaded application (/) commands.');
  } catch (error) {
    logger.error('Error registering commands:', error);
  }
}
