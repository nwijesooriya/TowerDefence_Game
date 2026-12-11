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
        this.scene.start('BattleScene');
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

    // Card shadow for depth
    const cardShadow = this.add
      .rectangle(4, 4, 270, 250, 0x0a0908, 0.5);

    const cardBg = this.add
      .rectangle(0, 0, 270, 250, UI_COLORS.panelBg, 0.95)
      .setStrokeStyle(3, UI_COLORS.panelBorder)
      .setInteractive({ useHandCursor: true });

    // Inner border highlight
    const innerBorder = this.add
      .rectangle(0, 0, 260, 240, 0x000000, 0)
      .setStrokeStyle(1, 0xffffff, 0.1);

    // Draw detailed castle instead of shield
    const castleGraphics = this.add.graphics();
    this.drawTeamCastle(castleGraphics, baseColor, highlightColor);

    const titleText = this.add
      .text(0, 78, title, {
        fontFamily: 'Georgia, serif',
        fontSize: '26px',
        fontStyle: 'bold',
        color: UI_COLORS.textLight,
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

    const selectedBadge = this.add
      .text(0, 108, 'SELECTED', {
        fontFamily: 'sans-serif',
        fontSize: '15px',
        fontStyle: 'bold',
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

    container.add([cardShadow, cardBg, innerBorder, castleGraphics, titleText, selectedBadge]);

    cardBg.on('pointerover', () => {
      if (gameState.getSelectedTeam() !== teamKey) {
        cardBg.setStrokeStyle(3, highlightColor);
        innerBorder.setStrokeStyle(1, highlightColor, 0.3);
      }
      cardShadow.setPosition(5, 5);
      container.setScale(1.04);
    });

    cardBg.on('pointerout', () => {
      cardShadow.setPosition(4, 4);
      container.setScale(1);
      this.refreshSelectionVisuals();
    });

    cardBg.on('pointerdown', () => {
      cardShadow.setPosition(1, 1);
      container.setScale(0.98);
    });

    cardBg.on('pointerup', () => {
      cardShadow.setPosition(5, 5);
      container.setScale(1.04);
      gameState.setSelectedTeam(teamKey);
      this.refreshSelectionVisuals();
    });

    return { container, cardBg, selectedBadge, highlightColor, cardShadow, innerBorder };
  }

  drawTeamCastle(g, teamColor, trimColor) {
    // Main castle keep
    g.fillStyle(0x6d685f, 1);
    g.fillRect(-35, -85, 70, 100);
    g.lineStyle(2, 0x45413b, 1);
    g.strokeRect(-35, -85, 70, 100);

    // Keep roof
    g.fillStyle(0x4a3b31, 1);
    g.fillTriangle(-40, -85, 0, -115, 40, -85);

    // Side towers
    g.fillStyle(0x6d685f, 1);
    g.fillRect(-55, -75, 25, 90);
    g.fillRect(30, -75, 25, 90);
    g.lineStyle(2, 0x45413b, 1);
    g.strokeRect(-55, -75, 25, 90);
    g.strokeRect(30, -75, 25, 90);

    // Tower roofs
    g.fillStyle(0x4a3b31, 1);
    g.fillTriangle(-60, -75, -42, -95, -25, -75);
    g.fillTriangle(25, -75, 42, -95, 60, -75);

    // Battlements on main keep
    for (let bx = -30; bx <= 25; bx += 18) {
      g.fillStyle(0x6d685f, 1);
      g.fillRect(bx, -92, 10, 12);
      g.lineStyle(1, 0x45413b, 1);
      g.strokeRect(bx, -92, 10, 12);
    }

    // Battlements on towers
    for (let bx = -50; bx <= -40; bx += 15) {
      g.fillRect(bx, -82, 8, 10);
    }
    for (let bx = 35; bx <= 45; bx += 15) {
      g.fillRect(bx, -82, 8, 10);
    }

    // Castle gate
    g.fillStyle(0x5a3a22, 1);
    g.fillRoundedRect(-12, -20, 24, 35, { tl: 12, tr: 12, bl: 0, br: 0 });
    g.lineStyle(2, 0x2f2319, 1);
    g.strokeRoundedRect(-12, -20, 24, 35, { tl: 12, tr: 12, bl: 0, br: 0 });

    // Team-coloured banners
    g.fillStyle(teamColor, 1);
    g.fillRect(-5, -105, 4, 25);
    g.fillTriangle(-1, -105, 20, -100, -1, -85);
    g.lineStyle(1, trimColor, 1);
    g.strokeTriangle(-1, -105, 20, -100, -1, -85);

    // Windows
    g.fillStyle(0x2b2722, 1);
    g.fillRect(-15, -70, 6, 10);
    g.fillRect(9, -70, 6, 10);
    g.fillRect(-10, -50, 5, 8);
    g.fillRect(5, -50, 5, 8);
  }

  refreshSelectionVisuals() {
    const selected = gameState.getSelectedTeam();
    const enemy = gameState.getEnemyTeam();

    for (const [key, card] of Object.entries(this.teamCards)) {
      const isSelected = key === selected;
      card.selectedBadge.setVisible(isSelected);
      card.cardBg.setStrokeStyle(isSelected ? 4 : 2, isSelected ? UI_COLORS.buttonBorder : 0x6b5f50);
      card.cardBg.setFillStyle(isSelected ? 0x383028 : UI_COLORS.panelBg, 0.96);
      card.innerBorder.setStrokeStyle(isSelected ? 2 : 1, isSelected ? UI_COLORS.buttonBorder : 0xffffff, isSelected ? 0.2 : 0.1);
    }

    const formatTeam = (t) => (t === 'red' ? 'Red' : 'Blue');
    this.selectionInfoText.setText(
      `Allied Army: ${formatTeam(selected)}   |   Enemy Army: ${formatTeam(enemy)}`
    );
  }
}
