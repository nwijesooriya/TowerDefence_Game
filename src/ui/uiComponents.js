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

  // Enhanced sky gradient with multiple bands for depth
  g.fillStyle(0x0d121a, 1);
  g.fillRect(0, 0, GAME_WIDTH, GAME_HEIGHT * 0.25);
  g.fillStyle(0x1b2230, 1);
  g.fillRect(0, GAME_HEIGHT * 0.25, GAME_WIDTH, GAME_HEIGHT * 0.20);
  g.fillStyle(0x283142, 1);
  g.fillRect(0, GAME_HEIGHT * 0.45, GAME_WIDTH, GAME_HEIGHT * 0.25);

  // Subtle stars in the sky for atmosphere
  g.fillStyle(0xffffff, 0.4);
  const starPositions = [
    [120, 80], [280, 120], [450, 70], [620, 140], [780, 90],
    [950, 130], [1100, 85], [180, 160], [340, 190], [520, 175],
    [690, 160], [860, 185], [1020, 170], [1150, 150]
  ];
  for (const [sx, sy] of starPositions) {
    g.fillCircle(sx, sy, 1.5);
  }

  // Distant hills with multiple layers for depth
  g.fillStyle(0x1a1f1c, 0.7);
  g.fillTriangle(0, 520, 320, 370, 680, 520);
  g.fillTriangle(480, 520, 900, 340, 1280, 520);

  g.fillStyle(0x242c24, 0.85);
  g.fillTriangle(-50, 540, 280, 400, 620, 540);
  g.fillTriangle(520, 540, 880, 380, 1340, 540);

  // Foreground ground with texture
  g.fillStyle(0x2d3524, 1);
  g.fillRect(0, 500, GAME_WIDTH, GAME_HEIGHT - 500);

  // Ground texture details
  g.fillStyle(0x343d2b, 0.3);
  for (let gx = 0; gx < GAME_WIDTH; gx += 40) {
    for (let gy = 510; gy < GAME_HEIGHT; gy += 25) {
      if ((gx + gy) % 60 === 0) {
        g.fillRect(gx, gy, 8, 4);
      }
    }
  }

  // Enhanced stone castle silhouette on the left horizon
  g.fillStyle(0x1b1a1c, 0.9);
  g.fillRect(50, 330, 160, 170);
  g.fillRect(35, 290, 45, 210);
  g.fillRect(185, 290, 45, 210);

  // Main keep tower
  g.fillStyle(0x161514, 0.85);
  g.fillRect(95, 270, 70, 230);

  // Battlements with more detail
  for (let x = 35; x <= 70; x += 15) {
    g.fillRect(x, 276, 10, 14);
    g.fillStyle(0x2a2825, 0.5);
    g.fillRect(x + 2, 278, 6, 10);
    g.fillStyle(0x1b1a1c, 0.9);
  }
  for (let x = 185; x <= 220; x += 15) {
    g.fillRect(x, 276, 10, 14);
    g.fillStyle(0x2a2825, 0.5);
    g.fillRect(x + 2, 278, 6, 10);
    g.fillStyle(0x1b1a1c, 0.9);
  }
  for (let x = 85; x <= 170; x += 22) {
    g.fillRect(x, 316, 12, 14);
    g.fillStyle(0x2a2825, 0.5);
    g.fillRect(x + 2, 318, 8, 10);
    g.fillStyle(0x1b1a1c, 0.9);
  }

  // Keep tower battlements
  for (let x = 100; x <= 160; x += 18) {
    g.fillRect(x, 256, 10, 14);
  }

  // Decorative flags on castle silhouette
  g.fillStyle(0x8b4513, 0.7);
  g.fillRect(130, 240, 3, 16);
  g.fillStyle(0xc8a45d, 0.6);
  g.fillTriangle(133, 240, 160, 248, 133, 256);

  // Additional distant structure on right
  g.fillStyle(0x18171a, 0.6);
  g.fillRect(1100, 360, 80, 140);
  g.fillRect(1085, 320, 35, 180);
  g.fillRect(1160, 320, 35, 180);
  for (let x = 1085; x <= 1115; x += 15) {
    g.fillRect(x, 306, 10, 14);
  }
  for (let x = 1160; x <= 1190; x += 15) {
    g.fillRect(x, 306, 10, 14);
  }

  // Atmospheric fog/haze near ground
  g.fillStyle(0x3a4048, 0.15);
  g.fillRect(0, 480, GAME_WIDTH, 30);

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

  // Shadow/depth effect
  const shadow = scene.add
    .rectangle(3, 3, width, height, 0x0a0908, 0.6);

  // Main button background with rounded corners effect
  const bg = scene.add
    .rectangle(0, 0, width, height, fillColor)
    .setStrokeStyle(2, borderColor)
    .setInteractive({ useHandCursor: true });

  // Inner highlight for depth
  const highlight = scene.add
    .rectangle(0, -height/2 + 2, width - 6, 2, 0xffffff, 0.15)
    .setOrigin(0.5, 0);

  const text = scene.add
    .text(0, 0, label, {
      fontFamily: 'Georgia, serif',
      fontSize,
      color: UI_COLORS.textLight,
      fontStyle: 'bold',
      shadow: {
        offsetX: 1,
        offsetY: 1,
        color: '#000000',
        blur: 2,
        stroke: false,
        fill: true
      }
    })
    .setOrigin(0.5);

  container.add([shadow, bg, highlight, text]);

  bg.on('pointerover', () => {
    bg.setFillStyle(hoverColor);
    highlight.setFillStyle(0xffffff, 0.25);
    shadow.setPosition(4, 4);
    container.setScale(1.02);
  });

  bg.on('pointerout', () => {
    bg.setFillStyle(fillColor);
    highlight.setFillStyle(0xffffff, 0.15);
    shadow.setPosition(3, 3);
    container.setScale(1);
  });

  bg.on('pointerdown', () => {
    shadow.setPosition(1, 1);
    container.setScale(0.98);
  });

  bg.on('pointerup', () => {
    shadow.setPosition(4, 4);
    container.setScale(1.02);
    audioManager.playSfx(AUDIO_KEYS.SFX_BUTTON_CLICK);
    if (onClick) onClick();
  });

  return { container, bg, text, shadow, highlight };
}

