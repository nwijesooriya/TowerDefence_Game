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

  // Keep base with stone texture
  g.fillStyle(0x6d685f, 1);
  g.fillRect(keepX, keepY, keepW, keepH);
  g.lineStyle(2, 0x45413b, 1);
  g.strokeRect(keepX, keepY, keepW, keepH);

  // Stone texture on keep
  g.fillStyle(0x5d5850, 0.3);
  for (let sx = keepX + 10; sx < keepX + keepW - 10; sx += 20) {
    for (let sy = keepY + 10; sy < groundY - 20; sy += 18) {
      g.fillRect(sx, sy, 12, 14);
    }
  }

  // Keep pitched timber/slate roof (900-1100 AD style) with more detail
  g.fillStyle(0x4a3b31, 1);
  g.fillTriangle(keepX - 8, keepY, keepX + keepW / 2, keepY - 48, keepX + keepW + 8, keepY);
  // Roof tiles
  g.fillStyle(0x3a2b21, 0.5);
  for (let i = 0; i < 8; i++) {
    const roofY = keepY - 10 - i * 4;
    const roofWidth = keepW - i * 6;
    g.fillRect(keepX + i * 3, roofY, roofWidth, 3);
  }

  // Keep tower on top
  g.fillStyle(0x6d685f, 1);
  g.fillRect(keepX + keepW / 2 - 12, keepY - 60, 24, 20);
  g.lineStyle(2, 0x45413b, 1);
  g.strokeRect(keepX + keepW / 2 - 12, keepY - 60, 24, 20);
  // Tower roof
  g.fillStyle(0x4a3b31, 1);
  g.fillTriangle(keepX + keepW / 2 - 15, keepY - 60, keepX + keepW / 2, keepY - 75, keepX + keepW / 2 + 15, keepY - 60);

  // Windows on keep
  g.fillStyle(0x2b2722, 1);
  g.fillRect(keepX + keepW * 0.25, keepY + 24, 8, 12);
  g.fillRect(keepX + keepW * 0.45, keepY + 24, 8, 12);
  g.fillRect(keepX + keepW * 0.65, keepY + 24, 8, 12);
  g.fillRect(keepX + keepW * 0.35, keepY + 60, 8, 12);
  g.fillRect(keepX + keepW * 0.55, keepY + 60, 8, 12);
  // Window crosses
  g.lineStyle(1, 0x3a3530, 0.6);
  g.strokeRect(keepX + keepW * 0.25, keepY + 24, 8, 12);
  g.strokeRect(keepX + keepW * 0.45, keepY + 24, 8, 12);
  g.strokeRect(keepX + keepW * 0.65, keepY + 24, 8, 12);
  g.strokeRect(keepX + keepW * 0.35, keepY + 60, 8, 12);
  g.strokeRect(keepX + keepW * 0.55, keepY + 60, 8, 12);

  // Interior timber walkway / courtyard wall
  g.fillStyle(0x4f3e2e, 1);
  g.fillRect(0, groundY - 70, castleInteriorRightX, 12);
  g.lineStyle(1, 0x3a2e20, 1);
  g.strokeRect(0, groundY - 70, castleInteriorRightX, 12);

  // Main outer stone curtain wall & gatehouse tower
  const wallLeft = castleInteriorRightX - 10;
  const wallWidth = castleWallX - wallLeft + 34;
  const wallHeight = 250;
  const wallTop = groundY - wallHeight;

  g.fillStyle(0x7c776d, 1);
  g.fillRect(wallLeft, wallTop, wallWidth, wallHeight);
  g.lineStyle(2, 0x49453e, 1);
  g.strokeRect(wallLeft, wallTop, wallWidth, wallHeight);

  // Stone texture on wall
  g.fillStyle(0x6d6860, 0.25);
  for (let sx = wallLeft + 8; sx < wallLeft + wallWidth - 8; sx += 24) {
    for (let sy = wallTop + 12; sy < groundY - 30; sy += 20) {
      g.fillRect(sx, sy, 14, 16);
    }
  }

  // Battlements / crenellations atop the wall with more detail
  for (let bx = wallLeft; bx < wallLeft + wallWidth - 10; bx += 22) {
    g.fillStyle(0x7c776d, 1);
    g.fillRect(bx, wallTop - 22, 14, 22);
    g.lineStyle(1.5, 0x49453e, 1);
    g.strokeRect(bx, wallTop - 22, 14, 22);
    // Battlement top detail
    g.fillStyle(0x6d6860, 0.4);
    g.fillRect(bx + 2, wallTop - 20, 10, 4);
  }

  // Side towers on the curtain wall
  const towerWidth = 28;
  const towerHeight = 270;
  const towerTop = groundY - towerHeight;

  // Left tower
  g.fillStyle(0x7c776d, 1);
  g.fillRect(wallLeft - 8, towerTop, towerWidth, towerHeight);
  g.lineStyle(2, 0x49453e, 1);
  g.strokeRect(wallLeft - 8, towerTop, towerWidth, towerHeight);
  // Left tower roof
  g.fillStyle(0x4a3b31, 1);
  g.fillTriangle(wallLeft - 12, towerTop, wallLeft + 6, towerTop - 30, wallLeft + 24, towerTop);
  // Left tower battlements
  for (let bx = wallLeft - 4; bx < wallLeft + 16; bx += 18) {
    g.fillRect(bx, towerTop - 18, 10, 18);
  }

  // Right tower
  g.fillStyle(0x7c776d, 1);
  g.fillRect(wallLeft + wallWidth - 20, towerTop, towerWidth, towerHeight);
  g.lineStyle(2, 0x49453e, 1);
  g.strokeRect(wallLeft + wallWidth - 20, towerTop, towerWidth, towerHeight);
  // Right tower roof
  g.fillStyle(0x4a3b31, 1);
  g.fillTriangle(wallLeft + wallWidth - 24, towerTop, wallLeft + wallWidth + 6, towerTop - 30, wallLeft + wallWidth + 24, towerTop);
  // Right tower battlements
  for (let bx = wallLeft + wallWidth - 16; bx < wallLeft + wallWidth + 12; bx += 18) {
    g.fillRect(bx, towerTop - 18, 10, 18);
  }

  // Tower windows
  g.fillStyle(0x2b2722, 1);
  g.fillRect(wallLeft, towerTop + 40, 6, 10);
  g.fillRect(wallLeft + 14, towerTop + 40, 6, 10);
  g.fillRect(wallLeft + wallWidth - 12, towerTop + 40, 6, 10);
  g.fillRect(wallLeft + wallWidth + 2, towerTop + 40, 6, 10);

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

  // Stone arch frame with more detail
  g.fillStyle(0x524e47, 1);
  g.fillRoundedRect(gateLeft - 8, gateTop - 12, gateWidth + 16, gateHeight + 12, {
    tl: 24,
    tr: 24,
    bl: 0,
    br: 0,
  });
  g.lineStyle(2, 0x3a3530, 1);
  g.strokeRoundedRect(gateLeft - 8, gateTop - 12, gateWidth + 16, gateHeight + 12, {
    tl: 24,
    tr: 24,
    bl: 0,
    br: 0,
  });
  // Arch stones
  g.fillStyle(0x6d6860, 0.5);
  for (let i = 0; i < 6; i++) {
    const angle = (i / 6) * Math.PI;
    const ax = gateLeft + gateWidth / 2 + Math.cos(angle - Math.PI / 2) * 28;
    const ay = gateTop + Math.sin(angle - Math.PI / 2) * 28;
    g.fillRect(ax - 4, ay - 4, 8, 8);
  }

  // Heavy oak double doors with iron bands - separate graphics for animation
  const doorGraphics = scene.add.graphics();
  drawDoors(doorGraphics, gateLeft, gateTop, gateWidth, gateHeight);
  doorGraphics.setDepth(100);

  // Team-coloured banners (architecture stays identical across Red & Blue)
  drawBanner(g, keepX + keepW / 2, keepY - 48, bannerColor, bannerTrim, true);
  drawBanner(g, wallLeft + wallWidth / 2, wallTop + 26, bannerColor, bannerTrim, false);
  // Additional banners on towers
  drawBanner(g, wallLeft - 4, towerTop + 10, bannerColor, bannerTrim, true);
  drawBanner(g, wallLeft + wallWidth + 4, towerTop + 10, bannerColor, bannerTrim, true);

  // Store door reference for animation
  scene.castleDoor = {
    graphics: doorGraphics,
    gateLeft,
    gateTop,
    gateWidth,
    gateHeight,
    isOpen: false
  };

  return g;
}

