# BlockCraft 3D — Offline Voxel Sandbox PWA

**BlockCraft 3D** is a lightweight, 100% offline-capable 3D first-person voxel sandbox Progressive Web App (PWA) built with pure HTML5, CSS, JavaScript, and a custom WebGL 3D engine (zero external libraries). It is optimized for both **Desktop** and **Smartphone** browsers and uses a **flat file structure (no subfolders)** so it is super easy to upload to GitHub Pages.

---

## Features

- **Pure WebGL 3D Voxel Engine:** Smooth chunked face-culling renderer with crisp 16×16 procedural pixel-art textures (top, side, and bottom faces), 3D raycast block targeting, distance fog, 3D sun/moon, and weather effects—all running locally with zero external dependencies.
- **Real-Style 3D Physics & Mechanics:**
  - True 1.8-block player height and **1.35-block jump height** so you effortlessly climb out of 1-block-deep holes and scale terrain ledges.
  - Smooth 3-axis AABB collision, water swimming (with easy surface climb-out), fall damage, lava hazards, underwater oxygen bubbles, gravity-affected Sand & Gravel, and detonatable TNT.
- **Smart Default Mining Mode + Auto Block Placing:**
  - By default, you start in **Mining Mode (`⛏️`)**.
  - Tap or select any block in your hotbar (or Inventory) to automatically switch to **Placing Mode (`🧱`)** for that block.
  - Tap the **`⛏️` Mine** button (or tap the already-selected block slot again / press `0`) to switch right back to Mining Mode.
- **56 Blocks (Including Flat Slabs & Round Pillars):** Nature, Natural, Ores, Building blocks, Decorations, Utility blocks, Lighting (Torches & Glowstone), Liquids (Water & Lava), Snow/Ice, Colored Wool, and Precious Metal/Gem blocks.
- **Two Game Modes Only — Survival & Creative:**
  - **Survival Mode:** 10-heart health bar, fall/lava/drowning damage, realistic block-breaking times, and **unlimited stack capacity** for every block type.
  - **Creative Mode:** Instant block breaking (including Bedrock), **unlimited (∞)** of all 56 blocks, invincibility, and free 3D flight.
- **Cheat & Command Console:** Unlock infinite (∞) blocks in Survival mode with `INFINITEBLOCKS`, plus time and weather commands.
- **Morning-to-Night Cycle & Live Bangladesh Weather:** Syncs with real-time **Bangladesh** weather via the free [Open-Meteo API](https://open-meteo.com/) when starting a new session online, evolves dynamically as in-game time passes, and falls back smoothly to an offline weather cycle when offline.
- **Named World Saves:** Save and load multiple named 3D worlds offline via IndexedDB (with `localStorage` fallback).

---

## Menu & In-Game Options Explained

### Main Menu
1. **Start New Game:** Choose **Survival** or **Creative** mode and generate a fresh 3D world.
2. **Saved Game:** View, load, or delete your named saved worlds.
3. **Help & Block Guide:** Visual encyclopedia with a pixel-art image, category, description, and use cases for all 56 blocks, plus controls and cheat codes.
4. **Install App on Device:** Appears on supported browsers over HTTPS (like GitHub Pages) to install BlockCraft 3D to your home screen.

### In-Game HUD & Pause Menu
- **Pause (`⏸` / `Esc`):** Save current session with a custom name, Resume, Switch between Survival & Creative mode, or Exit to Main Menu.
- **Inventory (`🎒` / `E`):** Browse or search all 56 blocks and tap any block to equip it (automatically switching to Placing Mode).
- **Cheat Console (`>_` / `T` or `/`):** Run cheat codes and time/weather commands.

---

## Controls

### Desktop
- **Look Around:** Click the 3D view to lock mouse cursor (or click-and-drag)
- **Move:** `W` / `A` / `S` / `D` or Arrow Keys
- **Jump / Swim Up:** `Space`
- **Fly (Creative Mode):** Double-tap `Space` to toggle flight; `Space` to fly up, `Shift` to fly down
- **Mine / Place:**
  - In **Mining Mode (default, `⛏️`)**: Hold **Left-Click** to mine
  - In **Placing Mode (block selected)**: **Left-Click** or **Right-Click** to place block / detonate TNT
  - Press `0` (or click `⛏️` / click active block slot again) to return to Mining Mode
- **Hotbar:** Keys `1`–`9` or **Mouse Wheel**
- **Inventory:** `E` | **Cheat Console:** `T` or `/` | **Pause:** `Esc`

### Smartphone / Touch
- **Move:** On-screen **▲ ▼ ◀ ▶** D-pad on the bottom-left
- **Look Around:** Drag anywhere on the 3D screen
- **Jump / Fly:** **Jump** button on the bottom-right (plus **🪽 Fly** & **▼ Down** in Creative mode)
- **Mine or Place:**
  - **Mining Mode (default):** Touch and hold on the 3D screen to mine the block under the crosshair
  - **Placing Mode:** Tap any block in the hotbar, then tap on the 3D screen to place it (tap `⛏️` or tap the selected slot again to switch back to Mining Mode)

---

## Cheat Codes & Commands

Open the Cheat Console (`>_` or `T`) and enter:
- `INFINITEBLOCKS` (or `UNLIMITED` / `/giveall`) — Unlimited (∞) of every block in Survival mode
- `/nocheat` — Disables the unlimited-block cheat
- `/day`, `/noon`, `/night` — Set in-game time of day
- `/clear`, `/rain`, `/storm` — Set in-game weather
- `/heal` — Restore full health and oxygen

---

## Project Limits & Notes

- **World Size:** `64 × 48 × 64` blocks (16 chunks) for fast generation, compact local saves, and smooth 3D WebGL performance on smartphones.
- **Block Count:** 44 curated classic blocks for clean mobile navigation and fast texture-atlas rendering.
- **Local Storage:** Saved worlds stay locally on your device/browser via IndexedDB.
- **Flat File Structure:** All 8 files live in the root directory with no subfolders for easy mobile GitHub uploads.

---

## Hosting on GitHub Pages

1. Upload all unzipped files (`index.html`, `style.css`, `app.js`, `manifest.json`, `sw.js`, `icon-192.png`, `icon-512.png`, `README.md`) directly into your public GitHub repository root.
2. Go to **Settings → Pages**, select **Deploy from a branch** (`main` / `/ (root)`), and click **Save**.
3. Open your GitHub Pages link on desktop or mobile and tap **Install App**!

---

## Disclaimer

This is a non-commercial **hobby project created with the help of AI** for learning and fun. It is inspired by classic block-building sandbox games and is **not affiliated with, endorsed by, or intended to copy, steal from, or offend Official Minecraft, Mojang Studios, or Microsoft**. All code, shaders, and procedural textures were written from scratch.
