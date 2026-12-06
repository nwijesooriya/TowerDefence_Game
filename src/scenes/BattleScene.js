import Phaser from 'phaser';
import { BATTLEFIELD_CONFIG } from '../config/battlefieldConfig.js';
import { ENEMY_GATE_ATTACK_CONFIG } from '../config/enemyConfig.js';
import { GAME_HEIGHT, GAME_WIDTH } from '../config/gameConfig.js';
import { TROOP_CLASSES, TROOP_STATS } from '../config/troopConfig.js';
import { Castle } from '../entities/Castle.js';
import { CombatSystem } from '../systems/CombatSystem.js';
import { spawnEnemyWave } from '../systems/EnemySpawner.js';
import { gameState } from '../systems/GameState.js';
import { spawnSquad } from '../systems/SquadSpawner.js';
import { drawBattlefieldBackground } from '../ui/BattlefieldBackground.js';
import { drawBattlefieldGround } from '../ui/BattlefieldGround.js';
import { BattleHud } from '../ui/BattleHud.js';
import { drawCastle } from '../ui/CastleView.js';
import { showDefeatOverlay } from '../ui/OutcomeOverlay.js';
import { UI_COLORS, createButton } from '../ui/uiComponents.js';

export class BattleScene extends Phaser.Scene {
  constructor() {
    super({ key: 'BattleScene' });
    this.castle = null;
    this.hud = null;
    this.combatSystem = null;
    this.allies = [];
    this.enemies = [];
    this.isBattleOver = false;
    this.enemyCompositionText = null;
  }

  create() {
    this.allies = [];
    this.enemies = [];
    this.isBattleOver = false;

    const allyColor = gameState.getSelectedTeam();
    const enemyColor = gameState.getEnemyTeam();
    const level = gameState.getCurrentLevel();

    // Separate visual layers: background, ground, and castle
    drawBattlefieldBackground(this, BATTLEFIELD_CONFIG.groundY);
    drawBattlefieldGround(this, BATTLEFIELD_CONFIG);
    drawCastle(this, BATTLEFIELD_CONFIG, allyColor);

    this.castle = new Castle(
      BATTLEFIELD_CONFIG.defaultCastleMaxHp,
      BATTLEFIELD_CONFIG.castleGateX,
      BATTLEFIELD_CONFIG.gateCheckpointX
    );

    this.hud = new BattleHud(this, 'BattleScene');
    this.hud.updateCastleHealth(this.castle);
    this.hud.setLevelAndWave(level, 1, level);

    this.combatSystem = new CombatSystem(this);
    this.createPhase6TestBar(allyColor, enemyColor);
  }

  createPhase6TestBar(allyColor, enemyColor) {
    const barY = GAME_HEIGHT - 56;
    this.add
      .rectangle(GAME_WIDTH / 2, barY, GAME_WIDTH - 32, 76, UI_COLORS.panelBg, 0.92)
      .setStrokeStyle(2, UI_COLORS.panelBorder)
      .setDepth(1000);

    const allyButtons = [
      { label: 'Ally Infantry', x: 115, cls: TROOP_CLASSES.INFANTRY },
      { label: 'Ally Cavalry', x: 275, cls: TROOP_CLASSES.CAVALRY },
      { label: 'Ally Archer', x: 435, cls: TROOP_CLASSES.ARCHER },
    ];

    for (const btn of allyButtons) {
      const { container } = createButton(
        this,
        btn.x,
        barY,
        146,
        44,
        btn.label,
        () => this.spawnTestAllySquad(btn.cls, allyColor),
        { fontSize: '15px' }
      );
      container.setDepth(1001);
    }

    const { container: enemyWaveBtn } = createButton(
      this,
      660,
      barY,
      210,
      44,
      'Spawn Enemy Wave (8)',
      () => this.spawnTestEnemyWave(enemyColor),
      { fontSize: '15px', fillColor: 0x4f3524, hoverColor: 0x6b4730 }
    );
    enemyWaveBtn.setDepth(1001);

    this.enemyCompositionText = this.add
      .text(895, barY, 'Enemy Wave: None', {
        fontFamily: 'sans-serif',
        fontSize: '15px',
        color: UI_COLORS.textGold,
      })
      .setOrigin(0.5)
      .setDepth(1001);

    const { container: clearBtn } = createButton(
      this,
      1130,
      barY,
      176,
      44,
      'Clear Field',
      () => this.clearField(),
      { fontSize: '15px', fillColor: 0x6b2824, hoverColor: 0x8c3530 }
    );
    clearBtn.setDepth(1001);
  }

  spawnTestAllySquad(troopClass, allyColor) {
    if (this.isBattleOver) return;
    const squad = spawnSquad(this, {
      troopClass,
      team: 'ally',
      teamColorKey: allyColor,
      spawnX: BATTLEFIELD_CONFIG.castleGateX,
      groundY: BATTLEFIELD_CONFIG.groundY,
    });
    this.allies.push(...squad);
  }

  spawnTestEnemyWave(enemyColor) {
    if (this.isBattleOver) return;
    const wave = spawnEnemyWave(this, {
      enemyColorKey: enemyColor,
      spawnX: BATTLEFIELD_CONFIG.enemySpawnX,
      groundY: BATTLEFIELD_CONFIG.groundY,
    });
    this.enemies.push(...wave.soldiers);

    const names = wave.classes.map((c) => TROOP_STATS[c].label).join(' + ');
    this.enemyCompositionText.setText(`Enemy Wave: ${names}`);
  }

  clearField() {
    this.combatSystem.clear();
    for (const troop of [...this.allies, ...this.enemies]) {
      troop.destroy();
    }
    this.allies = [];
    this.enemies = [];
    this.enemyCompositionText.setText('Enemy Wave: None');
  }

  handleCastleDamaged(castle) {
    this.hud.updateCastleHealth(castle);
    if (castle.isDestroyed() && !this.isBattleOver) {
      this.triggerDefeat();
    }
  }

  triggerDefeat() {
    this.isBattleOver = true;
    this.combatSystem.clear();
    showDefeatOverlay(this, {
      onRetry: () => this.scene.restart(),
      onMainMenu: () => this.scene.start('MainMenuScene'),
    });
  }

  update(_time, delta) {
    if (this.isBattleOver) return;

    const result = this.combatSystem.update(delta, this.allies, this.enemies, {
      castle: this.castle,
      groundY: BATTLEFIELD_CONFIG.groundY,
      onCastleDamaged: (castle) => this.handleCastleDamaged(castle),
    });
    this.allies = result.allies;
    this.enemies = result.enemies;

    if (this.isBattleOver) return;

    const enemyMinX =
      BATTLEFIELD_CONFIG.castleGateX + ENEMY_GATE_ATTACK_CONFIG.gateStandOffX;
    const maxX = BATTLEFIELD_CONFIG.battlefieldMaxX;

    for (const troop of this.allies) {
      troop.updateMovement(delta, BATTLEFIELD_CONFIG.castleGateX - 80, maxX);
    }

    for (const troop of this.enemies) {
      troop.updateMovement(delta, enemyMinX, BATTLEFIELD_CONFIG.enemySpawnX + 140);
    }
  }
}
