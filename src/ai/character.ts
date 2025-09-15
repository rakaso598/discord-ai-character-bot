import OpenAI from 'openai';
import { env } from '../utils/env';
import { Character } from '../db/models';
import { logger } from '../utils/logger';

const openai = new OpenAI({
  apiKey: env.AI_API_KEY,
});

export class AICharacter {
  private character: Character;

  constructor(character: Character) {
    this.character = character;
  }

  async generateResponse(userMessage: string, context?: string): Promise<string> {
    try {
      const systemPrompt = this.buildSystemPrompt();
      const messages: OpenAI.Chat.Completions.ChatCompletionMessageParam[] = [
        { role: 'system' as const, content: systemPrompt },
        ...(context ? [{ role: 'assistant' as const, content: `Context: ${context}` }] : []),
        { role: 'user' as const, content: userMessage }
      ];

      const response = await openai.chat.completions.create({
        model: 'gpt-3.5-turbo',
        messages,
        max_tokens: 150,
        temperature: 0.8,
      });

      const aiResponse = response.choices[0]?.message?.content || 'Sorry, I couldn\'t generate a response.';

      // Add to memory
      this.addToMemory(`User: ${userMessage}\nMe: ${aiResponse}`);

      return aiResponse;
    } catch (error) {
      logger.error('Failed to generate AI response:', error);
      return 'Sorry, I\'m having trouble thinking right now. Please try again later.';
    }
  }

  private buildSystemPrompt(): string {
    const recentMemory = this.character.memory.slice(-5).join('\n');

    return `You are ${this.character.name}, a character with the following traits:
Personality: ${this.character.personality}
Appearance: ${this.character.appearance}

Please respond as this character would, staying true to their personality. Keep responses conversational and under 150 words.

Recent conversation memory:
${recentMemory}

Remember to stay in character and be engaging!`;
  }

  private addToMemory(interaction: string): void {
    this.character.memory.push(interaction);
    // Keep only last 10 interactions to prevent memory overflow
    if (this.character.memory.length > 10) {
      this.character.memory = this.character.memory.slice(-10);
    }
  }

  async generateFigureImage(prompt?: string): Promise<string> {
    try {
      const imagePrompt = prompt || `${this.character.appearance}, high quality anime art style, detailed character illustration`;

      const response = await openai.images.generate({
        model: 'dall-e-3',
        prompt: imagePrompt,
        size: '1024x1024',
        quality: 'standard',
        n: 1,
      });

      return response.data?.[0]?.url || '';
    } catch (error) {
      logger.error('Failed to generate figure image:', error);
      return '';
    }
  }

  getCharacter(): Character {
    return this.character;
  }

  updateCharacter(updates: Partial<Character>): void {
    this.character = { ...this.character, ...updates, updatedAt: new Date() };
  }
}
