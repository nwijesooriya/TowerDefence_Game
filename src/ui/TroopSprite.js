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
  // Boots/feet
  g.fillStyle(0x2a2420, 1);
  g.fillRoundedRect(-6, -10, 5, 4, 1);
  g.fillRoundedRect(2, -10, 5, 4, 1);

  // Legs with chainmail pattern
  g.fillStyle(0x3a322c, 1);
  g.fillRect(-5, -18, 4, 10);
  g.fillRect(2, -18, 4, 10);
  // Chainmail texture on legs
  g.fillStyle(0x7c8288, 0.3);
  g.fillCircle(-3, -14, 1.5);
  g.fillCircle(0, -14, 1.5);
  g.fillCircle(4, -14, 1.5);

  // Tunic / armour torso with more detail
  g.fillStyle(teamColor, 1);
  g.fillRoundedRect(-9, -32, 18, 22, 4);
  // Chainmail chest piece
  g.fillStyle(0x8e9296, 1);
  g.fillRoundedRect(-7, -30, 14, 10, 3);
  // Chainmail pattern
  g.fillStyle(0x6b7076, 0.4);
  for (let i = -5; i <= 5; i += 3) {
    g.fillCircle(i, -27, 1);
  }
  // Belt
  g.fillStyle(0x5c4a32, 1);
  g.fillRect(-8, -20, 16, 3);
  g.fillStyle(0xc9a43a, 0.8);
  g.fillRect(-3, -20, 6, 3);

  // Shoulders with pauldrons
  g.fillStyle(0x8e9296, 1);
  g.fillRoundedRect(-11, -30, 5, 8, 2);
  g.fillRoundedRect(6, -30, 5, 8, 2);
  g.lineStyle(1, 0x6b7076, 1);
  g.strokeRoundedRect(-11, -30, 5, 8, 2);
  g.strokeRoundedRect(6, -30, 5, 8, 2);

  // Neck guard
  g.fillStyle(0x7c8288, 1);
  g.fillRoundedRect(-4, -37, 8, 4, 2);

  // Head & face
  g.fillStyle(0xd6b48e, 1);
  g.fillCircle(0, -40, 6);
  // Eyes
  g.fillStyle(0x2a2420, 1);
  g.fillCircle(-2, -41, 1);
  g.fillCircle(2, -41, 1);

  // Helmet with nose guard
  g.fillStyle(0x7c8288, 1);
  g.fillRoundedRect(-7, -46, 14, 9, 3);
  g.lineStyle(1.5, 0x5a6066, 1);
  g.strokeRoundedRect(-7, -46, 14, 9, 3);
  // Nose guard
  g.fillStyle(0x6b7076, 1);
  g.fillRect(-1, -43, 2, 4);
  // Helmet crest
  g.fillStyle(teamColor, 1);
  g.fillRect(-2, -49, 4, 4);
  g.fillTriangle(-2, -49, 0, -53, 2, -49);

  // Sword with detailed hilt
  g.fillStyle(0x4a3420, 1);
  g.fillRect(6, -28, 6, 4);
  // Sword guard
  g.fillStyle(0xc9a43a, 1);
  g.fillRect(5, -32, 8, 2);
  // Sword blade
  g.fillStyle(0xd9dee3, 1);
  g.fillRect(8, -48, 3, 18);
  g.fillStyle(0xbcc4c9, 0.5);
  g.fillRect(9, -47, 1, 16);

  // Shield with detailed design
  g.fillStyle(teamColor, 1);
  g.fillRoundedRect(1, -30, 12, 16, 3);
  g.lineStyle(2, trimColor, 1);
  g.strokeRoundedRect(1, -30, 12, 16, 3);
  // Shield boss (center)
  g.fillStyle(0xc9a43a, 1);
  g.fillCircle(7, -22, 3);
  // Shield cross pattern
  g.lineStyle(1.5, trimColor, 0.7);
  g.strokeRect(4, -28, 6, 12);
  g.strokeRect(2, -26, 10, 8);
}

