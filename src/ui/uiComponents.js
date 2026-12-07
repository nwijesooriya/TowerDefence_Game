import { AUDIO_KEYS } from '../config/audioConfig.js';
import { GAME_HEIGHT, GAME_WIDTH } from '../config/gameConfig.js';
import { audioManager } from '../systems/AudioManager.js';

export const UI_COLORS = {
  bgDark: 0x1a1714,
  panelBg: 0x2b2520,
  panelBorder: 0xc8a45d,
  buttonBg: 0x3b3229,
  buttonHover: 0x524538,
  buttonBorder: 0xd4af37,
  textLight: '#f2e6cf',
  textMuted: '#bfb299',
  textGold: '#e5c16c',
  redTeam: 0xb8332a,
  redTeamHighlight: 0xd9483e,
  blueTeam: 0x2a62b8,
  blueTeamHighlight: 0x3d7de0,
  sliderTrack: 0x171411,
  sliderFill: 0xc8a45d,
  sliderKnob: 0xf2e6cf,
};

export function drawMedievalBackdrop(scene) {
  const g = scene.add.graphics();

  // Sky gradient bands
  g.fillStyle(0x1b2230, 1);
  g.fillRect(0, 0, GAME_WIDTH, GAME_HEIGHT * 0.45);
  g.fillStyle(0x283142, 1);
  g.fillRect(0, GAME_HEIGHT * 0.45, GAME_WIDTH, GAME_HEIGHT * 0.25);

  // Distant hills
  g.fillStyle(0x242c24, 1);
  g.fillTriangle(0, 520, 320, 370, 680, 520);
  g.fillTriangle(480, 520, 900, 340, 1280, 520);

  // Foreground ground
  g.fillStyle(0x2d3524, 1);
  g.fillRect(0, 500, GAME_WIDTH, GAME_HEIGHT - 500);

  // Subtle stone castle silhouette on the left horizon
  g.fillStyle(0x1b1a1c, 0.85);
  g.fillRect(50, 330, 160, 170);
  g.fillRect(35, 290, 45, 210);
  g.fillRect(185, 290, 45, 210);
  // Battlements
  for (let x = 35; x <= 70; x += 15) {
    g.fillRect(x, 276, 10, 14);
  }
  for (let x = 185; x <= 220; x += 15) {
    g.fillRect(x, 276, 10, 14);
  }
  for (let x = 85; x <= 170; x += 22) {
    g.fillRect(x, 316, 12, 14);
  }

  return g;
}

export function createButton(scene, x, y, width, height, label, onClick, options = {}) {
  const {
    fillColor = UI_COLORS.buttonBg,
    hoverColor = UI_COLORS.buttonHover,
    borderColor = UI_COLORS.buttonBorder,
    fontSize = '24px',
  } = options;

  const container = scene.add.container(x, y);

  const bg = scene.add
    .rectangle(0, 0, width, height, fillColor)
    .setStrokeStyle(2, borderColor)
    .setInteractive({ useHandCursor: true });

  const text = scene.add
    .text(0, 0, label, {
      fontFamily: 'Georgia, serif',
      fontSize,
      color: UI_COLORS.textLight,
      fontStyle: 'bold',
    })
    .setOrigin(0.5);

  container.add([bg, text]);

  bg.on('pointerover', () => {
    bg.setFillStyle(hoverColor);
    container.setScale(1.02);
  });

  bg.on('pointerout', () => {
    bg.setFillStyle(fillColor);
    container.setScale(1);
  });

  bg.on('pointerdown', () => {
    container.setScale(0.98);
  });

  bg.on('pointerup', () => {
    container.setScale(1.02);
    audioManager.playSfx(AUDIO_KEYS.SFX_BUTTON_CLICK);
    if (onClick) onClick();
  });

  return { container, bg, text };
}

