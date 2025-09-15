import { DiscordBot } from './bot/client';
import { logger } from './utils/logger';

async function main(): Promise<void> {
  logger.info('Starting AI Character Companion Discord Bot...');

  const bot = new DiscordBot();

  // Handle graceful shutdown
  process.on('SIGINT', async () => {
    logger.info('Received SIGINT, shutting down gracefully...');
    await bot.stop();
    process.exit(0);
  });

  process.on('SIGTERM', async () => {
    logger.info('Received SIGTERM, shutting down gracefully...');
    await bot.stop();
    process.exit(0);
  });

  // Start the bot
  await bot.start();
}

// Run the application
main().catch((error) => {
  logger.error('Fatal error starting application:', error);
  process.exit(1);
});