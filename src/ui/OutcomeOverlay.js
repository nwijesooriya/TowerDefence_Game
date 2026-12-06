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
