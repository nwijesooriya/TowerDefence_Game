import { AUDIO_KEYS } from '../config/audioConfig.js';
import { GAME_HEIGHT, GAME_WIDTH } from '../config/gameConfig.js';
import { TROOP_CLASSES, TROOP_STATS } from '../config/troopConfig.js';
import { DEPLOYMENT_PHASES } from '../config/waveConfig.js';
import { audioManager } from '../systems/AudioManager.js';
import { UI_COLORS } from './uiComponents.js';

export class DeploymentBar {
  constructor(scene, onSelectClass) {
    this.scene = scene;
    this.onSelectClass = onSelectClass;
    this.classButtons = {};

    const barY = GAME_HEIGHT - 60;

    // Bar shadow
    scene.add
      .rectangle(GAME_WIDTH / 2 + 3, barY + 3, GAME_WIDTH - 32, 92, 0x0a0908, 0.4)
      .setDepth(999);

    scene.add
      .rectangle(GAME_WIDTH / 2, barY, GAME_WIDTH - 32, 92, UI_COLORS.panelBg, 0.94)
      .setStrokeStyle(2, UI_COLORS.panelBorder)
      .setDepth(1000);

    // Inner border highlight
    scene.add
      .rectangle(GAME_WIDTH / 2, barY, GAME_WIDTH - 42, 82, 0x000000, 0)
      .setStrokeStyle(1, 0xffffff, 0.08)
      .setDepth(1000);

    // Left: Preparation countdown & Enemy composition
    this.prepText = scene.add
      .text(36, barY - 18, 'Preparation: 10s', {
        fontFamily: 'Georgia, serif',
        fontSize: '20px',
        fontStyle: 'bold',
        color: UI_COLORS.textGold,
        shadow: {
          offsetX: 1,
          offsetY: 1,
          color: '#000000',
          blur: 2,
          stroke: false,
          fill: true
        }
      })
      .setOrigin(0, 0.5)
      .setDepth(1001);

    this.enemyText = scene.add
      .text(36, barY + 16, 'Enemy: Hidden', {
        fontFamily: 'sans-serif',
        fontSize: '16px',
        color: UI_COLORS.textMuted,
        shadow: {
          offsetX: 1,
          offsetY: 1,
          color: '#000000',
          blur: 2,
          stroke: false,
          fill: true
        }
      })
      .setOrigin(0, 0.5)
      .setDepth(1001);

    // Center: 3 Troop Class Buttons
    const classes = [
      { key: TROOP_CLASSES.INFANTRY, x: 470, sub: 'Strong vs Archer' },
      { key: TROOP_CLASSES.CAVALRY, x: 645, sub: 'Strong vs Infantry' },
      { key: TROOP_CLASSES.ARCHER, x: 820, sub: 'Strong vs Cavalry' },
    ];

    for (const item of classes) {
      this.classButtons[item.key] = this.createTroopButton(
        item.x,
        barY,
        item.key,
        TROOP_STATS[item.key].label,
        item.sub
      );
    }

    // Right: Squad 1 & Squad 2 status
    this.squad1Text = scene.add
      .text(945, barY - 16, 'Squad 1: Ready', {
        fontFamily: 'sans-serif',
        fontSize: '16px',
        fontStyle: 'bold',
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
      .setOrigin(0, 0.5)
      .setDepth(1001);

    this.squad2Text = scene.add
      .text(945, barY + 16, 'Squad 2: Locked', {
        fontFamily: 'sans-serif',
        fontSize: '16px',
        color: UI_COLORS.textMuted,
        shadow: {
          offsetX: 1,
          offsetY: 1,
          color: '#000000',
          blur: 2,
          stroke: false,
          fill: true
        }
      })
      .setOrigin(0, 0.5)
      .setDepth(1001);
  }

  createTroopButton(x, y, troopClass, title, defaultSub) {
    const container = this.scene.add.container(x, y).setDepth(1001);

    // Button shadow
    const shadow = this.scene.add
      .rectangle(2, 2, 160, 62, 0x0a0908, 0.5);

    const bg = this.scene.add
      .rectangle(0, 0, 160, 62, UI_COLORS.buttonBg)
      .setStrokeStyle(2, UI_COLORS.buttonBorder)
      .setInteractive({ useHandCursor: true });

    // Inner highlight
    const highlight = this.scene.add
      .rectangle(0, -29, 154, 2, 0xffffff, 0.15)
      .setOrigin(0.5, 0);

    const titleText = this.scene.add
      .text(0, -10, title, {
        fontFamily: 'Georgia, serif',
        fontSize: '18px',
        fontStyle: 'bold',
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
      .setOrigin(0.5);

    const subText = this.scene.add
      .text(0, 13, defaultSub, {
        fontFamily: 'sans-serif',
        fontSize: '12px',
        color: UI_COLORS.textGold,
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

    container.add([shadow, bg, highlight, titleText, subText]);

    const btnState = {
      container,
      bg,
      titleText,
      subText,
      defaultSub,
      enabled: true,
      shadow,
      highlight,
    };

    bg.on('pointerover', () => {
      if (!btnState.enabled) return;
      bg.setFillStyle(UI_COLORS.buttonHover);
      highlight.setFillStyle(0xffffff, 0.25);
      shadow.setPosition(3, 3);
      container.setScale(1.04);
    });

    bg.on('pointerout', () => {
      bg.setFillStyle(btnState.enabled ? UI_COLORS.buttonBg : 0x221e1a);
      highlight.setFillStyle(btnState.enabled ? 0xffffff : 0x000000, btnState.enabled ? 0.15 : 0);
      shadow.setPosition(2, 2);
      container.setScale(1);
    });

    bg.on('pointerdown', () => {
      if (!btnState.enabled) return;
      shadow.setPosition(0, 0);
      container.setScale(0.98);
    });

    bg.on('pointerup', () => {
      if (!btnState.enabled) return;
      shadow.setPosition(3, 3);
      container.setScale(1.04);
      audioManager.playSfx(AUDIO_KEYS.SFX_BUTTON_CLICK);
      this.onSelectClass(troopClass);
    });

    return btnState;
  }

  sync(manager) {
    // Preparation & Enemy text
    if (!manager.enemySpawned) {
      const secs = Math.ceil(manager.prepRemainingMs / 1000);
      this.prepText.setText(`Preparation: ${secs}s`);
      this.prepText.setColor(UI_COLORS.textGold);
      this.enemyText.setText('Enemy: Hidden');
      this.enemyText.setColor(UI_COLORS.textMuted);
    } else {
      this.prepText.setText('Enemy Wave Active');
      this.prepText.setColor('#e68a73');
      const names = manager.enemyClasses.map((c) => TROOP_STATS[c].label).join(' + ');
      this.enemyText.setText(`Enemy: ${names}`);
      this.enemyText.setColor(UI_COLORS.textLight);
    }

    // Squad 1 & Squad 2 statuses
    if (manager.deploymentPhase === DEPLOYMENT_PHASES.READY_FIRST) {
      this.squad1Text.setText('Squad 1: Ready (4 troops)');
      this.squad1Text.setColor('#7cd67c');
      this.squad2Text.setText('Squad 2: Locked');
      this.squad2Text.setColor(UI_COLORS.textMuted);
    } else if (manager.deploymentPhase === DEPLOYMENT_PHASES.LOCKED_GATE_EXIT) {
      const cls1 = TROOP_STATS[manager.firstSquadClass].label;
      this.squad1Text.setText(`Squad 1: ${cls1} (Exiting)`);
      this.squad1Text.setColor(UI_COLORS.textGold);
      this.squad2Text.setText('Squad 2: Waiting for Gate');
      this.squad2Text.setColor(UI_COLORS.textMuted);
    } else if (manager.deploymentPhase === DEPLOYMENT_PHASES.READY_SECOND) {
      const cls1 = TROOP_STATS[manager.firstSquadClass].label;
      this.squad1Text.setText(`Squad 1: ${cls1} (Deployed)`);
      this.squad1Text.setColor(UI_COLORS.textLight);
      this.squad2Text.setText('Squad 2: Ready (4 troops)');
      this.squad2Text.setColor('#7cd67c');
    } else {
      const cls1 = TROOP_STATS[manager.firstSquadClass].label;
      const cls2 = TROOP_STATS[manager.secondSquadClass].label;
      this.squad1Text.setText(`Squad 1: ${cls1} (Deployed)`);
      this.squad1Text.setColor(UI_COLORS.textLight);
      this.squad2Text.setText(`Squad 2: ${cls2} (Deployed)`);
      this.squad2Text.setColor(UI_COLORS.textLight);
    }

    // Button states
    for (const [cls, btn] of Object.entries(this.classButtons)) {
      const enabled = manager.canSelectClass(cls);
      btn.enabled = enabled;

      if (enabled) {
        btn.container.setAlpha(1);
        btn.bg.setFillStyle(UI_COLORS.buttonBg);
        btn.bg.setStrokeStyle(2, UI_COLORS.buttonBorder);
        btn.highlight.setFillStyle(0xffffff, 0.15);
        btn.shadow.setPosition(2, 2);
        if (btn.bg.input) btn.bg.input.cursor = 'pointer';
        btn.subText.setText(btn.defaultSub);
        btn.subText.setColor(UI_COLORS.textGold);
      } else {
        btn.container.setAlpha(0.5);
        btn.container.setScale(1);
        btn.bg.setFillStyle(0x221e1a);
        btn.bg.setStrokeStyle(1.5, 0x5c5246);
        btn.highlight.setFillStyle(0x000000, 0);
        btn.shadow.setPosition(2, 2);
        if (btn.bg.input) btn.bg.input.cursor = 'default';

        if (cls === manager.firstSquadClass || cls === manager.secondSquadClass) {
          btn.subText.setText('Deployed');
        } else if (manager.deploymentPhase === DEPLOYMENT_PHASES.LOCKED_GATE_EXIT) {
          btn.subText.setText('Gate Busy');
        } else {
          btn.subText.setText('Locked');
        }
        btn.subText.setColor(UI_COLORS.textMuted);
      }
    }
  }
}
