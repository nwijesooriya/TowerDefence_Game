import { TROOP_STATES, TROOP_STATS } from '../config/troopConfig.js';
import { createTroopVisual, getHealthBarOffsetY } from '../ui/TroopSprite.js';

let nextTroopId = 1;

export class Troop {
  constructor(scene, { troopClass, team, teamColorKey, x, y, modifiers = {} }) {
    const base = TROOP_STATS[troopClass];
    if (!base) {
      throw new Error(`Unknown troop class: ${troopClass}`);
    }

    this.id = nextTroopId++;
    this.scene = scene;
    this.troopClass = troopClass;
    this.team = team; // 'ally' | 'enemy'
    this.teamColorKey = teamColorKey; // 'red' | 'blue'
    this.direction = team === 'ally' ? 1 : -1;

    this.maxHp = Math.round(base.maxHp * (modifiers.hp ?? 1));
    this.hp = this.maxHp;
    this.moveSpeed = base.moveSpeed * (modifiers.moveSpeed ?? 1);
    this.baseAttackDamage = base.attackDamage;
    this.levelDamageModifier = modifiers.damage ?? 1;
    this.attackDamage = this.baseAttackDamage * this.levelDamageModifier;
    this.attackRange = base.attackRange;
    this.attackCooldown = Math.round(base.attackCooldown / (modifiers.attackFrequency ?? 1));
    this.bodyRadius = base.bodyRadius;

    this.state = TROOP_STATES.MOVING;
    this.animClock = (this.id % 7) * 0.45;
    this.attackTimer = 0;
    this.damageFlashTimer = 0;
    this.attackLungeTimer = 0;
    this.isDestroyed = false;

    this.container = scene.add.container(x, y);
    this.container.setDepth(y);

    this.visualContainer = scene.add.container(0, 0);
    this.visualContainer.scaleX = this.direction;
    const sprite = createTroopVisual(scene, troopClass, teamColorKey);
    this.visualContainer.add(sprite);

    this.hpBarWidth = 30;
    this.hpBarHeight = 4;
    const barY = getHealthBarOffsetY(troopClass);

    this.hpBarBg = scene.add
      .rectangle(0, barY, this.hpBarWidth + 2, this.hpBarHeight + 2, 0x141210)
      .setOrigin(0.5);

    this.hpBarFill = scene.add
      .rectangle(-this.hpBarWidth / 2, barY, this.hpBarWidth, this.hpBarHeight, 0x4ca64c)
      .setOrigin(0, 0.5);

    this.container.add([this.visualContainer, this.hpBarBg, this.hpBarFill]);
    this.updateHealthBar();
  }

  get x() {
    return this.container.x;
  }

  get y() {
    return this.container.y;
  }

  isAlive() {
    return !this.isDestroyed && this.state !== TROOP_STATES.DEAD && this.hp > 0;
  }

  tickTimers(deltaMs) {
    if (!this.isAlive()) return;

    if (this.attackTimer > 0) {
      this.attackTimer = Math.max(0, this.attackTimer - deltaMs);
    }

    if (this.damageFlashTimer > 0) {
      this.damageFlashTimer = Math.max(0, this.damageFlashTimer - deltaMs);
      this.visualContainer.alpha = this.damageFlashTimer > 0 ? 0.6 : 1;
    }

    if (this.attackLungeTimer > 0) {
      this.attackLungeTimer = Math.max(0, this.attackLungeTimer - deltaMs);
      this.visualContainer.x = this.attackLungeTimer > 0 ? this.direction * 6 : 0;
    }
  }

  canAttack() {
    return this.isAlive() && this.attackTimer <= 0;
  }

  triggerAttackAnim() {
    this.attackTimer = this.attackCooldown;
    this.attackLungeTimer = 140;
    this.visualContainer.x = this.direction * 6;
  }

  updateMovement(deltaMs, minX, maxX) {
    if (!this.isAlive()) return;

    if (this.state === TROOP_STATES.MOVING) {
      const dt = deltaMs / 1000;
      const nextX = this.container.x + this.direction * this.moveSpeed * dt;
      this.container.x = Math.max(minX, Math.min(maxX, nextX));

      this.animClock += dt * (this.moveSpeed * 0.28);
      this.visualContainer.y = -Math.abs(Math.sin(this.animClock)) * 2.5;
    } else {
      this.visualContainer.y = 0;
    }
  }

  takeDamage(amount) {
    if (!this.isAlive()) return 0;
    this.hp = Math.max(0, this.hp - Math.max(0, amount));
    this.updateHealthBar();

    if (this.hp <= 0) {
      this.state = TROOP_STATES.DEAD;
      this.visualContainer.alpha = 1;
    } else {
      this.state = TROOP_STATES.TAKING_DAMAGE;
      this.damageFlashTimer = 130;
      this.visualContainer.alpha = 0.6;
    }
    return this.hp;
  }

  updateHealthBar() {
    const ratio = this.maxHp > 0 ? this.hp / this.maxHp : 0;
    this.hpBarFill.width = Math.max(0, this.hpBarWidth * ratio);

    if (ratio > 0.5) {
      this.hpBarFill.setFillStyle(0x4ca64c);
    } else if (ratio > 0.25) {
      this.hpBarFill.setFillStyle(0xd4a024);
    } else {
      this.hpBarFill.setFillStyle(0xc43c35);
    }
  }

  destroy() {
    if (this.isDestroyed) return;
    this.isDestroyed = true;
    this.state = TROOP_STATES.DEAD;
    this.container.destroy(true);
  }
}
