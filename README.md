# 🌾 Meadowbrook Valley

> An exhaustive, persistent, interactive farming RPG inspired by *Stardew Valley*. Built entirely in modern HTML5, CSS3, and Vanilla JavaScript with a procedural 16-bit Web Audio synthesizer and zero external runtime dependencies.

![Version](https://img.shields.io/badge/version-1.0.0-success.svg)
![License](https://img.shields.io/badge/license-MIT-blue.svg)
![Build](https://img.shields.io/badge/build-passing-brightgreen.svg)

---

## 🎮 Playable Features

### 🚜 1. Interactive Agricultural System
- **48-Plot Cultivation Grid:** Clear wild weeds, limestone rocks, and tree debris with your scythe, pickaxe, and axe.
- **Tilling & Sowing:** Till soil with the Hoe, sow seeds for all 4 seasons (Parsnips, Potatoes, Cauliflower, Strawberries, Blueberries, Melons, Pumpkins, Starfruit, etc.), and water daily with your Watering Can.
- **Dynamic Crop Growth & Quality:** Crops mature in real time with growth stages, multi-harvest chances (e.g. Potatoes/Cranberries), and quality rolls (Normal, Silver, Gold, Iridium) boosted by farming skill and luck.

### ⛏️ 2. 120-Floor Mining & Dungeon Crawling
- **Floor-by-Floor Progression:** Delve through 4 distinct subterranean biomes: *Earth Caverns (1–39)*, *Frozen Front (40–79)*, *Magma Core (80–119)*, and *The Skull Abyss (120)*.
- **Active Combat:** Slay Green Slimes, Cave Bats, Dust Sprites, Skeletons, and Rock Crabs.
- **Ore Nodes & Minerals:** Mine Copper, Iron, Gold, and Iridium ore nodes, unearth Geodes, and collect Earth Crystals, Frozen Tears, and Fire Quartz.
- **Elevator Checkpoints:** Fast-travel elevators unlock permanently every 5 floors!

### 🎣 3. Real-Time Fishing Minigame
- **Multiple Water Biomes:** Ocean Beach, Forest River, and Mountain Lake with location-specific fish species and seasonal rarities (Catfish, Halibut, Largemouth Bass, Legendary Fish).
- **Interactive Tension Bar:** Hold or tap the **REEL** button to keep the green catch bar centered over the moving fish icon while monitoring real-time catch progress!

### 👥 4. Social, Gifts & Romance
- **Villager Roster:** Interact with Abigail, Leah, Sebastian, Robin, Pierre, Clint, Gus, Linus, Willy, and M. Rasmodius the Wizard!
- **Friendship & Heart Events:** Track 0–10 Friendship Hearts (250 pts/heart). Gift liked/loved items to unlock progressive unique dialogue and romance options!

### 🏛️ 5. Community Center Bundles
- **Full 6-Room Restoration:** Crafts Room (Bridge Repair), Pantry (Greenhouse), Boiler Room (Minecarts), Fish Tank (Panning & Boulder Clear), and Vault (Desert Bus).

### 🔊 6. Procedural 16-Bit Web Audio Synthesizer
- Built-in Web Audio API sound generator producing tool swings, crop harvest fanfares, mining clinks, sword slashes, fishing bites, coin registers, dialogue beeps, and sleep chimes—**100% offline with zero external audio files needed!**

---

## 🚀 How to Run Locally

### Method 1: Instant Browser Play
Simply double-click `index.html` in your file explorer to open and play directly in any modern browser (Chrome, Edge, Firefox, Safari)!

### Method 2: Local HTTP Server (Python)
```bash
# Navigate to the project folder
cd meadowbrook-valley

# Start a local web server
python -m http.server 8000
```
Open your browser and navigate to: **`http://localhost:8000`**

---

## 🌐 How to Publish to GitHub & GitHub Pages

To make your game public on GitHub and playable online via GitHub Pages:

1. **Create a new repository** on GitHub (e.g. `meadowbrook-valley`).
2. **Push your local repository:**
   ```bash
   git remote add origin https://github.com/YOUR_USERNAME/meadowbrook-valley.git
   git branch -M main
   git push -u origin main
   ```
3. **Enable GitHub Pages:**
   - Go to **Settings** ➔ **Pages** in your GitHub repository.
   - Under **Source**, select `Deploy from a branch` and choose `main` / `root`.
   - Click **Save**.
   - Your game is now live on the internet at `https://YOUR_USERNAME.github.io/meadowbrook-valley/`!

---

## 🕹️ Controls & Shortcuts

| Action | Control / Shortcut |
| :--- | :--- |
| **Select Hotbar Slot** | Click slot or press **Number Keys 1–9** |
| **Farm Action** | Select tool/seed and **Left-Click** on any soil tile |
| **Ship Item** | **Right-Click** or **Context Menu** on any inventory item |
| **Attack / Mine** | Click **⚔️ Attack** on monsters or **⛏️ Break** on ore nodes |
| **Reel Fishing** | **Click & Hold** the `HOLD TO REEL` button |
| **Save / Export** | Click **💾 Save** to LocalStorage or **📤 Export** for JSON download |
| **Sleep / Next Day** | Click **🌙 Sleep** to tally shipping profits and advance time |

---

## 📜 License
MIT License. Created with ❤️ for cozy gaming enthusiasts.
