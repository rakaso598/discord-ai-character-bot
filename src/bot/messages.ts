import { Client, Message } from 'discord.js';
import { InteractionHandler } from './interactions';
import { logger } from '../utils/logger';

export class MessageHandler {
  private client: Client;
  private interactionHandler: InteractionHandler;

  constructor(client: Client, interactionHandler: InteractionHandler) {
    this.client = client;
    this.interactionHandler = interactionHandler;
  }

  async handleMessage(message: Message): Promise<void> {
    // Ignore bot messages
    if (message.author.bot) return;

    // Check if user has an active character
    const activeCharacter = this.interactionHandler.getActiveCharacter(message.author.id);

    if (activeCharacter) {
      try {
        // Generate AI response
        const response = await activeCharacter.generateResponse(message.content);

        // Send the response
        await message.reply(response);

        logger.debug(`AI character responded to ${message.author.id}: ${response}`);
      } catch (error) {
        logger.error('Error generating AI response:', error);
        await message.reply('Sorry, I\'m having trouble thinking right now. Please try again later.');
      }
    }

    // Handle specific bot mentions or commands
    if (message.mentions.has(this.client.user!)) {
      await this.handleMention(message);
    }
  }

  private async handleMention(message: Message): Promise<void> {
    const content = message.content.toLowerCase();

    if (content.includes('help')) {
      await message.reply({
        content: `Hello! I'm your AI Character Companion bot. Here's what I can do:
        
🌟 **Commands:**
• \`/create-character\` - Create a new AI character
• \`/customize-character\` - Manage your characters
• \`/show-figure\` - Generate character artwork

💡 **Tips:**
• Create a character first, then select it to start chatting!
• Your character will remember your conversations
• Use buttons and menus for easy interaction

Let's create your perfect AI companion! ✨`
      });
    } else {
      await message.reply({
        content: 'Hello! Use `/create-character` to get started, or mention me with "help" for more information! ✨'
      });
    }
  }
}
