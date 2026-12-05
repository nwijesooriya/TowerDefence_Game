import Phaser from 'phaser';
import { GAME_HEIGHT, GAME_WIDTH } from '../config/gameConfig.js';

export class TestScene extends Phaser.Scene {
  constructor() {
    super({ key: 'TestScene' });
  }

  create() {
    const centerX = GAME_WIDTH / 2;
    const centerY = GAME_HEIGHT / 2;

    this.add
      .rectangle(centerX, centerY, GAME_WIDTH - 48, GAME_HEIGHT - 48)
      .setStrokeStyle(2, 0xc8a45d);

    this.add
      .text(centerX, centerY - 36, 'Medieval Castle Defence', {
        fontFamily: 'Georgia, serif',
        fontSize: '42px',
        color: '#f2e6cf',
      })
      .setOrigin(0.5);

    this.add
      .text(centerX, centerY + 20, `Foundation Ready — Phaser ${Phaser.VERSION}`, {
        fontFamily: 'sans-serif',
        fontSize: '20px',
        color: '#b8aa92',
      })
      .setOrigin(0.5);
  }
}
