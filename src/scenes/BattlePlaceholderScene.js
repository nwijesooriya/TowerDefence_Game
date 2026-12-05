import Phaser from 'phaser';
import { GAME_HEIGHT, GAME_WIDTH } from '../config/gameConfig.js';
import { gameState } from '../systems/GameState.js';
import {
  UI_COLORS,
  createButton,
  createSettingsButton,
  drawMedievalBackdrop,
} from '../ui/uiComponents.js';

export class BattlePlaceholderScene extends Phaser.Scene {
  constructor() {
    super({ key: 'BattlePlaceholderScene' });
  }

  create() {
    drawMedievalBackdrop(this);

    const centerX = GAME_WIDTH / 2;
    const centerY = GAME_HEIGHT / 2;
    const ally = gameState.getSelectedTeam() === 'red' ? 'Red' : 'Blue';
    const enemy = gameState.getEnemyTeam() === 'red' ? 'Red' : 'Blue';

    this.add
      .rectangle(centerX, centerY, 640, 260, UI_COLORS.panelBg, 0.92)
      .setStrokeStyle(3, UI_COLORS.panelBorder);

    this.add
      .text(centerX, centerY - 65, `Level ${gameState.getCurrentLevel()} Prepared`, {
        fontFamily: 'Georgia, serif',
        fontSize: '36px',
        fontStyle: 'bold',
        color: UI_COLORS.textLight,
      })
      .setOrigin(0.5);

    this.add
      .text(centerX, centerY - 12, `Allies: ${ally}   |   Enemies: ${enemy}`, {
        fontFamily: 'Georgia, serif',
        fontSize: '22px',
        color: UI_COLORS.textGold,
      })
      .setOrigin(0.5);

    this.add
      .text(centerX, centerY + 30, 'Battlefield and combat will be implemented in upcoming phases.', {
        fontFamily: 'sans-serif',
        fontSize: '17px',
        color: UI_COLORS.textMuted,
      })
      .setOrigin(0.5);

    createButton(
      this,
      centerX,
      centerY + 86,
      220,
      50,
      'Main Menu',
      () => {
        this.scene.start('MainMenuScene');
      },
      { fontSize: '20px' }
    );

    createSettingsButton(this, GAME_WIDTH - 48, 48, 'BattlePlaceholderScene');
  }
}
