import { GAME_WIDTH } from '../config/gameConfig.js';

export function drawBattlefieldBackground(scene, groundY) {
  const g = scene.add.graphics();

  // Medieval daytime sky bands
  g.fillStyle(0x4b6b8f, 1);
  g.fillRect(0, 0, GAME_WIDTH, groundY * 0.45);
  g.fillStyle(0x6c8ead, 1);
  g.fillRect(0, groundY * 0.45, GAME_WIDTH, groundY * 0.35);
  g.fillStyle(0x9ab3c4, 1);
  g.fillRect(0, groundY * 0.8, GAME_WIDTH, groundY * 0.25);

  // Soft low-detail clouds
  g.fillStyle(0xe8eef2, 0.45);
  drawCloud(g, 380, 120, 1.0);
  drawCloud(g, 740, 95, 1.25);
  drawCloud(g, 1080, 145, 0.9);

  // Distant hills
  g.fillStyle(0x4a5d4a, 1);
  g.fillTriangle(120, groundY, 440, 360, 790, groundY);
  g.fillTriangle(580, groundY, 960, 340, 1340, groundY);

  // Midground treeline silhouette
  g.fillStyle(0x364733, 1);
  g.fillRect(240, groundY - 36, GAME_WIDTH - 240, 36);
  for (let x = 270; x < GAME_WIDTH; x += 58) {
    const h = 34 + ((x * 17) % 24);
    g.fillTriangle(x - 24, groundY - 26, x, groundY - 26 - h, x + 24, groundY - 26);
  }

  return g;
}

function drawCloud(g, x, y, scale) {
  g.fillCircle(x, y, 22 * scale);
  g.fillCircle(x + 22 * scale, y - 6 * scale, 26 * scale);
  g.fillCircle(x + 48 * scale, y, 20 * scale);
}
