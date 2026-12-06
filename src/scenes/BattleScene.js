import Phaser from 'phaser';
import { BATTLEFIELD_CONFIG } from '../config/battlefieldConfig.js';
import { GAME_HEIGHT, GAME_WIDTH } from '../config/gameConfig.js';
import { TROOP_CLASSES } from '../config/troopConfig.js';
import { Castle } from '../entities/Castle.js';
import { gameState } from '../systems/GameState.js';
import { CombatSystem } from '../systems/CombatSystem.js';
import { spawnSquad } from '../systems/SquadSpawner.js';
import { drawBattlefieldBackground } from '../ui/BattlefieldBackground.js';
import { drawBattlefieldGround } from '../ui/BattlefieldGround.js';
import { BattleHud } from '../ui/BattleHud.js';
import { drawCastle } from '../ui/CastleView.js';
import { UI_COLORS, createButton } from '../ui/uiComponents.js';

export class BattleScene extends Phaser.Scene {
  constructor() {
    super({ key: 'BattleScene' });
    this.castle = null;
    this.hud = null;
    this.allies = [];
    this.enemies = [];
  }

  create() {
    this.allies = [];
    this.enemies = [];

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
    this.createPhase5TestBar(allyColor, enemyColor);
  }

  createPhase5TestBar(allyColor, enemyColor) {
    const barY = GAME_HEIGHT - 56;
    this.add
      .rectangle(GAME_WIDTH / 2, barY, GAME_WIDTH - 32, 76, UI_COLORS.panelBg, 0.92)
      .setStrokeStyle(2, UI_COLORS.panelBorder)
      .setDepth(1000);

    const buttons = [
      { label: 'Ally Infantry', x: 115, team: 'ally', cls: TROOP_CLASSES.INFANTRY },
      { label: 'Ally Cavalry', x: 275, team: 'ally', cls: TROOP_CLASSES.CAVALRY },
      { label: 'Ally Archer', x: 435, team: 'ally', cls: TROOP_CLASSES.ARCHER },
      { label: 'Enemy Infantry', x: 615, team: 'enemy', cls: TROOP_CLASSES.INFANTRY },
      { label: 'Enemy Cavalry', x: 775, team: 'enemy', cls: TROOP_CLASSES.CAVALRY },
      { label: 'Enemy Archer', x: 935, team: 'enemy', cls: TROOP_CLASSES.ARCHER },
    ];

    for (const btn of buttons) {
      const { container } = createButton(
        this,
        btn.x,
        barY,
        146,
        44,
        btn.label,
        () => this.spawnTestSquad(btn.team, btn.cls, allyColor, enemyColor),
        { fontSize: '15px' }
      );
      container.setDepth(1001);
    }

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

  clearField() {
    this.combatSystem.clear();
    for (const troop of [...this.allies, ...this.enemies]) {
      troop.destroy();
    }
    this.allies = [];
    this.enemies = [];
  }

  spawnTestSquad(team, troopClass, allyColor, enemyColor) {
    const isAlly = team === 'ally';
    const squad = spawnSquad(this, {
      troopClass,
      team,
      teamColorKey: isAlly ? allyColor : enemyColor,
      spawnX: isAlly ? BATTLEFIELD_CONFIG.castleGateX : BATTLEFIELD_CONFIG.enemySpawnX,
      groundY: BATTLEFIELD_CONFIG.groundY,
    });

    if (isAlly) {
      this.allies.push(...squad);
    } else {
      this.enemies.push(...squad);
    }
  }

  update(_time, delta) {
    const result = this.combatSystem.update(delta, this.allies, this.enemies);
    this.allies = result.allies;
    this.enemies = result.enemies;

    const minX = BATTLEFIELD_CONFIG.castleGateX + 12;
    const maxX = BATTLEFIELD_CONFIG.battlefieldMaxX;

    for (const troop of this.allies) {
      troop.updateMovement(delta, BATTLEFIELD_CONFIG.castleGateX - 80, maxX);
    }

    for (const troop of this.enemies) {
      troop.updateMovement(delta, minX, BATTLEFIELD_CONFIG.enemySpawnX + 80);
    }
  }
}
