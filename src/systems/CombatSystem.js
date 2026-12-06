import { calculateFinalDamage } from '../config/combatConfig.js';
import { TROOP_CLASSES, TROOP_STATES } from '../config/troopConfig.js';
import { ArrowProjectile } from '../entities/ArrowProjectile.js';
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

  processTeamCombat(attackers, defenders) {
    for (const troop of attackers) {
      if (!troop.isAlive()) continue;

      const target = this.findNearestTargetInRange(troop, defenders);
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
          troop.triggerAttackAnim();

          if (troop.troopClass === TROOP_CLASSES.ARCHER) {
            const arrow = new ArrowProjectile(this.scene, {
              startX: troop.x + troop.direction * 14,
              startY: troop.y - 22,
              target,
              damage,
              attackerTeam: troop.team,
            });
            this.projectiles.push(arrow);
          } else {
            playMeleeAttackEffect(this.scene, troop, target.x, target.y);
            target.takeDamage(damage);
          }
        }
      } else if (troop.damageFlashTimer <= 0) {
        troop.state = TROOP_STATES.MOVING;
      }
    }
  }

  update(deltaMs, allies, enemies) {
    for (const troop of allies) {
      troop.tickTimers(deltaMs);
    }
    for (const troop of enemies) {
      troop.tickTimers(deltaMs);
    }

    this.processTeamCombat(allies, enemies);
    this.processTeamCombat(enemies, allies);

    for (const arrow of this.projectiles) {
      arrow.update(deltaMs);
    }
    this.projectiles = this.projectiles.filter((p) => p.active);

    const aliveAllies = [];
    for (const troop of allies) {
      if (troop.isAlive()) {
        aliveAllies.push(troop);
      } else {
        troop.destroy();
      }
    }

    const aliveEnemies = [];
    for (const troop of enemies) {
      if (troop.isAlive()) {
        aliveEnemies.push(troop);
      } else {
        troop.destroy();
      }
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
