# Medieval Castle Defence — Game Specification

## A. Game Concept

- **Working Title:** Medieval Castle Defence
- **Genre:** Horizontal, side-view, 2D medieval castle defence game
- **Historical Visual Inspiration:** Approximately 900–1100 AD
- **Platform:** Desktop web browsers (Chrome compatibility required)
- **Campaign Scope:** 5 levels with progressively increasing difficulty
- **Core Premise:** The player commands a medieval army defending a castle against advancing waves of enemy soldiers.

---

## B. Technology Requirements

- **Game Engine:** Phaser `4.2.1` (exact version; no downgrade to Phaser 3)
- **Language:** JavaScript using ES modules (`type: "module"`)
- **Package Manager:** `npm`
- **Build & Dev Server:** Vite
- **Shell:** HTML5 and CSS only where needed for the application shell
- **Target Browser:** Desktop Google Chrome
- **Restrictions:**
  - Do NOT use React, Angular, Vue, TypeScript, Unity, Unreal Engine, or additional game engines.
  - Keep the dependency count small.
  - No 3D graphics or 3D physics.

---

## C. Battlefield Design

- **Perspective:** Horizontal side-view 2D arrangement.
- **Layout:**
  - **Left side:** Player's castle (with castle walls, towers, and the great gate).
  - **Right side:** Enemy entrance / spawn area.
  - **Center:** Open horizontal battlefield with a ground layer on which soldiers advance and fight.
  - **Exterior Gate Checkpoint:** Defined checkpoint just outside the great gate to track when deployed allied squads have cleared the gate.
- **Combat & Movement Rules:**
  - Allied soldiers emerge from the castle's great gate and move right.
  - Enemy soldiers spawn on the right and advance left toward the castle.
  - All battles take place outside the castle walls.
  - Enemy soldiers must NOT enter the castle interior.
  - If enemy soldiers reach the great gate, they attack it from outside.
  - The castle has a visible health bar.
- **Visual Consistency:**
  - The castle retains the same architectural design across all five levels; only defensive strength (maximum health) increases with level progression, and banners/decorative details reflect the player's chosen team colour.
  - Battlefield must scale responsively to the browser viewport without distorting proportions.

---

## D. Team Colours

- Before starting a battle, the player chooses between two team colours:
  - **Red**
  - **Blue**
- The chosen colour represents the **allied army**.
- The opposite colour represents the **enemy army**.
- Team colours are applied to soldier details (shields, clothing, capes, banners) and castle banners/decorative accents (without creating two separate castle designs).

---

## E. Troop Classes & Combat Matchups

There are exactly **three** troop classes:

1. **Infantry**
   - Equipment/Appearance: Sword and shield, medieval infantry armour.
   - Strong against: Archers (`1.4x` damage).
   - Vulnerable to: Cavalry (`0.7x` damage).
   - Range: Close-range melee.

2. **Cavalry**
   - Equipment/Appearance: Horse-mounted soldier with lance, medieval horse and rider appearance.
   - Strong against: Infantry (`1.4x` damage).
   - Vulnerable to: Archers (`0.7x` damage).
   - Range: Close-range melee.

3. **Archers**
   - Equipment/Appearance: Longbow and arrows, medieval archer clothing and armour.
   - Strong against: Cavalry (`1.4x` damage).
   - Vulnerable to: Infantry (`0.7x` damage).
   - Range: Long-range (fires visible arrows toward targets without needing to stand beside them).

### Complete Matchup Matrix

| Attacker | Defender | Damage Multiplier |
| :--- | :--- | :--- |
| Infantry | Archer | `1.4x` |
| Infantry | Cavalry | `0.7x` |
| Cavalry | Infantry | `1.4x` |
| Cavalry | Archer | `0.7x` |
| Archer | Cavalry | `1.4x` |
| Archer | Infantry | `0.7x` |
| Any class | Same class | `1.0x` |

### Damage Formula & Configuration

- `Final Damage = Base Attack Damage * Matchup Multiplier * Relevant Level Modifier`
- Base health, base damage, attack speed/cooldown, movement speed, and attack range for every troop class must live in a central configuration file, adjustable without rewriting combat logic.

---

## F. Squad Deployment

- **Squad Size:** Exactly **4** individual soldiers of the same class per squad.
- Players deploy squads, never individual soldiers.
- Each wave allows the player to deploy **2 different troop classes** (selected from the 3 available classes):
  - First squad: 4 soldiers.
  - Second squad: 4 soldiers (must be a different class from the first squad).
  - Total new allied soldiers per wave: **8**.
- Each enemy wave also contains **8** soldiers:
  - 4 soldiers of one class + 4 soldiers of a different class.

---

## G. Deployment Timing & Enemy Visibility

- Every wave begins with a **10-second** preparation period (visible countdown).
- During preparation, the enemy composition is **hidden**.
- **Two player strategies:**
  1. Deploy the first squad immediately (before seeing enemy composition).
  2. Wait ~10 seconds until the enemy spawns and its composition becomes visible, then deploy.
