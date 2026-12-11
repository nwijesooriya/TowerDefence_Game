import { GAME_WIDTH } from '../config/gameConfig.js';

export function drawBattlefieldBackground(scene, groundY) {
  const g = scene.add.graphics();

  // Medieval daytime sky bands with gradient effect
  g.fillStyle(0x3d5a7a, 1);
  g.fillRect(0, 0, GAME_WIDTH, groundY * 0.35);
  g.fillStyle(0x4b6b8f, 1);
  g.fillRect(0, groundY * 0.35, GAME_WIDTH, groundY * 0.30);
  g.fillStyle(0x6c8ead, 1);
  g.fillRect(0, groundY * 0.65, GAME_WIDTH, groundY * 0.25);
  g.fillStyle(0x9ab3c4, 1);
  g.fillRect(0, groundY * 0.90, GAME_WIDTH, groundY * 0.15);

  // Realistic fluffy clouds with irregular shapes
  g.fillStyle(0xffffff, 0.55);
  drawRealisticCloud(g, 320, 100, 1.0);
  drawRealisticCloud(g, 680, 75, 1.2);
  drawRealisticCloud(g, 1050, 125, 0.9);
  drawRealisticCloud(g, 150, 150, 0.7);
  drawRealisticCloud(g, 890, 160, 0.8);

  // More distant clouds for depth
  g.fillStyle(0xffffff, 0.35);
  drawRealisticCloud(g, 450, 60, 0.6);
  drawRealisticCloud(g, 920, 50, 0.5);

  // Distant hills with more realistic shapes
  g.fillStyle(0x5a6d5a, 1);
  drawMountain(g, 100, groundY, 380, 280);
  drawMountain(g, 350, groundY, 280, 240);
  drawMountain(g, 600, groundY, 420, 300);
  drawMountain(g, 950, groundY, 350, 260);
  drawMountain(g, 1150, groundY, 300, 220);

  // Midground treeline silhouette with more variety
  g.fillStyle(0x364733, 1);
  g.fillRect(240, groundY - 40, GAME_WIDTH - 240, 40);
  for (let x = 270; x < GAME_WIDTH; x += 52) {
    const h = 38 + ((x * 19) % 28);
    const w = 20 + ((x * 7) % 12);
    g.fillTriangle(x - w, groundY - 30, x, groundY - 30 - h, x + w, groundY - 30);
  }

  return g;
}

function drawRealisticCloud(g, x, y, scale) {
  // Draw irregular cloud shape using multiple overlapping circles
  const parts = [
    { dx: 0, dy: 0, r: 28 },
    { dx: 22, dy: -8, r: 32 },
    { dx: 45, dy: -2, r: 26 },
    { dx: 65, dy: 6, r: 22 },
    { dx: -18, dy: 4, r: 24 },
    { dx: 12, dy: 12, r: 20 },
    { dx: 35, dy: 10, r: 18 },
    { dx: 52, dy: -10, r: 20 },
  ];

  for (const part of parts) {
    g.fillCircle(x + part.dx * scale, y + part.dy * scale, part.r * scale);
  }
}

function drawMountain(g, x, baseY, width, height) {
  // Draw mountain with multiple peaks for realism
  const peakCount = 2 + Math.floor(Math.random() * 2);
  const segmentWidth = width / peakCount;

  for (let i = 0; i < peakCount; i++) {
    const peakX = x + i * segmentWidth + segmentWidth / 2;
    const peakY = baseY - height * (0.7 + Math.random() * 0.3);
    const peakWidth = segmentWidth * 0.8;

    g.fillTriangle(
      peakX - peakWidth / 2,
      baseY,
      peakX,
      peakY,
      peakX + peakWidth / 2,
      baseY
    );
  }
}
