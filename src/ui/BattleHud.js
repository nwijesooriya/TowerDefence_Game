import { GAME_WIDTH } from '../config/gameConfig.js';
import { UI_COLORS, createSettingsButton } from './uiComponents.js';

export class BattleHud {
  constructor(scene, callerSceneKey) {
    this.scene = scene;

    // Top HUD bar background
    scene.add
      .rectangle(GAME_WIDTH / 2, 42, GAME_WIDTH - 32, 68, UI_COLORS.panelBg, 0.92)
      .setStrokeStyle(2, UI_COLORS.panelBorder)
      .setDepth(900);

    // Castle Health Bar (left)
    scene.add
      .text(36, 26, 'Castle Health', {
        fontFamily: 'Georgia, serif',
        fontSize: '16px',
        fontStyle: 'bold',
        color: UI_COLORS.textLight,
      })
      .setOrigin(0, 0.5)
      .setDepth(901);

    this.hpBarWidth = 240;
    this.hpBarHeight = 18;
    const barX = 36;
    const barY = 52;

    scene.add
      .rectangle(barX, barY, this.hpBarWidth, this.hpBarHeight, 0x171411)
      .setOrigin(0, 0.5)
      .setStrokeStyle(1.5, UI_COLORS.panelBorder)
      .setDepth(901);

    this.hpFill = scene.add
      .rectangle(barX + 2, barY, this.hpBarWidth - 4, this.hpBarHeight - 4, 0x4ca64c)
      .setOrigin(0, 0.5)
      .setDepth(901);

    this.hpText = scene.add
      .text(barX + this.hpBarWidth + 14, barY, '1000 / 1000', {
        fontFamily: 'sans-serif',
        fontSize: '16px',
        fontStyle: 'bold',
        color: UI_COLORS.textLight,
      })
      .setOrigin(0, 0.5)
      .setDepth(901);

    // Level & Wave Indicators (center)
    this.levelText = scene.add
      .text(GAME_WIDTH / 2 - 90, 42, 'Level 1 / 5', {
        fontFamily: 'Georgia, serif',
        fontSize: '22px',
        fontStyle: 'bold',
        color: UI_COLORS.textGold,
      })
      .setOrigin(0.5)
      .setDepth(901);

    this.waveText = scene.add
      .text(GAME_WIDTH / 2 + 95, 42, 'Wave 1 / 1', {
        fontFamily: 'Georgia, serif',
        fontSize: '22px',
        fontStyle: 'bold',
        color: UI_COLORS.textLight,
      })
      .setOrigin(0.5)
      .setDepth(901);

    // Settings gear (top-right)
    const settingsBtn = createSettingsButton(scene, GAME_WIDTH - 48, 42, callerSceneKey);
    settingsBtn.setDepth(901);
  }

  updateCastleHealth(castle) {
    const ratio = castle.getHealthRatio();
    this.hpFill.width = Math.max(0, (this.hpBarWidth - 4) * ratio);

    if (ratio > 0.5) {
      this.hpFill.setFillStyle(0x4ca64c);
    } else if (ratio > 0.25) {
      this.hpFill.setFillStyle(0xd4a024);
    } else {
      this.hpFill.setFillStyle(0xc43c35);
    }

    this.hpText.setText(`${Math.ceil(castle.hp)} / ${castle.maxHp}`);
  }

  setLevelAndWave(level, wave, totalWaves) {
    this.levelText.setText(`Level ${level} / 5`);
    this.waveText.setText(`Wave ${wave} / ${totalWaves}`);
  }
}
