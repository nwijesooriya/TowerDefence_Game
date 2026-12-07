import { AUDIO_KEYS } from '../config/audioConfig.js';
import { calculateFinalDamage } from '../config/combatConfig.js';
import { ENEMY_GATE_ATTACK_CONFIG } from '../config/enemyConfig.js';
import { TROOP_CLASSES, TROOP_STATES } from '../config/troopConfig.js';
import { ArrowProjectile } from '../entities/ArrowProjectile.js';
import { audioManager } from './AudioManager.js';
import { playMeleeAttackEffect } from '../ui/CombatEffects.js';

export class CombatSystem {
  constructor(scene) {
    this.scene = scene;
    this.projectiles = [];
  }

  findNearestTargetInRange(attacker, candidates) {
    let bestTarget = null;
    let bestDist = Infinity;

    for (const candidate of candidates) {
      if (!candidate.isAlive() || candidate.team === attacker.team) continue;

      const dist = Math.hypot(candidate.x - attacker.x, candidate.y - attacker.y);
      if (dist <= attacker.attackRange && dist < bestDist) {
        bestDist = dist;
        bestTarget = candidate;
      }
    }

    return bestTarget;
  }

  getGateAttackDistance(troop) {
    if (troop.troopClass === TROOP_CLASSES.ARCHER) {
      return Math.min(troop.attackRange, ENEMY_GATE_ATTACK_CONFIG.maxRangedGateDistance);
    }
    return Math.max(troop.attackRange, ENEMY_GATE_ATTACK_CONFIG.meleeGateReach);
  }

  canAttackCastleGate(troop, castle) {
    if (!castle || castle.isDestroyed()) return false;
    const gateFrontX = castle.gateX + ENEMY_GATE_ATTACK_CONFIG.gateStandOffX;
    return troop.x - gateFrontX <= this.getGateAttackDistance(troop);
  }

  processAlliesCombat(allies, enemies) {
    for (const troop of allies) {
      if (!troop.isAlive()) continue;

      const target = this.findNearestTargetInRange(troop, enemies);
      if (target) {
        if (troop.damageFlashTimer <= 0) {
          troop.state = TROOP_STATES.ATTACKING;
        }
        if (troop.canAttack()) {
          const damage = calculateFinalDamage(
            troop.baseAttackDamage,
            troop.troopClass,
            target.troopClass,
            troop.levelDamageModifier
          );
          this.performTroopAttack(troop, target, damage);
        }
      } else if (troop.damageFlashTimer <= 0) {
        troop.state = TROOP_STATES.MOVING;
      }
    }
  }

  processEnemiesCombat(enemies, allies, castle, groundY, onCastleDamaged) {
    for (const troop of enemies) {
      if (!troop.isAlive()) continue;

      const target = this.findNearestTargetInRange(troop, allies);
      if (target) {
        if (troop.damageFlashTimer <= 0) {
          troop.state = TROOP_STATES.ATTACKING;
        }
        if (troop.canAttack()) {
          const damage = calculateFinalDamage(
            troop.baseAttackDamage,
            troop.troopClass,
            target.troopClass,
            troop.levelDamageModifier
          );
          this.performTroopAttack(troop, target, damage);
        }
      } else if (this.canAttackCastleGate(troop, castle)) {
        if (troop.damageFlashTimer <= 0) {
          troop.state = TROOP_STATES.ATTACKING;
        }
        if (troop.canAttack()) {
          this.performGateAttack(troop, castle, groundY, onCastleDamaged);
        }
      } else if (troop.damageFlashTimer <= 0) {
        troop.state = TROOP_STATES.MOVING;
      }
    }
  }

  performTroopAttack(troop, target, damage) {
    troop.triggerAttackAnim();

    if (troop.troopClass === TROOP_CLASSES.ARCHER) {
      audioManager.playSfx(AUDIO_KEYS.SFX_ARROW_SHOOT);
      const arrow = new ArrowProjectile(this.scene, {
        startX: troop.x + troop.direction * 14,
        startY: troop.y - 22,
        target,
        damage,
        attackerTeam: troop.team,
      });
      this.projectiles.push(arrow);
    } else {
      const sfxKey =
        troop.troopClass === TROOP_CLASSES.CAVALRY
          ? AUDIO_KEYS.SFX_LANCE_ATTACK
          : AUDIO_KEYS.SFX_SWORD_ATTACK;
      audioManager.playSfx(sfxKey);
      playMeleeAttackEffect(this.scene, troop, target.x, target.y);
      target.takeDamage(damage);
    }
  }

  performGateAttack(troop, castle, groundY, onCastleDamaged) {
    troop.triggerAttackAnim();
    const damage = Math.round(troop.attackDamage);
    const gateHitY = groundY - 26;

    if (troop.troopClass === TROOP_CLASSES.ARCHER) {
      audioManager.playSfx(AUDIO_KEYS.SFX_ARROW_SHOOT);
      const arrow = new ArrowProjectile(this.scene, {
        startX: troop.x + troop.direction * 14,
        startY: troop.y - 22,
        targetX: castle.gateX,
        targetY: gateHitY,
        damage,
        attackerTeam: troop.team,
        onHit: (dmg) => {
          if (!castle.isDestroyed()) {
            castle.takeDamage(dmg);
            if (onCastleDamaged) onCastleDamaged(castle);
          }
        },
      });
      this.projectiles.push(arrow);
    } else {
      const sfxKey =
        troop.troopClass === TROOP_CLASSES.CAVALRY
          ? AUDIO_KEYS.SFX_LANCE_ATTACK
          : AUDIO_KEYS.SFX_SWORD_ATTACK;
      audioManager.playSfx(sfxKey);
      playMeleeAttackEffect(this.scene, troop, castle.gateX, gateHitY);
      castle.takeDamage(damage);
      if (onCastleDamaged) onCastleDamaged(castle);
    }
  }

  update(deltaMs, allies, enemies, { castle = null, groundY = 545, onCastleDamaged = null } = {}) {
    for (const troop of allies) {
      troop.tickTimers(deltaMs);
    }
    for (const troop of enemies) {
      troop.tickTimers(deltaMs);
    }

    this.processAlliesCombat(allies, enemies);
    this.processEnemiesCombat(enemies, allies, castle, groundY, onCastleDamaged);

    for (const arrow of this.projectiles) {
      arrow.update(deltaMs);
    }
    this.projectiles = this.projectiles.filter((p) => p.active);

    let anyDied = false;
    const aliveAllies = [];
    for (const troop of allies) {
      if (troop.isAlive()) {
        aliveAllies.push(troop);
      } else {
        anyDied = true;
        troop.destroy();
      }
    }

    const aliveEnemies = [];
    for (const troop of enemies) {
      if (troop.isAlive()) {
        aliveEnemies.push(troop);
      } else {
        anyDied = true;
        troop.destroy();
      }
    }

    if (anyDied) {
      audioManager.playSfx(AUDIO_KEYS.SFX_SOLDIER_DEATH);
    }

    return { allies: aliveAllies, enemies: aliveEnemies };
  }

  clear() {
    for (const arrow of this.projectiles) {
      arrow.destroy();
    }
    this.projectiles = [];
  }
}
