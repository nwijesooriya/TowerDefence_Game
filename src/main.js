import Phaser from 'phaser';
import { createGameConfig } from './config/gameConfig.js';
import { BootScene } from './scenes/BootScene.js';
import { TestScene } from './scenes/TestScene.js';

const config = createGameConfig([BootScene, TestScene]);

export const game = new Phaser.Game(config);

window.addEventListener('resize', () => {
  if (game.scale) {
    game.scale.refresh();
  }
});
