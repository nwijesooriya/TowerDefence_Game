import Phaser from 'phaser';
import { GAME_HEIGHT, GAME_WIDTH } from '../config/gameConfig.js';
import { audioManager } from '../systems/AudioManager.js';
import { settingsManager } from '../systems/SettingsManager.js';
import { UI_COLORS, createButton, createVolumeSlider } from '../ui/uiComponents.js';

export class SettingsScene extends Phaser.Scene {
  constructor() {
    super({ key: 'SettingsScene' });
  }

  create(data = {}) {
    this.scene.bringToTop();
    const callerSceneKey = data.callerSceneKey;
    const isInBattle = callerSceneKey === 'BattleScene';
    const centerX = GAME_WIDTH / 2;
    const centerY = GAME_HEIGHT / 2;
    const panelHeight = isInBattle ? 450 : 380;

    // Input-blocking overlay behind the settings panel
    this.add
      .rectangle(centerX, centerY, GAME_WIDTH, GAME_HEIGHT, 0x000000, 0.65)
      .setInteractive();

    // Panel shadow
    this.add
      .rectangle(centerX + 6, centerY + 6, 540, panelHeight, 0x0a0908, 0.5);

    this.add
      .rectangle(centerX, centerY, 540, panelHeight, UI_COLORS.panelBg, 0.98)
      .setStrokeStyle(3, UI_COLORS.panelBorder);

    // Inner border highlight
    this.add
      .rectangle(centerX, centerY, 530, panelHeight - 10, 0x000000, 0)
      .setStrokeStyle(1, 0xffffff, 0.1);

    this.add
      .text(centerX, centerY - panelHeight / 2 + 48, 'Settings', {
        fontFamily: 'Georgia, serif',
        fontSize: '34px',
        fontStyle: 'bold',
        color: UI_COLORS.textLight,
        shadow: {
          offsetX: 2,
          offsetY: 2,
          color: '#000000',
          blur: 3,
          stroke: false,
          fill: true
        }
      })
      .setOrigin(0.5);

    // Decorative line under title
    this.add
      .rectangle(centerX, centerY - panelHeight / 2 + 72, 200, 2, UI_COLORS.buttonBorder, 0.6);

    const sliderOffset = isInBattle ? -70 : -45;

    createVolumeSlider(
      this,
      centerX,
      centerY + sliderOffset,
      380,
      'Music Volume',
      settingsManager.getMusicVolume(),
      (value) => settingsManager.setMusicVolume(value)
    );

    createVolumeSlider(
      this,
      centerX,
      centerY + sliderOffset + 88,
      380,
      'Sound Effects Volume',
      settingsManager.getSfxVolume(),
      (value) => settingsManager.setSfxVolume(value)
    );

    if (isInBattle) {
      createButton(
        this,
        centerX - 115,
        centerY + 105,
        200,
        48,
        'Restart Level',
        () => {
          audioManager.stopAllSfx();
          this.scene.stop('BattleScene');
          this.scene.start('BattleScene');
        },
        { fontSize: '20px' }
      );

      createButton(
        this,
        centerX + 115,
        centerY + 105,
        200,
        48,
        'Main Menu',
        () => {
          audioManager.stopAllSfx();
          audioManager.stopMusic();
          this.scene.stop('BattleScene');
          this.scene.start('MainMenuScene');
        },
        { fontSize: '20px' }
      );

      createButton(
        this,
        centerX,
        centerY + 170,
        200,
        48,
        'Close',
        () => {
          this.scene.resume(callerSceneKey);
          this.scene.stop();
        },
        { fontSize: '22px' }
      );
    } else {
      createButton(
        this,
        centerX,
        centerY + 135,
        180,
        50,
        'Close',
        () => {
          if (callerSceneKey) {
            this.scene.resume(callerSceneKey);
          }
          this.scene.stop();
        },
        { fontSize: '22px' }
      );
    }
  }
}
