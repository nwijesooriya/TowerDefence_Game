import { AUDIO_KEYS } from '../config/audioConfig.js';
import { PROJECTILE_CONFIG } from '../config/combatConfig.js';
import { audioManager } from '../systems/AudioManager.js';

export class ArrowProjectile {
  constructor(scene, { startX, startY, target = null, targetX, targetY, damage, attackerTeam, onHit = null }) {
    this.scene = scene;
    this.target = target;
    this.damage = damage;
    this.attackerTeam = attackerTeam;
    this.onHit = onHit;
    this.speed = PROJECTILE_CONFIG.arrowSpeed;
    this.hitRadius = PROJECTILE_CONFIG.arrowHitRadius;

    this.lastTargetX = target ? target.x : (targetX ?? startX + 100);
    this.lastTargetY = target ? target.y - 20 : (targetY ?? startY);
    this.active = true;

    this.sprite = scene.add.graphics({ x: startX, y: startY });
    this.sprite.setDepth(startY + 50);

    // Arrow shaft, arrowhead, and fletching pointing along +X
    this.sprite.lineStyle(2, 0x6b4523, 1);
    this.sprite.lineBetween(-10, 0, 6, 0);
    this.sprite.fillStyle(0xe2e7ec, 1);
    this.sprite.fillTriangle(6, -3, 12, 0, 6, 3);
    this.sprite.fillStyle(0xd9d2c5, 1);
    this.sprite.fillTriangle(-10, -3, -6, 0, -10, 3);
  }

  update(deltaMs) {
    if (!this.active) return;

    if (this.target && this.target.isAlive()) {
      this.lastTargetX = this.target.x;
      this.lastTargetY = this.target.y - 20;
    }

    const dx = this.lastTargetX - this.sprite.x;
    const dy = this.lastTargetY - this.sprite.y;
    const dist = Math.hypot(dx, dy);

    if (dist <= this.hitRadius) {
      if (this.onHit) {
        audioManager.playSfx(AUDIO_KEYS.SFX_ARROW_IMPACT);
        this.onHit(this.damage);
      } else if (
        this.target &&
        this.target.isAlive() &&
        this.target.team !== this.attackerTeam
      ) {
        audioManager.playSfx(AUDIO_KEYS.SFX_ARROW_IMPACT);
        this.target.takeDamage(this.damage);
      }
      this.destroy();
      return;
    }

    const step = this.speed * (deltaMs / 1000);
    if (step >= dist) {
      this.sprite.x = this.lastTargetX;
      this.sprite.y = this.lastTargetY;
    } else {
      const nx = dx / dist;
      const ny = dy / dist;
      this.sprite.x += nx * step;
      this.sprite.y += ny * step;
      this.sprite.rotation = Math.atan2(ny, nx);
    }
  }

  destroy() {
    if (!this.active) return;
    this.active = false;
    this.target = null;
    this.sprite.destroy();
  }
}