export function createSettingsButton(scene, x, y, callerSceneKey) {
  const container = scene.add.container(x, y);

  // Shadow for depth
  const shadow = scene.add.circle(2, 2, 24, 0x0a0908, 0.5);

  const bg = scene.add
    .circle(0, 0, 24, UI_COLORS.buttonBg)
    .setStrokeStyle(2, UI_COLORS.buttonBorder)
    .setInteractive({ useHandCursor: true });

  const gear = scene.add.graphics();
  drawGearIcon(gear, 0, 0, 11, 0xf2e6cf, UI_COLORS.buttonBg);

  container.add([shadow, bg, gear]);

  bg.on('pointerover', () => {
    bg.setFillStyle(UI_COLORS.buttonHover);
    shadow.setPosition(3, 3);
    container.setScale(1.08);
  });

  bg.on('pointerout', () => {
    bg.setFillStyle(UI_COLORS.buttonBg);
    shadow.setPosition(2, 2);
    container.setScale(1);
  });

  bg.on('pointerdown', () => {
    shadow.setPosition(0, 0);
    container.setScale(0.95);
  });

  bg.on('pointerup', () => {
    shadow.setPosition(3, 3);
    container.setScale(1.08);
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
      shadow: {
        offsetX: 1,
        offsetY: 1,
        color: '#000000',
        blur: 2,
        stroke: false,
        fill: true
      }
    })
    .setOrigin(0, 0.5);

  const percentText = scene.add
    .text(width / 2, -28, `${Math.round(value * 100)}%`, {
      fontFamily: 'sans-serif',
      fontSize: '18px',
      color: UI_COLORS.textGold,
      fontStyle: 'bold',
      shadow: {
        offsetX: 1,
        offsetY: 1,
        color: '#000000',
        blur: 2,
        stroke: false,
        fill: true
      }
    })
    .setOrigin(1, 0.5);

  const trackHeight = 14;
  const track = scene.add
    .rectangle(0, 0, width, trackHeight, UI_COLORS.sliderTrack)
    .setStrokeStyle(2, UI_COLORS.panelBorder)
    .setInteractive({ useHandCursor: true });

  // Track shadow
  const trackShadow = scene.add
    .rectangle(2, 2, width, trackHeight, 0x0a0908, 0.4);

  const fill = scene.add
    .rectangle(-width / 2, 0, width * value, trackHeight - 3, UI_COLORS.sliderFill)
    .setOrigin(0, 0.5);

  const knobX = -width / 2 + width * value;
  const knobShadow = scene.add.circle(knobX + 2, 2, 12, 0x0a0908, 0.5);
  const knob = scene.add
    .circle(knobX, 0, 12, UI_COLORS.sliderKnob)
    .setStrokeStyle(2, UI_COLORS.panelBorder)
    .setInteractive({ useHandCursor: true, draggable: true });

  // Knob highlight
  const knobHighlight = scene.add.circle(knobX - 3, -3, 5, 0xffffff, 0.3);

  scene.input.setDraggable(knob);

  const updateFromLocalX = (localX) => {
    const clampedX = Math.max(-width / 2, Math.min(width / 2, localX));
    value = (clampedX + width / 2) / width;
    knob.x = clampedX;
    knobShadow.x = clampedX + 2;
    knobHighlight.x = clampedX - 3;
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

  container.add([labelText, percentText, trackShadow, track, fill, knobShadow, knob, knobHighlight]);

  return { container };
}
