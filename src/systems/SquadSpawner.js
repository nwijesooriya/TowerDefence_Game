import { SQUAD_FORMATION_OFFSETS, SQUAD_SIZE } from '../config/troopConfig.js';
import { Troop } from '../entities/Troop.js';

export function spawnSquad(
  scene,
  { troopClass, team, teamColorKey, spawnX, groundY, modifiers = {} }
) {
  const direction = team === 'ally' ? 1 : -1;
  const squad = [];

  for (let i = 0; i < SQUAD_SIZE; i++) {
    const offset = SQUAD_FORMATION_OFFSETS[i] ?? { dx: -i * 24, dy: 18 };
    const x = spawnX + offset.dx * direction;
    const y = groundY + offset.dy;

    const troop = new Troop(scene, {
      troopClass,
      team,
      teamColorKey,
      x,
      y,
      modifiers,
    });
    squad.push(troop);
  }

  return squad;
}