- **First Squad Deployment:**
  - Early deployment must always be allowed.
  - All 4 soldiers emerge from the great gate in loose formation (reasonable spacing, not overlapping).
  - Moving out of the gate takes approximately **8–10 seconds**.
- **Second Squad Lock & Unlock:**
  - The second squad selection remains locked until the first squad passes the exterior gate checkpoint (with a ~8–10 second timeout fallback so a stuck or dead soldier cannot permanently block deployment).
  - Once unlocked, the player can choose between the **2 remaining classes** (the first squad's class cannot be selected again).
  - The player may delay the second deployment if desired.
- **Enemy Spawning:**
  - Enemy spawning does NOT wait indefinitely for the player; at ~10 seconds, enemies spawn from the right, their composition becomes visible, and they advance toward the castle.
- All timing values must be adjustable through configuration.

---

## H. Enemy Composition

- For every wave, randomly select **2 different troop classes** from the 3 available classes.
- Deploy 4 soldiers of each selected class (8 total).
- Randomization is independent per wave; all 3 combinations must be possible:
  - Infantry + Cavalry
  - Infantry + Archers
  - Cavalry + Archers
- Enemy composition must not be revealed before the enemy spawns.

---

## I. Individual Health, States & Combat

- Every soldier has an individual health bar that follows them and visibly decreases when taking damage.
- When health reaches `0`, the soldier dies and is safely removed from active combat (no broken target or projectile references).
- Soldiers cannot attack teammates.
- Combat states: `Moving`, `Attacking`, `Taking damage`, `Dead`.
- Simple target detection: detect nearby enemies, prioritize a reasonable nearby target, stop advancing when in attack range, resume advancing when no valid target is in range. Avoid complex pathfinding or tactical AI.

---

## J. Waves & Surviving Soldiers

- **5 Levels**, where each level has a number of waves equal to its level number:

| Level | Number of Enemy Waves |
| :--- | :--- |
| 1 | 1 |
| 2 | 2 |
| 3 | 3 |
| 4 | 4 |
| 5 | 5 |

- **Within a Level (Between Waves):**
  - All surviving allied soldiers from the previous wave remain on the battlefield with their **exact remaining health preserved** (do NOT heal them to full).
  - Each new wave grants 8 new allied soldiers (2 squads of 4) in addition to any survivors.
  - Castle remaining health also carries over to the next wave within the same level.
- **Between Levels:**
  - Starting a new level resets the allied army (removes previous survivors) and restores castle health to the new level's starting maximum.

---

## K. Difficulty Progression

Centralized level configuration adjusts:
- Enemy health modifier
- Enemy damage modifier
- Enemy movement speed modifier
- Enemy attack frequency modifier
- Castle maximum health

Suggested initial castle maximum health values:

| Level | Maximum Castle Health |
| :--- | :--- |
| 1 | 1000 |
| 2 | 1100 |
| 3 | 1200 |
| 4 | 1300 |
| 5 | 1400 |

Use gradual, balanced increases. No dynamic difficulty adjustment.

---

## L. Win & Lose Conditions

- **Level Win:** All enemy waves of the current level are defeated AND castle health > 0.
  - Levels 1–4: Show level completion screen with a **Next Level** button.
  - **Level 5 (Campaign Victory):**
    - Display a **crowned medieval king** with a simple victory animation.
    - Display victory message (e.g., `"Long Live the King!"`).
    - Provide a **Return to Main Menu** option.
- **Defeat:** Castle health reaches `0`.
  - Stop combat, show defeat screen with **Retry Level** and **Main Menu** options.
- **Out of Scope:** No stars, rankings, currencies, shops, achievements, or scoreboards.

---

## M. Main Menu, Settings & Audio

- **Language:** English throughout.
- **Main Menu:**
  - Game title (`Medieval Castle Defence`)
  - `Start Game` button (leads to Team Selection)
  - Settings gear icon
- **Team Selection:**
  - Selectable `Red` and `Blue` options with clear active indicator
  - `Start Battle` button
  - Settings gear icon
- **Settings Panel:**
  - Accessible via settings gear icon on all relevant screens (Main Menu, Team Selection, Battlefield).
  - Opening settings during gameplay pauses the simulation and resumes it when closed.
  - Exactly **two** independent audio controls:
    1. **Music volume** slider (controls background music)
    2. **Game sound-effects volume** slider (controls battle & UI SFX)
  - Close button.
  - Values persist via `localStorage` and remain consistent across scenes and reloads.
- **Audio Manager:**
  - Uses Phaser audio system, prevents overlapping background music, respects browser autoplay restrictions, and handles missing audio files gracefully.

---

## N. Visual Direction

- Simple, recognizable, consistent 2D graphics (no 3D, no heavy realistic textures).
- Low-detail medieval castle, distinct infantry/cavalry/archer sprites, basic walking and attack animations, visible swords/lances/arrows, individual health bars, clear red/blue team markings.
- Keep graphical assets/rendering separate from gameplay logic so visuals can be upgraded later.
