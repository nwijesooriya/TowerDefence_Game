import Phaser from 'phaser';
import { GAME_HEIGHT, GAME_WIDTH } from '../config/gameConfig.js';

export function drawBattlefieldGround(scene, config) {
  const { groundY, castleWallX, gateCheckpointX, enemySpawnX } = config;
  const g = scene.add.graphics();

  // Grassy battlefield top strip
  g.fillStyle(0x4d6b38, 1);
  g.fillRect(0, groundY, GAME_WIDTH, 28);

  // Packed dirt battle lane
  g.fillStyle(0x6e563d, 1);
  g.fillRect(castleWallX, groundY + 14, GAME_WIDTH - castleWallX, 46);

  // Deeper earth below
  g.fillStyle(0x463628, 1);
  g.fillRect(0, groundY + 60, GAME_WIDTH, GAME_HEIGHT - (groundY + 60));

  // Castle interior stone courtyard floor (left of wall)
  g.fillStyle(0x5b5852, 1);
  g.fillRect(0, groundY, castleWallX, 60);
  g.lineStyle(1, 0x3e3b36, 0.7);
  for (let x = 16; x < castleWallX; x += 28) {
    g.strokeLineShape(new Phaser.Geom.Line(x, groundY + 2, x, groundY + 58));
  }

  // Exterior gate checkpoint marker (subtle medieval milestone)
  g.fillStyle(0x8c877c, 1);
  g.fillRect(gateCheckpointX - 6, groundY - 22, 12, 24);
  g.fillStyle(0xd4af37, 0.85);
  g.fillRect(gateCheckpointX - 8, groundY - 24, 16, 5);

  // Enemy spawn area marker on the right
  g.fillStyle(0x3a2c22, 0.85);
  g.fillRect(enemySpawnX - 28, groundY + 14, 72, 46);
  g.fillStyle(0x523b2c, 1);
  g.fillRect(enemySpawnX + 26, groundY - 46, 8, 52);
  g.fillTriangle(
    enemySpawnX + 26,
    groundY - 44,
    enemySpawnX - 6,
    groundY - 34,
    enemySpawnX + 26,
    groundY - 24
  );

  return g;
}
