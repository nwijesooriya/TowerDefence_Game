import { GAME_HEIGHT, GAME_WIDTH } from '../config/gameConfig.js';
import { UI_COLORS, createButton } from './uiComponents.js';

export function showDefeatOverlay(scene, { onRetry, onMainMenu }) {
  const centerX = GAME_WIDTH / 2;
  const centerY = GAME_HEIGHT / 2;

  const container = scene.add.container(0, 0).setDepth(2000);

  const backdrop = scene.add
    .rectangle(centerX, centerY, GAME_WIDTH, GAME_HEIGHT, 0x000000, 0.65)
    .setInteractive();

  const panel = scene.add
    .rectangle(centerX, centerY, 500, 280, UI_COLORS.panelBg, 0.98)
    .setStrokeStyle(3, 0xb8332a);

  const title = scene.add
    .text(centerX, centerY - 72, 'Defeat', {
      fontFamily: 'Georgia, serif',
      fontSize: '42px',
      fontStyle: 'bold',
      color: '#e6675c',
    })
    .setOrigin(0.5);

  const subtitle = scene.add
    .text(centerX, centerY - 20, 'The great gate has fallen!', {
      fontFamily: 'Georgia, serif',
      fontSize: '20px',
      color: UI_COLORS.textLight,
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

  container.add([backdrop, panel, title, subtitle, retryBtn.container, menuBtn.container]);
  return container;
}

export function showLevelVictoryOverlay(scene, { levelNumber, onNextLevel, onMainMenu }) {
  const centerX = GAME_WIDTH / 2;
  const centerY = GAME_HEIGHT / 2;

  const container = scene.add.container(0, 0).setDepth(2000);

  const backdrop = scene.add
    .rectangle(centerX, centerY, GAME_WIDTH, GAME_HEIGHT, 0x000000, 0.6)
    .setInteractive();

  const panel = scene.add
    .rectangle(centerX, centerY, 520, 280, UI_COLORS.panelBg, 0.98)
    .setStrokeStyle(3, UI_COLORS.panelBorder);

  const title = scene.add
    .text(centerX, centerY - 72, `Level ${levelNumber} Complete!`, {
      fontFamily: 'Georgia, serif',
      fontSize: '38px',
      fontStyle: 'bold',
      color: UI_COLORS.textGold,
    })
    .setOrigin(0.5);

  const subtitle = scene.add
    .text(centerX, centerY - 18, 'Your garrison held the castle walls.', {
      fontFamily: 'Georgia, serif',
      fontSize: '19px',
      color: UI_COLORS.textLight,
    })
    .setOrigin(0.5);

  const nextBtn = createButton(
    scene,
    centerX - 110,
    centerY + 65,
    190,
    50,
    'Next Level',
    onNextLevel,
    { fontSize: '20px' }
  );

  const menuBtn = createButton(
    scene,
    centerX + 110,
    centerY + 65,
    190,
    50,
    'Main Menu',
    onMainMenu,
    { fontSize: '20px' }
  );

  container.add([backdrop, panel, title, subtitle, nextBtn.container, menuBtn.container]);
  return container;
}

export function showCampaignVictoryOverlay(scene, { teamColorKey, onMainMenu }) {
  const centerX = GAME_WIDTH / 2;
  const centerY = GAME_HEIGHT / 2;
  const robeColor = teamColorKey === 'red' ? UI_COLORS.redTeam : UI_COLORS.blueTeam;

  const container = scene.add.container(0, 0).setDepth(2000);

  const backdrop = scene.add
    .rectangle(centerX, centerY, GAME_WIDTH, GAME_HEIGHT, 0x000000, 0.72)
    .setInteractive();

  const panel = scene.add
    .rectangle(centerX, centerY, 580, 400, UI_COLORS.panelBg, 0.98)
    .setStrokeStyle(4, UI_COLORS.panelBorder);

  const title = scene.add
    .text(centerX, centerY - 148, 'Long Live the King!', {
      fontFamily: 'Georgia, serif',
      fontSize: '42px',
      fontStyle: 'bold',
      color: UI_COLORS.textGold,
    })
    .setOrigin(0.5);

  const subtitle = scene.add
    .text(centerX, centerY - 102, 'All five enemy invasions have been defeated!', {
      fontFamily: 'Georgia, serif',
      fontSize: '19px',
      color: UI_COLORS.textLight,
    })
    .setOrigin(0.5);

  // Crowned medieval king sprite
  const kingContainer = scene.add.container(centerX, centerY + 12);
  const kingGraphics = scene.add.graphics();
  drawCrownedKing(kingGraphics, robeColor);
  kingContainer.add(kingGraphics);

  // Simple celebratory victory animation
  scene.tweens.add({
    targets: kingContainer,
    y: kingContainer.y - 10,
    duration: 700,
    yoyo: true,
    repeat: -1,
    ease: 'Sine.easeInOut',
  });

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

  container.add([backdrop, panel, title, subtitle, kingContainer, menuBtn.container]);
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
