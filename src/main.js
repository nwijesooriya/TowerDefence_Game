import Phaser from 'phaser';
import { createGameConfig } from './config/gameConfig.js';
import { BootScene } from './scenes/BootScene.js';
import { MainMenuScene } from './scenes/MainMenuScene.js';
import { TeamSelectScene } from './scenes/TeamSelectScene.js';
import { SettingsScene } from './scenes/SettingsScene.js';
import { BattlePlaceholderScene } from './scenes/BattlePlaceholderScene.js';

const config = createGameConfig([
  BootScene,
  MainMenuScene,
  TeamSelectScene,
  SettingsScene,
  BattlePlaceholderScene,
]);

export const game = new Phaser.Game(config);

window.addEventListener('resize', () => {
  if (game.scale) {
    game.scale.refresh();
  }
});
