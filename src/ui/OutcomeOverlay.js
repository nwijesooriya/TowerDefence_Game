import { GAME_HEIGHT, GAME_WIDTH } from '../config/gameConfig.js';
import { UI_COLORS, createButton } from './uiComponents.js';

export function showDefeatOverlay(scene, { onRetry, onMainMenu }) {
  const centerX = GAME_WIDTH / 2;
  const centerY = GAME_HEIGHT / 2;

  const container = scene.add.container(0, 0).setDepth(2000);

  const backdrop = scene.add
    .rectangle(centerX, centerY, GAME_WIDTH, GAME_HEIGHT, 0x000000, 0.75)
    .setInteractive();

  // Panel shadow
  const panelShadow = scene.add
    .rectangle(centerX + 6, centerY + 6, 500, 280, 0x0a0908, 0.6);

  const panel = scene.add
    .rectangle(centerX, centerY, 500, 280, UI_COLORS.panelBg, 0.98)
    .setStrokeStyle(3, 0xb8332a);

  // Inner border with red accent
  const innerBorder = scene.add
    .rectangle(centerX, centerY, 490, 270, 0x000000, 0)
    .setStrokeStyle(1, 0xb8332a, 0.3);

  // Decorative broken shield icon
  const shieldIcon = scene.add.graphics();
  shieldIcon.fillStyle(0xb8332a, 0.8);
  shieldIcon.fillRoundedRect(centerX - 25, centerY - 115, 50, 40, 8);
  shieldIcon.fillTriangle(centerX - 25, centerY - 75, centerX + 25, centerY - 75, centerX, centerY - 55);
  // Crack in shield
  shieldIcon.lineStyle(2, 0x000000, 0.5);
  shieldIcon.strokeLineShape(new Phaser.Geom.Line(centerX - 15, centerY - 105, centerX, centerY - 85));
  shieldIcon.strokeLineShape(new Phaser.Geom.Line(centerX, centerY - 85, centerX + 15, centerY - 95));

  const title = scene.add
    .text(centerX, centerY - 72, 'Defeat', {
      fontFamily: 'Georgia, serif',
      fontSize: '42px',
      fontStyle: 'bold',
      color: '#e6675c',
      shadow: {
        offsetX: 2,
        offsetY: 2,
        color: '#000000',
        blur: 4,
        stroke: false,
        fill: true
      }
    })
    .setOrigin(0.5);

  const subtitle = scene.add
    .text(centerX, centerY - 20, 'The great gate has fallen!', {
      fontFamily: 'Georgia, serif',
      fontSize: '20px',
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

  const retryBtn = createButton(
    scene,
    centerX - 110,
    centerY + 65,
    185,
    50,
    'Retry Level',
    onRetry,
    { fontSize: '20px' }
  );

  const menuBtn = createButton(
    scene,
    centerX + 110,
    centerY + 65,
    185,
    50,
    'Main Menu',
    onMainMenu,
    { fontSize: '20px' }
  );

  container.add([backdrop, panelShadow, panel, innerBorder, shieldIcon, title, subtitle, retryBtn.container, menuBtn.container]);

  // Fade in animation
  container.setAlpha(0);
  scene.tweens.add({
    targets: container,
    alpha: 1,
    duration: 400,
    ease: 'Sine.easeOut',
  });

  return container;
}

export function showLevelVictoryOverlay(scene, { levelNumber, onNextLevel, onMainMenu }) {
  const centerX = GAME_WIDTH / 2;
  const centerY = GAME_HEIGHT / 2;

  const container = scene.add.container(0, 0).setDepth(2000);

  const backdrop = scene.add
    .rectangle(centerX, centerY, GAME_WIDTH, GAME_HEIGHT, 0x000000, 0.7)
    .setInteractive();

  // Panel shadow
  const panelShadow = scene.add
    .rectangle(centerX + 8, centerY + 8, 560, 320, 0x0a0908, 0.6);

  const panel = scene.add
    .rectangle(centerX, centerY, 560, 320, UI_COLORS.panelBg, 0.98)
    .setStrokeStyle(3, UI_COLORS.panelBorder);

  // Inner border with gold accent
  const innerBorder = scene.add
    .rectangle(centerX, centerY, 550, 310, 0x000000, 0)
    .setStrokeStyle(1, UI_COLORS.textGold, 0.3);

  // Decorative corner accents
  const cornerSize = 35;
  const cornerGraphics = scene.add.graphics();
  cornerGraphics.lineStyle(3, UI_COLORS.textGold, 0.8);
  cornerGraphics.strokeRect(centerX - 270, centerY - 150, cornerSize, cornerSize);
  cornerGraphics.strokeRect(centerX + 235, centerY - 150, cornerSize, cornerSize);
  cornerGraphics.strokeRect(centerX - 270, centerY + 115, cornerSize, cornerSize);
  cornerGraphics.strokeRect(centerX + 235, centerY + 115, cornerSize, cornerSize);

  // Decorative shield icon - positioned higher to avoid text overlap
  const shieldIcon = scene.add.graphics();
  shieldIcon.fillStyle(UI_COLORS.textGold, 0.8);
  shieldIcon.fillRoundedRect(centerX - 25, centerY - 135, 50, 40, 8);
  shieldIcon.fillTriangle(centerX - 25, centerY - 95, centerX + 25, centerY - 95, centerX, centerY - 75);
  shieldIcon.lineStyle(2, 0xc93838, 1);
  shieldIcon.strokeRoundedRect(centerX - 25, centerY - 135, 50, 40, 8);
  shieldIcon.strokeTriangle(centerX - 25, centerY - 95, centerX + 25, centerY - 95, centerX, centerY - 75);
  // Cross on shield
  shieldIcon.lineStyle(2, 0xc93838, 0.8);
  shieldIcon.strokeRect(centerX - 12, centerY - 120, 24, 30);
  shieldIcon.strokeRect(centerX - 18, centerY - 114, 36, 18);

  const title = scene.add
    .text(centerX, centerY - 85, `Level ${levelNumber} Complete!`, {
      fontFamily: 'Georgia, serif',
      fontSize: '38px',
      fontStyle: 'bold',
      color: UI_COLORS.textGold,
      shadow: {
        offsetX: 2,
        offsetY: 2,
        color: '#000000',
        blur: 4,
        stroke: false,
        fill: true
      }
    })
    .setOrigin(0.5);

  const subtitle = scene.add
    .text(centerX, centerY - 35, 'Your garrison held the castle walls.', {
      fontFamily: 'Georgia, serif',
      fontSize: '19px',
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

  // Stats display
  const statsText = scene.add
    .text(centerX, centerY + 10, 'Victory achieved!', {
      fontFamily: 'Georgia, serif',
      fontSize: '16px',
      color: '#7cd67c',
      fontStyle: 'italic',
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

  const nextBtn = createButton(
    scene,
    centerX - 110,
    centerY + 75,
    190,
    50,
    'Next Level',
    onNextLevel,
    { fontSize: '20px' }
  );

  const menuBtn = createButton(
    scene,
    centerX + 110,
    centerY + 75,
    190,
    50,
    'Main Menu',
    onMainMenu,
    { fontSize: '20px' }
  );

  container.add([backdrop, panelShadow, panel, innerBorder, cornerGraphics, shieldIcon, title, subtitle, statsText, nextBtn.container, menuBtn.container]);

  // Fade in animation
  container.setAlpha(0);
  scene.tweens.add({
    targets: container,
    alpha: 1,
    duration: 400,
    ease: 'Sine.easeOut',
  });

  return container;
}

export function showCampaignVictoryOverlay(scene, { teamColorKey, onMainMenu }) {
  const centerX = GAME_WIDTH / 2;
  const centerY = GAME_HEIGHT / 2;
  const robeColor = teamColorKey === 'red' ? UI_COLORS.redTeam : UI_COLORS.blueTeam;

  const container = scene.add.container(0, 0).setDepth(2000);

  const backdrop = scene.add
    .rectangle(centerX, centerY, GAME_WIDTH, GAME_HEIGHT, 0x000000, 0.75)
    .setInteractive();

  // Panel shadow
  const panelShadow = scene.add
    .rectangle(centerX + 8, centerY + 8, 580, 400, 0x0a0908, 0.6);

  const panel = scene.add
    .rectangle(centerX, centerY, 580, 400, UI_COLORS.panelBg, 0.98)
    .setStrokeStyle(4, UI_COLORS.panelBorder);

  // Inner border with gold accent
  const innerBorder = scene.add
    .rectangle(centerX, centerY, 570, 390, 0x000000, 0)
    .setStrokeStyle(2, UI_COLORS.textGold, 0.4);

  // Decorative corner accents
  const cornerSize = 30;
  const cornerGraphics = scene.add.graphics();
  cornerGraphics.lineStyle(3, UI_COLORS.textGold, 0.8);
  // Top-left
  cornerGraphics.strokeRect(centerX - 280, centerY - 190, cornerSize, cornerSize);
  // Top-right
  cornerGraphics.strokeRect(centerX + 250, centerY - 190, cornerSize, cornerSize);
  // Bottom-left
  cornerGraphics.strokeRect(centerX - 280, centerY + 160, cornerSize, cornerSize);
  // Bottom-right
  cornerGraphics.strokeRect(centerX + 250, centerY + 160, cornerSize, cornerSize);

  const title = scene.add
    .text(centerX, centerY - 148, 'Long Live the King!', {
      fontFamily: 'Georgia, serif',
      fontSize: '42px',
      fontStyle: 'bold',
      color: UI_COLORS.textGold,
      shadow: {
        offsetX: 3,
        offsetY: 3,
        color: '#000000',
        blur: 5,
        stroke: false,
        fill: true
      }
    })
    .setOrigin(0.5);

  const subtitle = scene.add
    .text(centerX, centerY - 102, 'All five enemy invasions have been defeated!', {
      fontFamily: 'Georgia, serif',
      fontSize: '19px',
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

  // Crowned medieval king sprite
  const kingContainer = scene.add.container(centerX, centerY + 12);
  const kingGraphics = scene.add.graphics();
  drawCrownedKing(kingGraphics, robeColor);
  kingContainer.add(kingGraphics);

  // Enhanced celebratory victory animation with scale
  scene.tweens.add({
    targets: kingContainer,
    y: kingContainer.y - 10,
    scaleX: 1.05,
    scaleY: 1.05,
    duration: 700,
    yoyo: true,
    repeat: -1,
    ease: 'Sine.easeInOut',
  });

  // Sparkle particles around the king
  const sparkles = scene.add.graphics();
  const sparklePositions = [
    [-50, -60], [50, -60], [-60, 0], [60, 0], [-50, 60], [50, 60]
  ];
  const sparkleContainer = scene.add.container(centerX, centerY + 12);

  for (const [sx, sy] of sparklePositions) {
    const sparkle = scene.add.graphics();
    sparkle.fillStyle(0xf0c74b, 1);
    sparkle.fillCircle(sx, sy, 4);
    sparkleContainer.add(sparkle);

    scene.tweens.add({
      targets: sparkle,
      alpha: 0,
      scale: 0.5,
      duration: 800,
      yoyo: true,
      repeat: -1,
      delay: Math.random() * 400,
      ease: 'Sine.easeInOut',
    });
  }

  const menuBtn = createButton(
    scene,
    centerX,
    centerY + 142,
    250,
    52,
    'Return to Main Menu',
    onMainMenu,
    { fontSize: '20px' }
  );

  container.add([backdrop, panelShadow, panel, innerBorder, cornerGraphics, title, subtitle, kingContainer, sparkleContainer, menuBtn.container]);

  // Fade in animation
  container.setAlpha(0);
  scene.tweens.add({
    targets: container,
    alpha: 1,
    duration: 500,
    ease: 'Sine.easeOut',
  });

  return container;
}

function drawCrownedKing(g, robeColor) {
  // Royal cape
  g.fillStyle(0x4f1d2e, 1);
  g.fillTriangle(-42, 48, 42, 48, 0, -28);

  // Royal tunic / robe in player's team colour
  g.fillStyle(robeColor, 1);
  g.fillRoundedRect(-24, -18, 48, 66, 8);
  g.lineStyle(2, 0xe5c16c, 1);
  g.strokeRoundedRect(-24, -18, 48, 66, 8);

  // Golden sash & belt
  g.fillStyle(0xe5c16c, 1);
  g.fillRect(-24, 14, 48, 6);

  // Head & medieval beard
  g.fillStyle(0xd9b58e, 1);
  g.fillCircle(0, -34, 15);
  g.fillStyle(0x523b28, 1);
  g.fillRoundedRect(-12, -29, 24, 16, 6);

  // Eyes
  g.fillStyle(0x241d17, 1);
  g.fillCircle(-5, -37, 2);
  g.fillCircle(5, -37, 2);

  // Golden Crown
  g.fillStyle(0xf0c74b, 1);
  g.fillRect(-16, -54, 32, 10);
  g.fillTriangle(-16, -54, -11, -68, -5, -54);
  g.fillTriangle(-5, -54, 0, -72, 5, -54);
  g.fillTriangle(5, -54, 11, -68, 16, -54);
  g.fillStyle(0xc93838, 1);
  g.fillCircle(0, -49, 3);

  // Golden Sceptre held on the right
  g.fillStyle(0xd4af37, 1);
  g.fillRect(28, -42, 5, 76);
  g.fillCircle(30.5, -46, 7);
}
