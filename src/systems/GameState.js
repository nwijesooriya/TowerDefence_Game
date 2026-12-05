class GameState {
  constructor() {
    this.selectedTeam = 'blue';
    this.currentLevel = 1;
  }

  setSelectedTeam(team) {
    if (team === 'red' || team === 'blue') {
      this.selectedTeam = team;
    }
  }

  getSelectedTeam() {
    return this.selectedTeam;
  }

  getEnemyTeam() {
    return this.selectedTeam === 'red' ? 'blue' : 'red';
  }

  prepareNewCampaign() {
    this.currentLevel = 1;
  }

  setCurrentLevel(level) {
    this.currentLevel = Math.max(1, Math.min(5, level));
  }

  getCurrentLevel() {
    return this.currentLevel;
  }
}

export const gameState = new GameState();
