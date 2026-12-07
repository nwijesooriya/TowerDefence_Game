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
    const centerX = GAME_WIDTH / 2;
    const centerY = GAME_HEIGHT / 2;

    // Input-blocking overlay behind the settings panel
    this.add
      .rectangle(centerX, centerY, GAME_WIDTH, GAME_HEIGHT, 0x000000, 0.65)
      .setInteractive();

    this.add
      .rectangle(centerX, centerY, 520, 380, UI_COLORS.panelBg, 0.98)
      .setStrokeStyle(3, UI_COLORS.panelBorder);

    this.add
      .text(centerX, centerY - 140, 'Settings', {
        fontFamily: 'Georgia, serif',
        fontSize: '34px',
        fontStyle: 'bold',
        color: UI_COLORS.textLight,
      })
      .setOrigin(0.5);

    createVolumeSlider(
      this,
      centerX,
      centerY - 45,
      380,
      'Music Volume',
      settingsManager.getMusicVolume(),
      (value) => settingsManager.setMusicVolume(value)
    );

    createVolumeSlider(
      this,
      centerX,
      centerY + 45,
      380,
      'Sound Effects Volume',
      settingsManager.getSfxVolume(),
      (value) => settingsManager.setSfxVolume(value)
    );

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
          if (callerSceneKey === 'BattleScene') {
            audioManager.resumeMusic();
          }
        }
        this.scene.stop();
      },
      { fontSize: '22px' }
    );
  }
}
