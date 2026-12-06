import { TROOP_CLASSES } from './troopConfig.js';

export const ENEMY_BASE_MODIFIERS = {
  hp: 1.0,
  damage: 1.0,
  moveSpeed: 1.0,
  attackFrequency: 1.0,
};

export const ENEMY_GATE_ATTACK_CONFIG = {
  gateStandOffX: 16,
  meleeGateReach: 48,
  maxRangedGateDistance: 210,
};

const ALL_CLASSES = [
  TROOP_CLASSES.INFANTRY,
  TROOP_CLASSES.CAVALRY,
  TROOP_CLASSES.ARCHER,
];

export function pickRandomEnemyClasses(rng = Math.random) {
  const pool = [...ALL_CLASSES];
  const firstIndex = Math.floor(rng() * pool.length);
  const firstClass = pool.splice(firstIndex, 1)[0];
  const secondIndex = Math.floor(rng() * pool.length);
  const secondClass = pool[secondIndex];
  return [firstClass, secondClass];
}