function drawCavalry(g, teamColor, trimColor) {
  // Horse legs with hooves
  g.fillStyle(0x523620, 1);
  g.fillRect(-13, -12, 4, 12);
  g.fillRect(-6, -12, 4, 12);
  g.fillRect(5, -12, 4, 12);
  g.fillRect(11, -12, 4, 12);
  // Hooves
  g.fillStyle(0x2a1a10, 1);
  g.fillRoundedRect(-13, -12, 4, 3, 1);
  g.fillRoundedRect(-6, -12, 4, 3, 1);
  g.fillRoundedRect(5, -12, 4, 3, 1);
  g.fillRoundedRect(11, -12, 4, 3, 1);

  // Horse body with muscle detail
  g.fillStyle(0x6e472b, 1);
  g.fillRoundedRect(-15, -26, 30, 16, 5);
  // Body shading
  g.fillStyle(0x5a3a21, 0.4);
  g.fillRoundedRect(-12, -24, 10, 12, 3);

  // Horse neck & head
  g.fillStyle(0x6e472b, 1);
  g.fillRect(10, -36, 10, 14);
  g.fillRoundedRect(12, -38, 13, 9, 4);
  // Horse ear
  g.fillTriangle(18, -41, 21, -48, 23, -41);
  // Horse eye
  g.fillStyle(0x1a1010, 1);
  g.fillCircle(21, -36, 1.5);
  // Horse mane
  g.fillStyle(0x3a2414, 1);
  for (let i = 0; i < 5; i++) {
    g.fillRect(10 + i * 2, -38 - i * 1.5, 2, 4);
  }

  // Team saddlecloth with trim
  g.fillStyle(teamColor, 1);
  g.fillRoundedRect(-10, -26, 18, 10, 3);
  g.lineStyle(1.5, trimColor, 1);
  g.strokeRoundedRect(-10, -26, 18, 10, 3);
  // Saddlecloth pattern
  g.fillStyle(trimColor, 0.3);
  g.fillCircle(-5, -21, 2);
  g.fillCircle(3, -21, 2);

  // Saddle
  g.fillStyle(0x4a3020, 1);
  g.fillRoundedRect(-8, -25, 14, 6, 2);

  // Stirrups
  g.fillStyle(0x5c4a32, 1);
  g.fillRect(-10, -20, 2, 4);
  g.fillRect(8, -20, 2, 4);

  // Rider legs (in stirrups)
  g.fillStyle(0x3a322c, 1);
  g.fillRect(-11, -26, 4, 8);
  g.fillRect(7, -26, 4, 8);

  // Rider torso with armor
  g.fillStyle(teamColor, 1);
  g.fillRoundedRect(-7, -42, 14, 18, 4);
  // Chainmail on torso
  g.fillStyle(0x8e9296, 1);
  g.fillRoundedRect(-5, -40, 10, 8, 3);
  // Belt
  g.fillStyle(0x5c4a32, 1);
  g.fillRect(-6, -30, 12, 3);

  // Rider head & helmet
  g.fillStyle(0xd6b48e, 1);
  g.fillCircle(0, -48, 6);
  // Helmet
  g.fillStyle(0x7c8288, 1);
  g.fillRoundedRect(-6, -53, 12, 8, 3);
  g.lineStyle(1.5, 0x5a6066, 1);
  g.strokeRoundedRect(-6, -53, 12, 8, 3);
  // Helmet plume
  g.fillStyle(teamColor, 1);
  g.fillRect(-2, -57, 4, 5);
  g.fillTriangle(-2, -57, 0, -62, 2, -57);

  // Rider arm holding lance
  g.fillStyle(0x3a322c, 1);
  g.fillRect(4, -40, 3, 6);

  // Lance with detailed design
  g.fillStyle(0x4e351f, 1);
  g.fillRect(-4, -36, 36, 3);
  // Lance hand guard
  g.fillStyle(0xc9a43a, 1);
  g.fillRect(0, -38, 6, 4);
  // Lance pennant (team color)
  g.fillStyle(teamColor, 1);
  g.fillTriangle(28, -36, 40, -42, 28, -30);
  g.lineStyle(1, trimColor, 1);
  g.strokeTriangle(28, -36, 40, -42, 28, -30);
  // Steel tip
  g.fillStyle(0xe2e7ec, 1);
  g.fillTriangle(30, -38, 40, -34.5, 30, -31);
  g.fillStyle(0xbcc4c9, 0.5);
  g.fillTriangle(31, -37, 38, -34.5, 31, -32);
}

