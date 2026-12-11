import Phaser from 'phaser';
import { AUDIO_KEYS } from '../config/audioConfig.js';
import { BATTLEFIELD_CONFIG } from '../config/battlefieldConfig.js';
import { ENEMY_GATE_ATTACK_CONFIG } from '../config/enemyConfig.js';
import { GAME_WIDTH } from '../config/gameConfig.js';
import { WAVE_TIMING_CONFIG } from '../config/waveConfig.js';
import { MAX_LEVELS, getLevelConfig } from '../data/levels.js';
import { Castle } from '../entities/Castle.js';
import { audioManager } from '../systems/AudioManager.js';
import { CombatSystem } from '../systems/CombatSystem.js';
import { spawnEnemyWave } from '../systems/EnemySpawner.js';
import { gameState } from '../systems/GameState.js';
import { spawnSquad } from '../systems/SquadSpawner.js';
import { WaveDeploymentManager } from '../systems/WaveDeploymentManager.js';
import { drawBattlefieldBackground } from '../ui/BattlefieldBackground.js';
import { drawBattlefieldGround } from '../ui/BattlefieldGround.js';
import { BattleHud } from '../ui/BattleHud.js';
import { drawCastle, openCastleDoor, closeCastleDoor } from '../ui/CastleView.js';
import { DeploymentBar } from '../ui/DeploymentBar.js';
import {
  showCampaignVictoryOverlay,
  showDefeatOverlay,
  showLevelVictoryOverlay,
} from '../ui/OutcomeOverlay.js';
import { UI_COLORS } from '../ui/uiComponents.js';

export class BattleScene extends Phaser.Scene {
  constructor() {
    super({ key: 'BattleScene' });
    this.levelConfig = null;
    this.castle = null;
    this.hud = null;
    this.combatSystem = null;
    this.waveManager = null;
    this.deploymentBar = null;
    this.allies = [];
    this.enemies = [];
    this.isBattleOver = false;
    this.isWaveTransitioning = false;
    this.waveTransitionTimerMs = 0;
    this.transitionBanner = null;
    this.currentWave = 1;
  }

  create() {
    this.allies = [];
    this.enemies = [];
    this.isBattleOver = false;
    this.isWaveTransitioning = false;
    this.waveTransitionTimerMs = 0;
    this.transitionBanner = null;
    this.currentWave = 1;

    const allyColor = gameState.getSelectedTeam();
    this.levelConfig = getLevelConfig(gameState.getCurrentLevel());

    // Separate visual layers: background, ground, and castle
    drawBattlefieldBackground(this, BATTLEFIELD_CONFIG.groundY);
    drawBattlefieldGround(this, BATTLEFIELD_CONFIG);
    drawCastle(this, BATTLEFIELD_CONFIG, allyColor);

    this.castle = new Castle(
      this.levelConfig.castleMaxHp,
      BATTLEFIELD_CONFIG.castleGateX,
      BATTLEFIELD_CONFIG.gateCheckpointX
    );

    this.hud = new BattleHud(this, 'BattleScene');
    this.hud.updateCastleHealth(this.castle);
    this.hud.setLevelAndWave(
      this.levelConfig.level,
      this.currentWave,
      this.levelConfig.waves
    );

    this.combatSystem = new CombatSystem(this);
    this.waveManager = new WaveDeploymentManager(BATTLEFIELD_CONFIG.gateCheckpointX);
    this.deploymentBar = new DeploymentBar(this, (troopClass) =>
      this.handleDeploySelection(troopClass)
    );
    this.deploymentBar.sync(this.waveManager);

    audioManager.playMusic(AUDIO_KEYS.MUSIC_BATTLE);
    this.events.once('shutdown', () => {
      if (this.combatSystem) {
        this.combatSystem.clear();
      }
      this.allies = [];
      this.enemies = [];
      audioManager.stopAllSfx();
      audioManager.stopMusic();
    });
  }

  handleDeploySelection(troopClass) {
    if (this.isBattleOver || this.isWaveTransitioning) return;
    if (!this.waveManager.canSelectClass(troopClass)) return;

    // Open castle door when deploying troops
    openCastleDoor(this);

    const allyColor = gameState.getSelectedTeam();
    const squad = spawnSquad(this, {
      troopClass,
      team: 'ally',
      teamColorKey: allyColor,
      spawnX: BATTLEFIELD_CONFIG.castleGateX,
      groundY: BATTLEFIELD_CONFIG.groundY,
    });

    this.allies.push(...squad);
    this.waveManager.recordDeployment(troopClass, squad);
    this.deploymentBar.sync(this.waveManager);

    // Close door after troops exit (after 2 seconds)
    this.time.delayedCall(2000, () => {
      closeCastleDoor(this);
    });
  }