export function createSettingsButton(scene, x, y, callerSceneKey) {
  const container = scene.add.container(x, y);

  const bg = scene.add
    .circle(0, 0, 24, UI_COLORS.buttonBg)
    .setStrokeStyle(2, UI_COLORS.buttonBorder)
    .setInteractive({ useHandCursor: true });

  const gear = scene.add.graphics();
  drawGearIcon(gear, 0, 0, 11, 0xf2e6cf, UI_COLORS.buttonBg);

  container.add([bg, gear]);

  bg.on('pointerover', () => {
    bg.setFillStyle(UI_COLORS.buttonHover);
    container.setScale(1.06);
  });

  bg.on('pointerout', () => {
    bg.setFillStyle(UI_COLORS.buttonBg);
    container.setScale(1);
  });

  bg.on('pointerup', () => {
    if (scene.scene.isActive('SettingsScene')) return;
    if (callerSceneKey === 'BattleScene') {
      audioManager.stopAllSfx();
    } else {
      audioManager.playSfx(AUDIO_KEYS.SFX_BUTTON_CLICK);
    }
    scene.scene.pause(callerSceneKey);
    scene.scene.launch('SettingsScene', { callerSceneKey });
  });

  return container;
}

function drawGearIcon(graphics, cx, cy, radius, color, innerHoleColor) {
  graphics.fillStyle(color, 1);
  const teeth = 8;
  for (let i = 0; i < teeth; i++) {
    const angle = (i / teeth) * Math.PI * 2;
    const tx = cx + Math.cos(angle) * radius;
    const ty = cy + Math.sin(angle) * radius;
    graphics.fillCircle(tx, ty, 3.2);
  }
  graphics.fillCircle(cx, cy, radius - 1.5);
  graphics.fillStyle(innerHoleColor, 1);
  graphics.fillCircle(cx, cy, radius * 0.42);
}

export function createVolumeSlider(scene, x, y, width, label, initialValue, onChange) {
  const container = scene.add.container(x, y);
  let value = Math.max(0, Math.min(1, initialValue));

  const labelText = scene.add
    .text(-width / 2, -28, label, {
      fontFamily: 'Georgia, serif',
      fontSize: '20px',
      color: UI_COLORS.textLight,
    })
    .setOrigin(0, 0.5);

  const percentText = scene.add
    .text(width / 2, -28, `${Math.round(value * 100)}%`, {
      fontFamily: 'sans-serif',
      fontSize: '18px',
      color: UI_COLORS.textGold,
    })
    .setOrigin(1, 0.5);

  const trackHeight = 12;
  const track = scene.add
    .rectangle(0, 0, width, trackHeight, UI_COLORS.sliderTrack)
    .setStrokeStyle(1.5, UI_COLORS.panelBorder)
    .setInteractive({ useHandCursor: true });

  const fill = scene.add
    .rectangle(-width / 2, 0, width * value, trackHeight - 2, UI_COLORS.sliderFill)
    .setOrigin(0, 0.5);

  const knobX = -width / 2 + width * value;
  const knob = scene.add
    .circle(knobX, 0, 12, UI_COLORS.sliderKnob)
    .setStrokeStyle(2, UI_COLORS.panelBorder)
    .setInteractive({ useHandCursor: true, draggable: true });

  scene.input.setDraggable(knob);

  const updateFromLocalX = (localX) => {
    const clampedX = Math.max(-width / 2, Math.min(width / 2, localX));
    value = (clampedX + width / 2) / width;
    knob.x = clampedX;
    fill.width = Math.max(0, width * value);
    percentText.setText(`${Math.round(value * 100)}%`);
    if (onChange) onChange(value);
  };

  knob.on('drag', (_pointer, dragX) => {
    updateFromLocalX(dragX);
  });

  track.on('pointerdown', (pointer) => {
    const localX = pointer.x - container.x;
    updateFromLocalX(localX);
  });

  container.add([labelText, percentText, track, fill, knob]);

  return { container };
}
