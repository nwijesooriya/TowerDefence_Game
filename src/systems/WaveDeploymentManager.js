import { DEPLOYMENT_PHASES, WAVE_TIMING_CONFIG } from '../config/waveConfig.js';
import { TROOP_CLASSES } from '../config/troopConfig.js';

export class WaveDeploymentManager {
  constructor(gateCheckpointX, timingConfig = WAVE_TIMING_CONFIG) {
    this.gateCheckpointX = gateCheckpointX;
    this.timing = timingConfig;
    this.resetWave(1);
  }

  resetWave(waveNumber) {
    this.waveNumber = waveNumber;
    this.prepRemainingMs = this.timing.preparationDurationMs;
    this.enemySpawned = false;
    this.enemyClasses = [];
    this.waveCompleted = false;

    this.deploymentPhase = DEPLOYMENT_PHASES.READY_FIRST;
    this.firstSquadClass = null;
    this.secondSquadClass = null;
    this.firstSquadSoldiers = [];
    this.gateExitElapsedMs = 0;
  }

  update(deltaMs, activeEnemiesCount) {
    if (this.waveCompleted) return { shouldSpawnEnemies: false, waveJustCompleted: false };

    let shouldSpawnEnemies = false;
    if (!this.enemySpawned) {
      this.prepRemainingMs = Math.max(0, this.prepRemainingMs - deltaMs);
      if (this.prepRemainingMs <= 0) {
        this.enemySpawned = true;
        shouldSpawnEnemies = true;
      }
    }

    if (this.deploymentPhase === DEPLOYMENT_PHASES.LOCKED_GATE_EXIT) {
      this.gateExitElapsedMs += deltaMs;
      const livingFirstSquad = this.firstSquadSoldiers.filter((t) => t.isAlive());
      const allClearedCheckpoint =
        livingFirstSquad.length === 0 ||
        livingFirstSquad.every((t) => t.x >= this.gateCheckpointX);
      const timedOut = this.gateExitElapsedMs >= this.timing.secondSquadUnlockTimeoutMs;

      if (allClearedCheckpoint || timedOut) {
        this.deploymentPhase = DEPLOYMENT_PHASES.READY_SECOND;
      }
    }

    let waveJustCompleted = false;
    if (this.enemySpawned && !shouldSpawnEnemies && activeEnemiesCount === 0) {
      this.waveCompleted = true;
      waveJustCompleted = true;
    }

    return { shouldSpawnEnemies, waveJustCompleted };
  }

  canSelectClass(troopClass) {
    if (this.waveCompleted) return false;
    if (!Object.values(TROOP_CLASSES).includes(troopClass)) return false;

    if (this.deploymentPhase === DEPLOYMENT_PHASES.READY_FIRST) {
      return true;
    }
    if (this.deploymentPhase === DEPLOYMENT_PHASES.READY_SECOND) {
      return troopClass !== this.firstSquadClass;
    }
    return false;
  }

  recordDeployment(troopClass, spawnedSoldiers) {
    if (!this.canSelectClass(troopClass)) {
      return { accepted: false, slot: null };
    }

    if (this.deploymentPhase === DEPLOYMENT_PHASES.READY_FIRST) {
      this.firstSquadClass = troopClass;
      this.firstSquadSoldiers = spawnedSoldiers;
      this.gateExitElapsedMs = 0;
      this.deploymentPhase = DEPLOYMENT_PHASES.LOCKED_GATE_EXIT;
      return { accepted: true, slot: 1 };
    }

    if (this.deploymentPhase === DEPLOYMENT_PHASES.READY_SECOND) {
      this.secondSquadClass = troopClass;
      this.deploymentPhase = DEPLOYMENT_PHASES.DEPLOYED_ALL;
      return { accepted: true, slot: 2 };
    }

    return { accepted: false, slot: null };
  }

  setEnemyClasses(classes) {
    this.enemyClasses = [...classes];
  }
}