function drawDoors(g, gateLeft, gateTop, gateWidth, gateHeight, doorOffset = 0) {
  const halfWidth = gateWidth / 2;
  const midX = gateLeft + halfWidth;

  // Left door
  g.fillStyle(0x5a3a22, 1);
  g.fillRoundedRect(gateLeft + doorOffset, gateTop, halfWidth - doorOffset, gateHeight, {
    tl: 20,
    tr: 5,
    bl: 0,
    br: 0,
  });
  g.lineStyle(2, 0x2f2319, 1);
  g.strokeRoundedRect(gateLeft + doorOffset, gateTop, halfWidth - doorOffset, gateHeight, {
    tl: 20,
    tr: 5,
    bl: 0,
    br: 0,
  });
  // Iron bands on left door
  g.fillStyle(0x363636, 1);
  g.fillRect(gateLeft + doorOffset + 4, gateTop + 34, halfWidth - doorOffset - 8, 5);
  g.fillRect(gateLeft + doorOffset + 4, gateTop + 68, halfWidth - doorOffset - 8, 5);

  // Right door
  g.fillStyle(0x5a3a22, 1);
  g.fillRoundedRect(midX, gateTop, halfWidth - doorOffset, gateHeight, {
    tl: 5,
    tr: 20,
    bl: 0,
    br: 0,
  });
  g.lineStyle(2, 0x2f2319, 1);
  g.strokeRoundedRect(midX, gateTop, halfWidth - doorOffset, gateHeight, {
    tl: 5,
    tr: 20,
    bl: 0,
    br: 0,
  });
  // Iron bands on right door
  g.fillStyle(0x363636, 1);
  g.fillRect(midX + 4, gateTop + 34, halfWidth - doorOffset - 8, 5);
  g.fillRect(midX + 4, gateTop + 68, halfWidth - doorOffset - 8, 5);
}

export function openCastleDoor(scene) {
  if (!scene.castleDoor || scene.castleDoor.isOpen) return;

  const door = scene.castleDoor;
  door.isOpen = true;

  scene.tweens.add({
    targets: { offset: 0 },
    offset: 24,
    duration: 400,
    ease: 'Sine.easeOut',
    onUpdate: (tween) => {
      door.graphics.clear();
      drawDoors(door.graphics, door.gateLeft, door.gateTop, door.gateWidth, door.gateHeight, tween.targets[0].offset);
    }
  });
}

export function closeCastleDoor(scene) {
  if (!scene.castleDoor || !scene.castleDoor.isOpen) return;

  const door = scene.castleDoor;
  door.isOpen = false;

  scene.tweens.add({
    targets: { offset: 24 },
    offset: 0,
    duration: 400,
    ease: 'Sine.easeIn',
    onUpdate: (tween) => {
      door.graphics.clear();
      drawDoors(door.graphics, door.gateLeft, door.gateTop, door.gateWidth, door.gateHeight, tween.targets[0].offset);
    }
  });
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
