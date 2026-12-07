import Phaser from 'phaser';
import { AUDIO_ASSET_MANIFEST } from '../config/audioConfig.js';
import { audioManager } from '../systems/AudioManager.js';

const availableAudioFiles = import.meta.glob('/public/assets/audio/*.{mp3,ogg,wav}');

export class BootScene extends Phaser.Scene {
  constructor() {
    super({ key: 'BootScene' });
  }

  preload() {
    for (const item of AUDIO_ASSET_MANIFEST) {
      const publicPath = `/public/assets/audio/${item.filename}`;
      if (publicPath in availableAudioFiles) {
        this.load.audio(item.key, `assets/audio/${item.filename}`);
      }
    }
  }

  create() {
    audioManager.init(this.sound, this.cache);
    this.scene.start('MainMenuScene');
  }
}
