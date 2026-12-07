import Phaser from 'phaser';
import { UI_COLORS } from './uiComponents.js';

export function drawCastle(scene, config, teamKey) {
  const { groundY, castleInteriorRightX, castleWallX, castleGateX } = config;
  const bannerColor = teamKey === 'red' ? UI_COLORS.redTeam : UI_COLORS.blueTeam;
  const bannerTrim = 0xe5c16c;

  const g = scene.add.graphics();

  // Castle interior keep (far left, behind the curtain wall)
  const keepX = 16;
  const keepW = castleInteriorRightX - keepX - 18;
  const keepH = 215;
  const keepY = groundY - keepH;

  g.fillStyle(0x6d685f, 1);
  g.fillRect(keepX, keepY, keepW, keepH);
  g.lineStyle(2, 0x45413b, 1);
  g.strokeRect(keepX, keepY, keepW, keepH);

  // Keep pitched timber/slate roof (900-1100 AD style)
  g.fillStyle(0x4a3b31, 1);
  g.fillTriangle(keepX - 8, keepY, keepX + keepW / 2, keepY - 48, keepX + keepW + 8, keepY);

  // Interior timber walkway / courtyard wall
  g.fillStyle(0x4f3e2e, 1);
  g.fillRect(0, groundY - 70, castleInteriorRightX, 12);

  // Main outer stone curtain wall & gatehouse tower
  const wallLeft = castleInteriorRightX - 10;
  const wallWidth = castleWallX - wallLeft + 34;
  const wallHeight = 250;
  const wallTop = groundY - wallHeight;

  g.fillStyle(0x7c776d, 1);
  g.fillRect(wallLeft, wallTop, wallWidth, wallHeight);
  g.lineStyle(2, 0x49453e, 1);
  g.strokeRect(wallLeft, wallTop, wallWidth, wallHeight);

  // Battlements / crenellations atop the wall
  for (let bx = wallLeft; bx < wallLeft + wallWidth - 10; bx += 22) {
    g.fillStyle(0x7c776d, 1);
    g.fillRect(bx, wallTop - 22, 14, 22);
    g.lineStyle(1.5, 0x49453e, 1);
    g.strokeRect(bx, wallTop - 22, 14, 22);
  }

  // Subtle stone masonry lines
  g.lineStyle(1, 0x5d5950, 0.7);
  for (let sy = wallTop + 28; sy < groundY - 95; sy += 26) {
    g.strokeLineShape(new Phaser.Geom.Line(wallLeft + 4, sy, wallLeft + wallWidth - 4, sy));
  }

  // Medieval arrow slits on keep and gatehouse
  g.fillStyle(0x2b2722, 1);
  g.fillRect(keepX + keepW * 0.35, keepY + 34, 6, 22);
  g.fillRect(keepX + keepW * 0.65, keepY + 34, 6, 22);
  g.fillRect(wallLeft + 14, wallTop + 42, 6, 24);
  g.fillRect(wallLeft + wallWidth - 20, wallTop + 42, 6, 24);

  // Great Gate (archway opening onto the exterior battlefield)
  const gateWidth = 54;
  const gateHeight = 98;
  const gateLeft = castleGateX - gateWidth / 2 - 10;
  const gateTop = groundY - gateHeight;

  // Stone arch frame
  g.fillStyle(0x524e47, 1);
  g.fillRoundedRect(gateLeft - 8, gateTop - 12, gateWidth + 16, gateHeight + 12, {
    tl: 24,
    tr: 24,
    bl: 0,
    br: 0,
  });

  // Heavy oak double doors with iron bands
  g.fillStyle(0x5a3a22, 1);
  g.fillRoundedRect(gateLeft, gateTop, gateWidth, gateHeight, {
    tl: 20,
    tr: 20,
    bl: 0,
    br: 0,
  });
  g.lineStyle(2, 0x2f2319, 1);
  g.strokeLineShape(
    new Phaser.Geom.Line(gateLeft + gateWidth / 2, gateTop, gateLeft + gateWidth / 2, groundY)
  );
  g.fillStyle(0x363636, 1);
  g.fillRect(gateLeft + 4, gateTop + 34, gateWidth - 8, 5);
  g.fillRect(gateLeft + 4, gateTop + 68, gateWidth - 8, 5);

  // Team-coloured banners (architecture stays identical across Red & Blue)
  drawBanner(g, keepX + keepW / 2, keepY - 48, bannerColor, bannerTrim, true);
  drawBanner(g, wallLeft + wallWidth / 2, wallTop + 26, bannerColor, bannerTrim, false);

  return g;
}

function drawBanner(graphics, x, y, color, trimColor, isFlagpole) {
  if (isFlagpole) {
    graphics.fillStyle(0x3b2c1e, 1);
    graphics.fillRect(x - 2, y - 46, 4, 48);
    graphics.fillStyle(color, 1);
    graphics.fillTriangle(x + 2, y - 44, x + 44, y - 34, x + 2, y - 22);
    graphics.lineStyle(1.5, trimColor, 1);
    graphics.strokeTriangle(x + 2, y - 44, x + 44, y - 34, x + 2, y - 22);
    return;
  }

  graphics.fillStyle(color, 1);
  graphics.fillRect(x - 14, y, 28, 52);
  graphics.fillTriangle(x - 14, y + 52, x + 14, y + 52, x, y + 68);
  graphics.lineStyle(2, trimColor, 1);
  graphics.strokeRect(x - 14, y, 28, 52);
}
