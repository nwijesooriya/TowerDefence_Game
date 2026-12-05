import Phaser from 'phaser';
import { BATTLEFIELD_CONFIG } from '../config/battlefieldConfig.js';
import { Castle } from '../entities/Castle.js';
import { gameState } from '../systems/GameState.js';
import { drawBattlefieldBackground } from '../ui/BattlefieldBackground.js';
import { drawBattlefieldGround } from '../ui/BattlefieldGround.js';
import { drawCastle } from '../ui/CastleView.js';
import { BattleHud } from '../ui/BattleHud.js';

export class BattleScene extends Phaser.Scene {
  constructor() {
    super({ key: 'BattleScene' });
    this.castle = null;
    this.hud = null;
  }

  create() {
    const team = gameState.getSelectedTeam();
    const level = gameState.getCurrentLevel();

    // Separate visual layers: background, ground, and castle
    drawBattlefieldBackground(this, BATTLEFIELD_CONFIG.groundY);
    drawBattlefieldGround(this, BATTLEFIELD_CONFIG);
    drawCastle(this, BATTLEFIELD_CONFIG, team);

    this.castle = new Castle(
      BATTLEFIELD_CONFIG.defaultCastleMaxHp,
      BATTLEFIELD_CONFIG.castleGateX,
      BATTLEFIELD_CONFIG.gateCheckpointX
    );

    this.hud = new BattleHud(this, 'BattleScene');
    this.hud.updateCastleHealth(this.castle);
    this.hud.setLevelAndWave(level, 1, level);
  }
}
