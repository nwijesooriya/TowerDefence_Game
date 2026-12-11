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

    // Add king and troops in the background
    this.drawMainMenuCharacters(centerX, centerY);

    // Decorative title banner with shadow
    this.add
      .rectangle(centerX + 4, centerY - 116, 660, 140, 0x0a0908, 0.5);

    this.add
      .rectangle(centerX, centerY - 120, 660, 140, UI_COLORS.panelBg, 0.92)
      .setStrokeStyle(3, UI_COLORS.panelBorder);

    // Inner border highlight
    this.add
      .rectangle(centerX, centerY - 120, 650, 130, 0x000000, 0)
      .setStrokeStyle(1, 0xffffff, 0.1);

    this.add
      .text(centerX, centerY - 138, 'Medieval Castle Defence', {
        fontFamily: 'Georgia, serif',
        fontSize: '46px',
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

    this.add
      .text(centerX, centerY - 82, 'Command your garrison and hold the great gate', {
        fontFamily: 'Georgia, serif',
        fontSize: '20px',
        color: UI_COLORS.textGold,
        shadow: {
          offsetX: 1,
          offsetY: 1,
          color: '#000000',
          blur: 2,
          stroke: false,
          fill: true
        }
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

  drawMainMenuCharacters(centerX, centerY) {
    // Draw king in the center (behind the title)
    const kingContainer = this.add.container(centerX, centerY + 180);
    const kingGraphics = this.add.graphics();
    this.drawKing(kingGraphics, 0x8b4513);
    kingContainer.add(kingGraphics);
    kingContainer.setScale(0.9);

    // Draw infantry on left
    const infantryContainer = this.add.container(centerX - 200, centerY + 200);
    const infantryGraphics = this.add.graphics();
    this.drawInfantry(infantryGraphics, 0xb8332a);
    infantryContainer.add(infantryGraphics);
    infantryContainer.setScale(0.7);

    // Draw cavalry on right
    const cavalryContainer = this.add.container(centerX + 200, centerY + 200);
    const cavalryGraphics = this.add.graphics();
    this.drawCavalry(cavalryGraphics, 0x2a62b8);
    cavalryContainer.add(cavalryGraphics);
    cavalryContainer.setScale(0.7);

    // Draw archer between infantry and king
    const archerContainer = this.add.container(centerX - 100, centerY + 210);
    const archerGraphics = this.add.graphics();
    this.drawArcher(archerGraphics, 0xb8332a);
    archerContainer.add(archerGraphics);
    archerContainer.setScale(0.65);

    // Draw archer between cavalry and king
    const archerContainer2 = this.add.container(centerX + 100, centerY + 210);
    const archerGraphics2 = this.add.graphics();
    this.drawArcher(archerGraphics2, 0x2a62b8);
    archerContainer2.add(archerGraphics2);
    archerContainer2.setScale(0.65);

    // Add subtle animation
    this.tweens.add({
      targets: kingContainer,
      y: kingContainer.y - 5,
      duration: 1500,
      yoyo: true,
      repeat: -1,
      ease: 'Sine.easeInOut',
    });
  }

  drawKing(g, robeColor) {
    // Royal cape
    g.fillStyle(0x4f1d2e, 1);
    g.fillTriangle(-50, 55, 50, 55, 0, -25);

    // Royal tunic / robe
    g.fillStyle(robeColor, 1);
    g.fillRoundedRect(-28, -20, 56, 75, 8);
    g.lineStyle(2, 0xe5c16c, 1);
    g.strokeRoundedRect(-28, -20, 56, 75, 8);

    // Golden sash & belt
    g.fillStyle(0xe5c16c, 1);
    g.fillRect(-28, 15, 56, 6);

    // Head & beard
    g.fillStyle(0xd9b58e, 1);
    g.fillCircle(0, -38, 17);
    g.fillStyle(0x523b28, 1);
    g.fillRoundedRect(-14, -33, 28, 18, 8);

    // Eyes
    g.fillStyle(0x241d17, 1);
    g.fillCircle(-6, -41, 2.5);
    g.fillCircle(6, -41, 2.5);

    // Golden Crown
    g.fillStyle(0xf0c74b, 1);
    g.fillRect(-18, -58, 36, 12);
    g.fillTriangle(-18, -58, -12, -72, -6, -58);
    g.fillTriangle(-6, -58, 0, -76, 6, -58);
    g.fillTriangle(6, -58, 12, -72, 18, -58);
    g.fillStyle(0xc93838, 1);
    g.fillCircle(0, -53, 4);

    // Golden Sceptre
    g.fillStyle(0xd4af37, 1);
    g.fillRect(32, -45, 6, 85);
    g.fillCircle(35, -50, 9);
  }

  drawInfantry(g, teamColor) {
    const trimColor = 0xe5c16c;
    // Legs
    g.fillStyle(0x3a322c, 1);
    g.fillRect(-5, -10, 4, 10);
    g.fillRect(2, -10, 4, 10);
    // Tunic
    g.fillStyle(teamColor, 1);
    g.fillRoundedRect(-8, -28, 16, 19, 3);
    g.fillStyle(0x8e9296, 1);
    g.fillRect(-7, -27, 14, 7);
    // Helmet
    g.fillStyle(0xd6b48e, 1);
    g.fillCircle(0, -34, 5.5);
    g.fillStyle(0x7c8288, 1);
    g.fillRoundedRect(-6, -40, 12, 7, 3);
    // Sword
    g.fillStyle(0x4a3420, 1);
    g.fillRect(6, -24, 5, 3);
    g.fillStyle(0xd9dee3, 1);
    g.fillRect(9, -38, 3, 16);
    // Shield
    g.fillStyle(teamColor, 1);
    g.fillRoundedRect(2, -26, 10, 14, 2);
    g.lineStyle(1.5, trimColor, 1);
    g.strokeRoundedRect(2, -26, 10, 14, 2);
  }

  drawCavalry(g, teamColor) {
    const trimColor = 0xe5c16c;
    // Horse legs
    g.fillStyle(0x523620, 1);
    g.fillRect(-13, -12, 4, 12);
    g.fillRect(-6, -12, 4, 12);
    g.fillRect(5, -12, 4, 12);
    g.fillRect(11, -12, 4, 12);
    // Horse body
    g.fillStyle(0x6e472b, 1);
    g.fillRoundedRect(-15, -24, 30, 14, 5);
    g.fillRect(10, -33, 8, 13);
    g.fillRoundedRect(12, -35, 11, 7, 3);
    // Saddlecloth
    g.fillStyle(teamColor, 1);
    g.fillRect(-9, -24, 16, 8);
    g.lineStyle(1, trimColor, 1);
    g.strokeRect(-9, -24, 16, 8);
    // Rider
    g.fillStyle(teamColor, 1);
    g.fillRoundedRect(-6, -39, 12, 16, 3);
    g.fillStyle(0x8e9296, 1);
    g.fillCircle(0, -45, 5.5);
    // Lance
    g.fillStyle(0x4e351f, 1);
    g.fillRect(-4, -33, 32, 3);
    g.fillStyle(0xe2e7ec, 1);
    g.fillTriangle(28, -35, 36, -31.5, 28, -28);
  }

  drawArcher(g, teamColor) {
    const trimColor = 0xe5c16c;
    // Legs
    g.fillStyle(0x3b352c, 1);
    g.fillRect(-4, -10, 3.5, 10);
    g.fillRect(1.5, -10, 3.5, 10);
    // Quiver
    g.fillStyle(0x5c3e24, 1);
    g.fillRect(-9, -29, 4, 12);
    // Tunic
    g.fillStyle(teamColor, 1);
    g.fillRoundedRect(-7, -27, 14, 18, 3);
    // Head
    g.fillStyle(0xd6b48e, 1);
    g.fillCircle(1, -33, 5);
    g.fillStyle(teamColor, 1);
    g.fillTriangle(-7, -28, 0, -41, 5, -34);
    // Bow
    g.lineStyle(2.5, 0x6b4523, 1);
    g.beginPath();
    g.arc(6, -22, 13, -1.1, 1.1, false);
    g.strokePath();
    g.lineStyle(1, trimColor, 0.85);
    g.lineBetween(11, -33, 11, -11);
    // Arrow
    g.lineStyle(1.5, 0xdedede, 1);
    g.lineBetween(4, -22, 17, -22);
  }
}
