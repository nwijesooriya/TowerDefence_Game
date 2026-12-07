# Medieval Castle Defence

A lightweight, horizontal side-view 2D medieval castle defence game built for desktop web browsers. Command squads of Infantry, Cavalry, and Archers from your castle's great gate to repel five progressively harder waves of enemy invasions.

---

## Game Overview

- **5-Level Campaign:** Level *N* consists of *N* waves (Level 1 = 1 wave through Level 5 = 5 waves).
- **Team Colours:** Choose **Red** or **Blue** before battle; the enemy marches under the rival banner.
- **Rock-Paper-Scissors Troop Matchups:**
  - **Infantry** (sword & shield) deals `1.4x` vs Archers, `0.7x` vs Cavalry.
  - **Cavalry** (horse & lance) deals `1.4x` vs Infantry, `0.7x` vs Archers.
  - **Archers** (longbow & arrows) deal `1.4x` vs Cavalry, `0.7x` vs Infantry.
  - Same-class matchups deal `1.0x` damage.
- **Tactical Wave Deployment:** Each wave begins with a 10-second preparation countdown while enemy classes are hidden. Deploy Squad 1 (4 soldiers) immediately or wait for the 10-second enemy reveal, then deploy Squad 2 (4 soldiers of a different class) once Squad 1 clears the exterior gate checkpoint.
- **Wave Persistence & Level Independence:** Surviving allied soldiers keep their exact remaining health between waves within a level (alongside castle HP). Starting a new level resets the army and restores castle health to that level's maximum.
- **Audio & Settings:** Independent **Music Volume** and **Sound Effects Volume** sliders persisted in `localStorage`, plus in-battle pause/resume, **Restart Level**, and **Main Menu** options.

---

## Technology Used

- **Phaser:** `4.2.1` (exact version)
- **Language:** JavaScript (ES modules)
- **Build Tool & Dev Server:** Vite (`^8.4.1`)
- **Runtime / Package Manager:** Node.js (`v22.14.0` tested) & npm (`10.9.2` tested)
- **Target Browser:** Desktop Google Chrome

---

## Installation

```bash
npm install
```

## Running Locally

Start the Vite development server:

```bash
npm run dev
```

Open the local URL printed in the terminal (for example `http://localhost:5173`) in Google Chrome.

## Production Build

Build the production bundle into `dist/`:

```bash
npm run build
```

Optionally preview the production build locally:

```bash
npm run preview
```

---

## Project Structure

```text
index.html
package.json
public/
  assets/audio/           # Music & SFX .mp3 assets (12 tracks)
src/
  main.js                 # Phaser 4.2.1 game bootstrap
  config/                 # Central game, battlefield, troop, combat, enemy, wave & audio configs
  data/                   # 5-level campaign & difficulty progression data
  entities/               # Castle, Troop, ArrowProjectile
  scenes/                 # BootScene, MainMenuScene, TeamSelectScene, BattleScene, SettingsScene
  systems/                # AudioManager, CombatSystem, EnemySpawner, GameState, SettingsManager, SquadSpawner, WaveDeploymentManager
  ui/                     # BattlefieldBackground, BattlefieldGround, BattleHud, CastleView, CombatEffects, DeploymentBar, OutcomeOverlay, TroopSprite, uiComponents
```

---

## Important Gameplay Configuration Files

- [gameConfig.js](src/config/gameConfig.js) — Canvas dimensions (`1280×720`) and responsive `Phaser.Scale.FIT` settings.
- [battlefieldConfig.js](src/config/battlefieldConfig.js) — Ground Y, castle gate X, exterior gate checkpoint X, and enemy spawn X.
- [troopConfig.js](src/config/troopConfig.js) — Base HP, attack damage, attack range, attack cooldown, movement speed, and squad formation offsets.
- [combatConfig.js](src/config/combatConfig.js) — Matchup multiplier matrix (`1.4x` / `0.7x` / `1.0x`), arrow speed, and `calculateFinalDamage()`.
- [enemyConfig.js](src/config/enemyConfig.js) — Independent enemy stat modifiers, gate-attack reach, and random 2-class selection.
- [waveConfig.js](src/config/waveConfig.js) — Preparation countdown (`10000ms`), gate-exit unlock timeout (`9000ms`), and wave transition duration (`2500ms`).
- [levels.js](src/data/levels.js) — 5-level wave counts (`1..5`), castle max HP (`1000..1400`), and per-level enemy difficulty modifiers.
- [audioConfig.js](src/config/audioConfig.js) — Audio asset keys and manifest.

---

## Audio Assets Status

All 12 configured `.mp3` assets are present in `public/assets/audio/` and automatically discovered at build/dev time:
- **Music:** `music_menu.mp3`, `music_battle.mp3`, `music_king_celebration.mp3`
- **SFX:** `sfx_button_click.mp3`, `sfx_sword_attack.mp3`, `sfx_lance_attack.mp3`, `sfx_arrow_shoot.mp3`, `sfx_arrow_impact.mp3`, `sfx_castle_damage.mp3`, `sfx_soldier_death.mp3`, `sfx_defeat.mp3`, `sfx_battele_win.mp3`

---

## Known Limitations

- Designed for desktop web browsers (tested/targeted for Google Chrome); mobile touch gestures are not specifically tuned.
- Visuals use lightweight procedural 2D Phaser graphics rather than sprite sheets, allowing easy replacement in `src/ui/` later.
- Automated headless Chrome verification could not run in this environment because Chrome remote debugging was unavailable; final end-to-end playthrough should be confirmed manually in Chrome.