function drawArcher(g, teamColor, trimColor) {
  // Boots
  g.fillStyle(0x2a2420, 1);
  g.fillRoundedRect(-5, -10, 4, 4, 1);
  g.fillRoundedRect(2, -10, 4, 4, 1);

  // Legs
  g.fillStyle(0x3b352c, 1);
  g.fillRect(-4, -18, 3.5, 10);
  g.fillRect(1.5, -18, 3.5, 10);
  // Leg wrappings
  g.fillStyle(0x5c4a32, 0.5);
  g.fillRect(-4, -16, 3.5, 2);
  g.fillRect(-4, -12, 3.5, 2);
  g.fillRect(1.5, -16, 3.5, 2);
  g.fillRect(1.5, -12, 3.5, 2);

  // Quiver on back with arrows
  g.fillStyle(0x5c3e24, 1);
  g.fillRoundedRect(-10, -32, 5, 14, 2);
  g.lineStyle(1, 0x3a2a1a, 1);
  g.strokeRoundedRect(-10, -32, 5, 14, 2);
  // Arrows in quiver
  g.fillStyle(0xd9dee3, 1);
  g.fillRect(-9, -30, 1, 8);
  g.fillRect(-7, -30, 1, 8);
  g.fillRect(-9, -30, 1, 2);

  // Tunic & cloak with more detail
  g.fillStyle(teamColor, 1);
  g.fillRoundedRect(-8, -30, 16, 20, 4);
  // Cloak hem
  g.fillStyle(0x4a3a2a, 0.3);
  g.fillRoundedRect(-8, -14, 16, 4, 2);
  // Belt
  g.fillStyle(0x5c4a32, 1);
  g.fillRect(-7, -20, 14, 3);
  g.fillStyle(0xc9a43a, 0.8);
  g.fillRect(-2, -20, 4, 3);

  // Arm on bow side
  g.fillStyle(0x3b352c, 1);
  g.fillRect(6, -26, 3, 8);

  // Head & face
  g.fillStyle(0xd6b48e, 1);
  g.fillCircle(1, -36, 6);
  // Eyes
  g.fillStyle(0x2a2420, 1);
  g.fillCircle(-1, -37, 1);
  g.fillCircle(3, -37, 1);

  // Medieval hood with more detail
  g.fillStyle(teamColor, 1);
  g.fillTriangle(-8, -30, 1, -45, 6, -34);
  g.fillRoundedRect(-4, -42, 10, 8, 3);
  // Hood edge trim
  g.lineStyle(1.5, trimColor, 0.7);
  g.strokeTriangle(-8, -30, 1, -45, 6, -34);

  // Longbow with more detail
  g.lineStyle(3, 0x5a3515, 1);
  g.beginPath();
  g.arc(7, -24, 14, -1.15, 1.15, false);
  g.strokePath();
  // Bow wood grain
  g.lineStyle(1, 0x4a2510, 0.5);
  g.beginPath();
  g.arc(7, -24, 14, -1.15, 1.15, false);
  g.strokePath();

  // Bowstring
  g.lineStyle(1.5, trimColor, 0.9);
  g.lineBetween(12, -36, 12, -12);

  // Bow grip
  g.fillStyle(0x4a2510, 1);
  g.fillRoundedRect(5, -26, 6, 4, 1);

  // Nocked arrow with fletching
  g.lineStyle(2, 0xd9dee3, 1);
  g.lineBetween(5, -24, 18, -24);
  // Arrow head
  g.fillStyle(0xd9dee3, 1);
  g.fillTriangle(17, -24, 22, -24, 17, -21);
  g.fillTriangle(17, -24, 22, -24, 17, -27);
  // Arrow fletching
  g.fillStyle(teamColor, 1);
  g.fillTriangle(5, -24, 2, -22, 5, -20);
  g.fillTriangle(5, -24, 2, -26, 5, -28);
}

export function getHealthBarOffsetY(troopClass) {
  return troopClass === TROOP_CLASSES.CAVALRY ? -68 : -58;
}
