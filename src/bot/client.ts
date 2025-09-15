import { Client, GatewayIntentBits, Events } from 'discord.js';
import { env } from '../utils/env';
import { logger } from '../utils/logger';
import { connectDatabase } from '../db/connection';
import { registerCommands } from './commands';
import { InteractionHandler } from './interactions';
import { MessageHandler } from './messages';

export class DiscordBot {
  private client: Client;
  private interactionHandler: InteractionHandler;
  private messageHandler: MessageHandler;

  constructor() {
    this.client = new Client({
      intents: [
        GatewayIntentBits.Guilds,
        GatewayIntentBits.GuildMessages,
        GatewayIntentBits.MessageContent,
        GatewayIntentBits.DirectMessages
      ]
    });

    this.interactionHandler = new InteractionHandler(this.client);
    this.messageHandler = new MessageHandler(this.client, this.interactionHandler);

    this.setupEventListeners();
  }

  private setupEventListeners(): void {
    this.client.once(Events.ClientReady, async (readyClient) => {
      logger.info(`Logged in as ${readyClient.user.tag}!`);

      // Register slash commands
      await registerCommands(readyClient.user.id);

      logger.info('Bot is ready and commands are registered!');
    });

    this.client.on(Events.InteractionCreate, async (interaction) => {
      await this.interactionHandler.handleInteraction(interaction);
    });

    this.client.on(Events.MessageCreate, async (message) => {
      await this.messageHandler.handleMessage(message);
    });

    this.client.on(Events.Error, (error) => {
      logger.error('Discord client error:', error);
    });

    this.client.on(Events.Warn, (warning) => {
      logger.warn('Discord client warning:', warning);
    });
  }

  async start(): Promise<void> {
    try {
      // Connect to database
      await connectDatabase();

      // Login to Discord
      await this.client.login(env.DISCORD_TOKEN);
    } catch (error) {
      logger.error('Failed to start bot:', error);
      process.exit(1);
    }
  }

  async stop(): Promise<void> {
    logger.info('Shutting down bot...');
    this.client.destroy();
  }
}
