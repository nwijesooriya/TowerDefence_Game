import Phaser from 'phaser';
import { GAME_HEIGHT, GAME_WIDTH } from '../config/gameConfig.js';
import { gameState } from '../systems/GameState.js';
import {
  UI_COLORS,
  createButton,
  createSettingsButton,
  drawMedievalBackdrop,
} from '../ui/uiComponents.js';

export class TeamSelectScene extends Phaser.Scene {
  constructor() {
    super({ key: 'TeamSelectScene' });
    this.teamCards = {};
    this.selectionInfoText = null;
  }

  create() {
    drawMedievalBackdrop(this);

    const centerX = GAME_WIDTH / 2;

    this.add
      .text(centerX, 95, 'Select Your Army Colour', {
        fontFamily: 'Georgia, serif',
        fontSize: '40px',
        fontStyle: 'bold',
        color: UI_COLORS.textLight,
      })
      .setOrigin(0.5);

    this.add
      .text(centerX, 142, 'Your chosen banner leads the castle defence. The enemy marches under the rival colour.', {
        fontFamily: 'sans-serif',
        fontSize: '18px',
        color: UI_COLORS.textMuted,
      })
      .setOrigin(0.5);

    this.teamCards.red = this.createTeamCard(
      centerX - 180,
      335,
      'red',
      'Red Army',
      UI_COLORS.redTeam,
      UI_COLORS.redTeamHighlight
    );

    this.teamCards.blue = this.createTeamCard(
      centerX + 180,
      335,
      'blue',
      'Blue Army',
      UI_COLORS.blueTeam,
      UI_COLORS.blueTeamHighlight
    );

    this.selectionInfoText = this.add
      .text(centerX, 495, '', {
        fontFamily: 'Georgia, serif',
        fontSize: '20px',
        color: UI_COLORS.textGold,
      })
      .setOrigin(0.5);

    createButton(
      this,
      centerX + 110,
      580,
      240,
      58,
      'Start Battle',
      () => {
        gameState.prepareNewCampaign();
        this.scene.start('BattlePlaceholderScene');
      },
      { fontSize: '24px' }
    );

    createButton(
      this,
      centerX - 150,
      580,
      180,
      58,
      'Back',
      () => {
        this.scene.start('MainMenuScene');
      },
      { fontSize: '22px' }
    );

    createSettingsButton(this, GAME_WIDTH - 48, 48, 'TeamSelectScene');

    this.refreshSelectionVisuals();
  }

  createTeamCard(x, y, teamKey, title, baseColor, highlightColor) {
    const container = this.add.container(x, y);

    const cardBg = this.add
      .rectangle(0, 0, 270, 230, UI_COLORS.panelBg, 0.95)
      .setStrokeStyle(3, UI_COLORS.panelBorder)
      .setInteractive({ useHandCursor: true });

    // Simple medieval shield emblem
    const shield = this.add.graphics();
    shield.fillStyle(baseColor, 1);
    shield.fillRoundedRect(-44, -76, 88, 72, 10);
    shield.fillTriangle(-44, -14, 44, -14, 0, 32);
    shield.lineStyle(3, 0xe5c16c, 1);
    shield.strokeRoundedRect(-44, -76, 88, 72, 10);

    const titleText = this.add
      .text(0, 58, title, {
        fontFamily: 'Georgia, serif',
        fontSize: '26px',
        fontStyle: 'bold',
        color: UI_COLORS.textLight,
      })
      .setOrigin(0.5);

    const selectedBadge = this.add
      .text(0, 92, 'SELECTED', {
        fontFamily: 'sans-serif',
        fontSize: '15px',
        fontStyle: 'bold',
        color: UI_COLORS.textGold,
      })
      .setOrigin(0.5);

    container.add([cardBg, shield, titleText, selectedBadge]);

    cardBg.on('pointerover', () => {
      if (gameState.getSelectedTeam() !== teamKey) {
        cardBg.setStrokeStyle(3, highlightColor);
      }
      container.setScale(1.03);
    });

    cardBg.on('pointerout', () => {
      container.setScale(1);
      this.refreshSelectionVisuals();
    });

    cardBg.on('pointerup', () => {
      gameState.setSelectedTeam(teamKey);
      this.refreshSelectionVisuals();
    });

    return { container, cardBg, selectedBadge, highlightColor };
  }

  refreshSelectionVisuals() {
    const selected = gameState.getSelectedTeam();
    const enemy = gameState.getEnemyTeam();

    for (const [key, card] of Object.entries(this.teamCards)) {
      const isSelected = key === selected;
      card.selectedBadge.setVisible(isSelected);
      card.cardBg.setStrokeStyle(isSelected ? 4 : 2, isSelected ? UI_COLORS.buttonBorder : 0x6b5f50);
      card.cardBg.setFillStyle(isSelected ? 0x383028 : UI_COLORS.panelBg, 0.96);
    }

    const formatTeam = (t) => (t === 'red' ? 'Red' : 'Blue');
    this.selectionInfoText.setText(
      `Allied Army: ${formatTeam(selected)}   |   Enemy Army: ${formatTeam(enemy)}`
    );
  }
}