  spawnCurrentEnemyWave() {
    const enemyColor = gameState.getEnemyTeam();
    const wave = spawnEnemyWave(this, {
      enemyColorKey: enemyColor,
      spawnX: BATTLEFIELD_CONFIG.enemySpawnX,
      groundY: BATTLEFIELD_CONFIG.groundY,
      levelModifiers: this.levelConfig.enemyModifiers,
    });

    this.enemies.push(...wave.soldiers);
    this.waveManager.setEnemyClasses(wave.classes);
  }

  handleCastleDamaged(castle) {
    audioManager.playSfx(AUDIO_KEYS.SFX_CASTLE_DAMAGE);
    this.hud.updateCastleHealth(castle);
    if (castle.isDestroyed() && !this.isBattleOver) {
      this.triggerDefeat();
    }
  }

  handleWaveComplete() {
    this.combatSystem.clear();

    if (this.currentWave < this.levelConfig.waves) {
      this.beginWaveTransition();
      return;
    }

    this.triggerLevelVictory();
  }

  beginWaveTransition() {
    this.isWaveTransitioning = true;
    this.waveTransitionTimerMs = WAVE_TIMING_CONFIG.waveTransitionDurationMs;

    const nextWave = this.currentWave + 1;
    const banner = this.add.container(GAME_WIDTH / 2, 165).setDepth(1500);
    const bg = this.add
      .rectangle(0, 0, 520, 66, UI_COLORS.panelBg, 0.95)
      .setStrokeStyle(2, UI_COLORS.panelBorder);
    const text = this.add
      .text(0, 0, `Wave ${this.currentWave} Cleared! Preparing Wave ${nextWave}...`, {
        fontFamily: 'Georgia, serif',
        fontSize: '22px',
        fontStyle: 'bold',
        color: UI_COLORS.textGold,
      })
      .setOrigin(0.5);

    banner.add([bg, text]);
    banner.setAlpha(0);
    this.tweens.add({
      targets: banner,
      alpha: 1,
      duration: 220,
      ease: 'Sine.easeOut',
    });
    this.transitionBanner = banner;
  }

  finishWaveTransition() {
    if (this.transitionBanner) {
      this.transitionBanner.destroy(true);
      this.transitionBanner = null;
    }
    this.isWaveTransitioning = false;
    this.currentWave += 1;

    this.hud.setLevelAndWave(
      this.levelConfig.level,
      this.currentWave,
      this.levelConfig.waves
    );
    this.waveManager.resetWave(this.currentWave);
    this.deploymentBar.sync(this.waveManager);
  }

  triggerLevelVictory() {
    this.isBattleOver = true;

    if (this.levelConfig.level < MAX_LEVELS) {
      audioManager.stopAllSfx();
      audioManager.playSfx(AUDIO_KEYS.SFX_LEVEL_WIN);
      showLevelVictoryOverlay(this, {
        levelNumber: this.levelConfig.level,
        onNextLevel: () => {
          audioManager.stopAllSfx();
          gameState.setCurrentLevel(this.levelConfig.level + 1);
          this.scene.restart();
        },
        onMainMenu: () => {
          audioManager.stopAllSfx();
          this.scene.start('MainMenuScene');
        },
      });
    } else {
      audioManager.stopAllSfx();
      audioManager.playMusic(AUDIO_KEYS.MUSIC_KING_CELEBRATION);
      showCampaignVictoryOverlay(this, {
        teamColorKey: gameState.getSelectedTeam(),
        onMainMenu: () => this.scene.start('MainMenuScene'),
      });
    }
  }

  triggerDefeat() {
    this.isBattleOver = true;
    this.isWaveTransitioning = false;
    if (this.transitionBanner) {
      this.transitionBanner.destroy(true);
      this.transitionBanner = null;
    }
    this.combatSystem.clear();
    audioManager.stopAllSfx();
    audioManager.stopMusic();
    audioManager.playSfx(AUDIO_KEYS.SFX_DEFEAT);
    showDefeatOverlay(this, {
      onRetry: () => this.scene.restart(),
      onMainMenu: () => this.scene.start('MainMenuScene'),
    });
  }

  update(_time, delta) {
    if (this.isBattleOver) return;

    if (this.isWaveTransitioning) {
      this.waveTransitionTimerMs -= delta;
      if (this.waveTransitionTimerMs <= 0) {
        this.finishWaveTransition();
      }
      return;
    }

    const result = this.combatSystem.update(delta, this.allies, this.enemies, {
      castle: this.castle,
      groundY: BATTLEFIELD_CONFIG.groundY,
      onCastleDamaged: (castle) => this.handleCastleDamaged(castle),
    });
    this.allies = result.allies;
    this.enemies = result.enemies;

    if (this.isBattleOver) return;

    const { shouldSpawnEnemies, waveJustCompleted } = this.waveManager.update(
      delta,
      this.enemies.length
    );

    if (shouldSpawnEnemies) {
      this.spawnCurrentEnemyWave();
    }

    this.deploymentBar.sync(this.waveManager);

    if (waveJustCompleted) {
      this.handleWaveComplete();
      return;
    }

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
