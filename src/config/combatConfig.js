import { TROOP_CLASSES } from './troopConfig.js';

export const MATCHUP_MULTIPLIERS = {
  [TROOP_CLASSES.INFANTRY]: {
    [TROOP_CLASSES.INFANTRY]: 1.0,
    [TROOP_CLASSES.CAVALRY]: 0.7,
    [TROOP_CLASSES.ARCHER]: 1.4,
  },
  [TROOP_CLASSES.CAVALRY]: {
    [TROOP_CLASSES.INFANTRY]: 1.4,
    [TROOP_CLASSES.CAVALRY]: 1.0,
    [TROOP_CLASSES.ARCHER]: 0.7,
  },
  [TROOP_CLASSES.ARCHER]: {
    [TROOP_CLASSES.INFANTRY]: 0.7,
    [TROOP_CLASSES.CAVALRY]: 1.4,
    [TROOP_CLASSES.ARCHER]: 1.0,
  },
};

export const PROJECTILE_CONFIG = {
  arrowSpeed: 420,
  arrowHitRadius: 14,
};

export function getMatchupMultiplier(attackerClass, defenderClass) {
  return MATCHUP_MULTIPLIERS[attackerClass]?.[defenderClass] ?? 1.0;
}

export function calculateFinalDamage(
  baseAttackDamage,
  attackerClass,
  defenderClass,
  levelDamageModifier = 1.0
) {
  const multiplier = getMatchupMultiplier(attackerClass, defenderClass);
  return Math.round(baseAttackDamage * multiplier * levelDamageModifier);
}
