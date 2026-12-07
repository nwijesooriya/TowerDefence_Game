import Phaser from 'phaser';
import { AUDIO_KEYS } from '../config/audioConfig.js';
import { GAME_HEIGHT, GAME_WIDTH } from '../config/gameConfig.js';
import { audioManager } from '../systems/AudioManager.js';
import {
  UI_COLORS,
  createButton,
  createSettingsButton,
  drawMedievalBackdrop,
} from '../ui/uiComponents.js';

export class MainMenuScene extends Phaser.Scene {
  constructor() {
    super({ key: 'MainMenuScene' });
  }

  create() {
    if (audioManager.hasAudio(AUDIO_KEYS.MUSIC_MENU)) {
      audioManager.playMusic(AUDIO_KEYS.MUSIC_MENU);
    } else {
      audioManager.stopMusic();
    }

    drawMedievalBackdrop(this);

    const centerX = GAME_WIDTH / 2;
    const centerY = GAME_HEIGHT / 2;

    // Decorative title banner
    this.add
      .rectangle(centerX, centerY - 120, 660, 140, UI_COLORS.panelBg, 0.92)
      .setStrokeStyle(3, UI_COLORS.panelBorder);

    this.add
      .text(centerX, centerY - 138, 'Medieval Castle Defence', {
        fontFamily: 'Georgia, serif',
        fontSize: '46px',
        fontStyle: 'bold',
        color: UI_COLORS.textLight,
      })
      .setOrigin(0.5);

    this.add
      .text(centerX, centerY - 82, 'Command your garrison and hold the great gate', {
        fontFamily: 'Georgia, serif',
        fontSize: '20px',
        color: UI_COLORS.textGold,
      })
      .setOrigin(0.5);

    createButton(
      this,
      centerX,
      centerY + 40,
      260,
      64,
      'Start Game',
      () => {
        this.scene.start('TeamSelectScene');
      },
      { fontSize: '28px' }
    );

    createSettingsButton(this, GAME_WIDTH - 48, 48, 'MainMenuScene');
  }
}
