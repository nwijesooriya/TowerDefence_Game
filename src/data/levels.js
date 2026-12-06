export const MAX_LEVELS = 5;

export const LEVELS = [
  {
    level: 1,
    waves: 1,
    castleMaxHp: 1000,
    enemyModifiers: {
      hp: 1.0,
      damage: 1.0,
      moveSpeed: 1.0,
      attackFrequency: 1.0,
    },
  },
  {
    level: 2,
    waves: 2,
    castleMaxHp: 1100,
    enemyModifiers: {
      hp: 1.08,
      damage: 1.06,
      moveSpeed: 1.04,
      attackFrequency: 1.05,
    },
  },
  {
    level: 3,
    waves: 3,
    castleMaxHp: 1200,
    enemyModifiers: {
      hp: 1.16,
      damage: 1.12,
      moveSpeed: 1.08,
      attackFrequency: 1.1,
    },
  },
  {
    level: 4,
    waves: 4,
    castleMaxHp: 1300,
    enemyModifiers: {
      hp: 1.24,
      damage: 1.18,
      moveSpeed: 1.12,
      attackFrequency: 1.15,
    },
  },
  {
    level: 5,
    waves: 5,
    castleMaxHp: 1400,
    enemyModifiers: {
      hp: 1.32,
      damage: 1.25,
      moveSpeed: 1.16,
      attackFrequency: 1.2,
    },
  },
];

export function getLevelConfig(levelNumber) {
  const index = Math.max(0, Math.min(LEVELS.length - 1, levelNumber - 1));
  return LEVELS[index];
}
