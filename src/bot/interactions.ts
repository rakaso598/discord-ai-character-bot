import {
  Client,
  Interaction,
  ChatInputCommandInteraction,
  ButtonInteraction,
  ModalSubmitInteraction,
  StringSelectMenuInteraction,
  EmbedBuilder
} from 'discord.js';
import { UserModel, Character, CharacterSchema } from '../db/models';
import { AICharacter } from '../ai/character';
import { UIComponents } from '../ui/components';
import { logger } from '../utils/logger';

export class InteractionHandler {
  private client: Client;
  private activeCharacters: Map<string, AICharacter> = new Map();

  constructor(client: Client) {
    this.client = client;
  }

  async handleInteraction(interaction: Interaction): Promise<void> {
    try {
      if (interaction.isChatInputCommand()) {
        await this.handleSlashCommand(interaction);
      } else if (interaction.isButton()) {
        await this.handleButton(interaction);
      } else if (interaction.isModalSubmit()) {
        await this.handleModal(interaction);
      } else if (interaction.isStringSelectMenu()) {
        await this.handleSelectMenu(interaction);
      }
    } catch (error) {
      logger.error('Error handling interaction:', error);
      if (interaction.isRepliable() && !interaction.replied && !interaction.deferred) {
        await interaction.reply({
          embeds: [UIComponents.createErrorEmbed('An error occurred while processing your request.')],
          ephemeral: true
        });
      }
    }
  }

  private async handleSlashCommand(interaction: ChatInputCommandInteraction): Promise<void> {
    const { commandName } = interaction;

    switch (commandName) {
      case 'create-character':
        await this.showCreateCharacterModal(interaction);
        break;
      case 'show-figure':
        await this.generateFigure(interaction);
        break;
      case 'customize-character':
        await this.showCharacterList(interaction);
        break;
      default:
        await interaction.reply({
          embeds: [UIComponents.createErrorEmbed('Unknown command.')],
          ephemeral: true
        });
    }
  }

  private async handleButton(interaction: ButtonInteraction): Promise<void> {
    const { customId } = interaction;

    switch (customId) {
      case 'create_character':
        await this.showCreateCharacterModal(interaction);
        break;
      case 'customize_character':
        await this.showCharacterList(interaction);
        break;
      case 'show_figure':
        await this.generateFigure(interaction);
        break;
      case 'character_list':
        await this.showCharacterList(interaction);
        break;
      default:
        await interaction.reply({
          embeds: [UIComponents.createErrorEmbed('Unknown button action.')],
          ephemeral: true
        });
    }
  }

  private async handleModal(interaction: ModalSubmitInteraction): Promise<void> {
    if (interaction.customId === 'character_creation_modal') {
      await this.createCharacter(interaction);
    }
  }

  private async handleSelectMenu(interaction: StringSelectMenuInteraction): Promise<void> {
    if (interaction.customId === 'character_select') {
      const selectedValue = interaction.values[0];
      if (selectedValue) {
        const parts = selectedValue.split('_');
        if (parts.length >= 2 && parts[1]) {
          const characterIndex = parseInt(parts[1]);
          await this.activateCharacter(interaction, characterIndex);
        }
      }
    }
  }

  private async showCreateCharacterModal(interaction: ChatInputCommandInteraction | ButtonInteraction): Promise<void> {
    const modal = UIComponents.createCharacterModal();
    await interaction.showModal(modal);
  }

