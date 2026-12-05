const STORAGE_KEY = 'medieval_castle_defence_settings';

const DEFAULT_SETTINGS = {
  musicVolume: 0.7,
  sfxVolume: 0.8,
};

function clampVolume(value) {
  const num = Number(value);
  if (Number.isNaN(num)) return 0;
  return Math.max(0, Math.min(1, Math.round(num * 100) / 100));
}

class SettingsManager {
  constructor() {
    this.state = { ...DEFAULT_SETTINGS };
    this.listeners = new Set();
    this.load();
  }

  load() {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (!raw) return;
      const parsed = JSON.parse(raw);
      if (parsed && typeof parsed === 'object') {
        if ('musicVolume' in parsed) {
          this.state.musicVolume = clampVolume(parsed.musicVolume);
        }
        if ('sfxVolume' in parsed) {
          this.state.sfxVolume = clampVolume(parsed.sfxVolume);
        }
      }
    } catch {
      // Fall back to defaults if localStorage is unavailable or malformed.
    }
  }

  save() {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(this.state));
    } catch {
      // Ignore storage write failures.
    }
  }

  getMusicVolume() {
    return this.state.musicVolume;
  }

  setMusicVolume(value) {
    this.state.musicVolume = clampVolume(value);
    this.save();
    this.notify();
  }

  getSfxVolume() {
    return this.state.sfxVolume;
  }

  setSfxVolume(value) {
    this.state.sfxVolume = clampVolume(value);
    this.save();
    this.notify();
  }

  subscribe(listener) {
    this.listeners.add(listener);
    return () => this.listeners.delete(listener);
  }

  notify() {
    for (const listener of this.listeners) {
      listener({ ...this.state });
    }
  }
}

export const settingsManager = new SettingsManager();
