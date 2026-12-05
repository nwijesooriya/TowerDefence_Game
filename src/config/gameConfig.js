import Phaser from 'phaser';

export const GAME_WIDTH = 1280;
export const GAME_HEIGHT = 720;

export function createGameConfig(scenes) {
  return {
    type: Phaser.AUTO,
    backgroundColor: '#24201c',
    scale: {
      parent: 'game-container',
      mode: Phaser.Scale.FIT,
      autoCenter: Phaser.Scale.CENTER_BOTH,
      width: GAME_WIDTH,
      height: GAME_HEIGHT,
      resizeInterval: 100,
    },
    scene: scenes,
  };
}