  private async createCharacter(interaction: ModalSubmitInteraction): Promise<void> {
    const name = interaction.fields.getTextInputValue('character_name');
    const personality = interaction.fields.getTextInputValue('character_personality');
    const appearance = interaction.fields.getTextInputValue('character_appearance');

    try {
      const characterData = CharacterSchema.parse({
        name,
        personality,
        appearance,
        memory: [],
        figures: []
      });

      let userData = await UserModel.findOne({ userId: interaction.user.id });

      if (!userData) {
        userData = new UserModel({
          userId: interaction.user.id,
          characters: [characterData]
        });
      } else {
        userData.characters.push(characterData);
        userData.updatedAt = new Date();
      }

      await userData.save();

      const embed = UIComponents.createCharacterEmbed(characterData);
      const buttons = UIComponents.createCharacterButtons();

      await interaction.reply({
        embeds: [embed],
        components: [buttons],
        ephemeral: true
      });

      logger.info(`Character "${name}" created for user ${interaction.user.id}`);
    } catch (error) {
      logger.error('Error creating character:', error);
      await interaction.reply({
        embeds: [UIComponents.createErrorEmbed('Failed to create character. Please check your input.')],
        ephemeral: true
      });
    }
  }

  private async showCharacterList(interaction: ChatInputCommandInteraction | ButtonInteraction): Promise<void> {
    const userData = await UserModel.findOne({ userId: interaction.user.id });

    if (!userData || userData.characters.length === 0) {
      await interaction.reply({
        embeds: [UIComponents.createErrorEmbed('You don\'t have any characters yet. Create one first!')],
        ephemeral: true
      });
      return;
    }

    const selectMenu = UIComponents.createCharacterSelectMenu(userData.characters);

    await interaction.reply({
      content: 'Select a character to interact with:',
      components: [selectMenu],
      ephemeral: true
    });
  }

  private async activateCharacter(interaction: StringSelectMenuInteraction, characterIndex: number): Promise<void> {
    const userData = await UserModel.findOne({ userId: interaction.user.id });

    if (!userData || !userData.characters[characterIndex]) {
      await interaction.reply({
        embeds: [UIComponents.createErrorEmbed('Character not found.')],
        ephemeral: true
      });
      return;
    }

    const character = userData.characters[characterIndex];
    const aiCharacter = new AICharacter(character);
    this.activeCharacters.set(interaction.user.id, aiCharacter);

    const embed = new EmbedBuilder()
      .setTitle(`🤖 ${character.name} is now active!`)
      .setDescription(`${character.name} will now respond to your messages in this channel.`)
      .setColor(0x00FF00)
      .setTimestamp();

    await interaction.reply({
      embeds: [embed],
      ephemeral: true
    });

    logger.info(`Character "${character.name}" activated for user ${interaction.user.id}`);
  }

  private async generateFigure(interaction: ChatInputCommandInteraction | ButtonInteraction): Promise<void> {
    await interaction.deferReply({ ephemeral: true });

    const userData = await UserModel.findOne({ userId: interaction.user.id });

    if (!userData || userData.characters.length === 0) {
      await interaction.editReply({
        embeds: [UIComponents.createErrorEmbed('You don\'t have any characters yet. Create one first!')]
      });
      return;
    }

    // Use the first character for simplicity, or could be enhanced with character selection
    const character = userData.characters[0];
    if (!character) {
      await interaction.editReply({
        embeds: [UIComponents.createErrorEmbed('Character not found.')]
      });
      return;
    }

    const aiCharacter = new AICharacter(character);

    try {
      const imageUrl = await aiCharacter.generateFigureImage();

      if (imageUrl) {
        // Save the figure URL to the character
        character.figures.push(imageUrl);
        userData.markModified('characters');
        await userData.save();

        const embed = UIComponents.createFigureEmbed(character, imageUrl);
        await interaction.editReply({ embeds: [embed] });
      } else {
        await interaction.editReply({
          embeds: [UIComponents.createErrorEmbed('Failed to generate figure image. Please try again later.')]
        });
      }
    } catch (error) {
      logger.error('Error generating figure:', error);
      await interaction.editReply({
        embeds: [UIComponents.createErrorEmbed('Failed to generate figure image. Please try again later.')]
      });
    }
  }

  getActiveCharacter(userId: string): AICharacter | undefined {
    return this.activeCharacters.get(userId);
  }

  deactivateCharacter(userId: string): void {
    this.activeCharacters.delete(userId);
  }
}
