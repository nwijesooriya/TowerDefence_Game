export const TROOP_CLASSES = {
  INFANTRY: 'infantry',
  CAVALRY: 'cavalry',
  ARCHER: 'archer',
};

export const TROOP_STATES = {
  MOVING: 'moving',
  ATTACKING: 'attacking',
  TAKING_DAMAGE: 'taking_damage',
  DEAD: 'dead',
};

export const SQUAD_SIZE = 4;

export const TROOP_STATS = {
  [TROOP_CLASSES.INFANTRY]: {
    label: 'Infantry',
    maxHp: 130,
    attackDamage: 22,
    attackRange: 42,
    attackCooldown: 900,
    moveSpeed: 32,
    bodyRadius: 14,
  },
  [TROOP_CLASSES.CAVALRY]: {
    label: 'Cavalry',
    maxHp: 165,
    attackDamage: 28,
    attackRange: 54,
    attackCooldown: 1100,
    moveSpeed: 48,
    bodyRadius: 20,
  },
  [TROOP_CLASSES.ARCHER]: {
    label: 'Archer',
    maxHp: 85,
    attackDamage: 18,
    attackRange: 260,
    attackCooldown: 1200,
    moveSpeed: 30,
    bodyRadius: 13,
  },
};

export const SQUAD_FORMATION_OFFSETS = [
  { dx: 0, dy: 14 },
  { dx: -26, dy: 28 },
  { dx: -50, dy: 16 },
  { dx: -76, dy: 30 },
];
