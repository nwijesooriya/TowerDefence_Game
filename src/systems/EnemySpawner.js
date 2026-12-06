import { ENEMY_BASE_MODIFIERS, pickRandomEnemyClasses } from '../config/enemyConfig.js';
import { spawnSquad } from './SquadSpawner.js';

export { pickRandomEnemyClasses };

export function spawnEnemyWave(
  scene,
  { enemyColorKey, spawnX, groundY, levelModifiers = {} }
) {
  const classes = pickRandomEnemyClasses();
  const modifiers = {
    hp: ENEMY_BASE_MODIFIERS.hp * (levelModifiers.hp ?? 1),
    damage: ENEMY_BASE_MODIFIERS.damage * (levelModifiers.damage ?? 1),
    moveSpeed: ENEMY_BASE_MODIFIERS.moveSpeed * (levelModifiers.moveSpeed ?? 1),
    attackFrequency:
      ENEMY_BASE_MODIFIERS.attackFrequency * (levelModifiers.attackFrequency ?? 1),
  };

  const firstSquad = spawnSquad(scene, {
    troopClass: classes[0],
    team: 'enemy',
    teamColorKey: enemyColorKey,
    spawnX,
    groundY,
    modifiers,
  });

  const secondSquad = spawnSquad(scene, {
    troopClass: classes[1],
    team: 'enemy',
    teamColorKey: enemyColorKey,
    spawnX: spawnX + 95,
    groundY,
    modifiers,
  });

  return {
    classes,
    soldiers: [...firstSquad, ...secondSquad],
  };
}
