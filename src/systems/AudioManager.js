import { AUDIO_ASSET_MANIFEST } from '../config/audioConfig.js';
import { settingsManager } from './SettingsManager.js';

class AudioManager {
  constructor() {
    this.sound = null;
    this.cache = null;
    this.currentMusic = null;
    this.currentMusicKey = null;
    this.pendingMusicKey = null;
    this.unsubscribeSettings = null;
  }

  init(soundManager, cacheManager) {
    this.sound = soundManager;
    this.cache = cacheManager;

    if (!this.unsubscribeSettings) {
      this.unsubscribeSettings = settingsManager.subscribe(({ musicVolume }) => {
        if (this.currentMusic && typeof this.currentMusic.setVolume === 'function') {
          this.currentMusic.setVolume(musicVolume);
        }
      });
    }
  }

  hasAudio(key) {
    return Boolean(this.cache && this.cache.audio && this.cache.audio.exists(key));
  }

  playMusic(key, { loop = true } = {}) {
    if (!this.sound || !this.hasAudio(key)) {
      this.pendingMusicKey = null;
      return false;
    }

    if (this.currentMusicKey === key && this.currentMusic && this.currentMusic.isPlaying) {
      return true;
    }

    if (this.sound.locked) {
      this.pendingMusicKey = key;
      this.sound.once('unlocked', () => {
        if (this.pendingMusicKey === key) {
          this.playMusic(key, { loop });
        }
      });
      return false;
    }

    this.stopMusic();

    this.currentMusic = this.sound.add(key, {
      loop,
      volume: settingsManager.getMusicVolume(),
    });
    this.currentMusicKey = key;
    this.pendingMusicKey = null;
    this.currentMusic.play();
    return true;
  }

  pauseMusic() {
    if (this.currentMusic && this.currentMusic.isPlaying) {
      this.currentMusic.pause();
    }
  }

  resumeMusic() {
    if (this.currentMusic && this.currentMusic.isPaused) {
      this.currentMusic.setVolume(settingsManager.getMusicVolume());
      this.currentMusic.resume();
    }
  }

  stopMusic() {
    this.pendingMusicKey = null;
    if (this.currentMusic) {
      this.currentMusic.stop();
      this.currentMusic.destroy();
      this.currentMusic = null;
      this.currentMusicKey = null;
    }
  }

  playSfx(key, { volumeScale = 1 } = {}) {
    if (!this.sound || this.sound.locked || !this.hasAudio(key)) {
      return false;
    }

    const volume = Math.max(0, Math.min(1, settingsManager.getSfxVolume() * volumeScale));
    if (volume <= 0) return false;

    this.sound.play(key, { volume });
    return true;
  }

  getMissingAssets() {
    return AUDIO_ASSET_MANIFEST.filter((item) => !this.hasAudio(item.key)).map(
      (item) => `public/assets/audio/${item.filename}`
    );
  }
}

export const audioManager = new AudioManager();
