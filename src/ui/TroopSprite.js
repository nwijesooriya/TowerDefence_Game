import { TROOP_CLASSES } from '../config/troopConfig.js';
import { UI_COLORS } from './uiComponents.js';

export function getTeamHexColor(teamColorKey) {
  return teamColorKey === 'red' ? UI_COLORS.redTeam : UI_COLORS.blueTeam;
}

export function createTroopVisual(scene, troopClass, teamColorKey) {
  const g = scene.add.graphics();
  const teamColor = getTeamHexColor(teamColorKey);
  const trimColor = 0xe5c16c;

  if (troopClass === TROOP_CLASSES.INFANTRY) {
    drawInfantry(g, teamColor, trimColor);
  } else if (troopClass === TROOP_CLASSES.CAVALRY) {
    drawCavalry(g, teamColor, trimColor);
  } else {
    drawArcher(g, teamColor, trimColor);
  }

  return g;
}

function drawInfantry(g, teamColor, trimColor) {
  // Legs
  g.fillStyle(0x3a322c, 1);
  g.fillRect(-5, -10, 4, 10);
  g.fillRect(2, -10, 4, 10);

  // Tunic / armour torso
  g.fillStyle(teamColor, 1);
  g.fillRoundedRect(-8, -28, 16, 19, 3);
  g.fillStyle(0x8e9296, 1);
  g.fillRect(-7, -27, 14, 7);

  // Helmet & head
  g.fillStyle(0xd6b48e, 1);
  g.fillCircle(0, -34, 5.5);
  g.fillStyle(0x7c8288, 1);
  g.fillRoundedRect(-6, -40, 12, 7, 3);

  // Sword (pointing forward/up-right)
  g.fillStyle(0x4a3420, 1);
  g.fillRect(6, -24, 5, 3);
  g.fillStyle(0xd9dee3, 1);
  g.fillRect(9, -38, 3, 16);

  // Shield (on front arm, team coloured with gold trim)
  g.fillStyle(teamColor, 1);
  g.fillRoundedRect(2, -26, 10, 14, 2);
  g.lineStyle(1.5, trimColor, 1);
  g.strokeRoundedRect(2, -26, 10, 14, 2);
}

function drawCavalry(g, teamColor, trimColor) {
  // Horse legs
  g.fillStyle(0x523620, 1);
  g.fillRect(-13, -12, 4, 12);
  g.fillRect(-6, -12, 4, 12);
  g.fillRect(5, -12, 4, 12);
  g.fillRect(11, -12, 4, 12);

  // Horse body & neck/head
  g.fillStyle(0x6e472b, 1);
  g.fillRoundedRect(-15, -24, 30, 14, 5);
  g.fillRect(10, -33, 8, 13);
  g.fillRoundedRect(12, -35, 11, 7, 3);

  // Team saddlecloth
  g.fillStyle(teamColor, 1);
  g.fillRect(-9, -24, 16, 8);
  g.lineStyle(1, trimColor, 1);
  g.strokeRect(-9, -24, 16, 8);

  // Rider torso & helmet
  g.fillStyle(teamColor, 1);
  g.fillRoundedRect(-6, -39, 12, 16, 3);
  g.fillStyle(0x8e9296, 1);
  g.fillCircle(0, -45, 5.5);

  // Lance (long shaft + steel tip)
  g.fillStyle(0x4e351f, 1);
  g.fillRect(-4, -33, 32, 3);
  g.fillStyle(0xe2e7ec, 1);
  g.fillTriangle(28, -35, 36, -31.5, 28, -28);
}

function drawArcher(g, teamColor, trimColor) {
  // Legs
  g.fillStyle(0x3b352c, 1);
  g.fillRect(-4, -10, 3.5, 10);
  g.fillRect(1.5, -10, 3.5, 10);

  // Quiver on back
  g.fillStyle(0x5c3e24, 1);
  g.fillRect(-9, -29, 4, 12);

  // Tunic & cloak
  g.fillStyle(teamColor, 1);
  g.fillRoundedRect(-7, -27, 14, 18, 3);

  // Head & medieval hood
  g.fillStyle(0xd6b48e, 1);
  g.fillCircle(1, -33, 5);
  g.fillStyle(teamColor, 1);
  g.fillTriangle(-7, -28, 0, -41, 5, -34);

  // Longbow (curved arc + bowstring)
  g.lineStyle(2.5, 0x6b4523, 1);
  g.beginPath();
  g.arc(6, -22, 13, -1.1, 1.1, false);
  g.strokePath();

  g.lineStyle(1, trimColor, 0.85);
  g.lineBetween(11, -33, 11, -11);

  // Nocked arrow
  g.lineStyle(1.5, 0xdedede, 1);
  g.lineBetween(4, -22, 17, -22);
}

export function getHealthBarOffsetY(troopClass) {
  return troopClass === TROOP_CLASSES.CAVALRY ? -58 : -48;
}
