import { TROOP_CLASSES } from '../config/troopConfig.js';

export function playMeleeAttackEffect(scene, attacker, targetX, targetY) {
  const g = scene.add.graphics();
  g.setDepth(Math.max(attacker.y, targetY) + 40);

  if (attacker.troopClass === TROOP_CLASSES.INFANTRY) {
    const dir = attacker.direction;
    const cx = attacker.x + dir * 18;
    const cy = attacker.y - 22;
    g.lineStyle(3, 0xe8eef2, 0.9);
    g.beginPath();
    if (dir > 0) {
      g.arc(cx, cy, 16, -0.9, 0.9, false);
    } else {
      g.arc(cx, cy, 16, Math.PI - 0.9, Math.PI + 0.9, false);
    }
    g.strokePath();
  } else if (attacker.troopClass === TROOP_CLASSES.CAVALRY) {
    const startX = attacker.x + attacker.direction * 14;
    const startY = attacker.y - 28;
    g.lineStyle(3, 0xf2e6cf, 0.9);
    g.lineBetween(startX, startY, targetX, targetY - 20);
  }

  scene.tweens.add({
    targets: g,
    alpha: 0,
    duration: 150,
    onComplete: () => g.destroy(),
  });
}
