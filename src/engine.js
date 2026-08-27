/**
 * Meadowbrook Valley - Core Game Simulation Engine
 */

class GameEngine {
  constructor() {
    this.resetState();
  }

  resetState() {
    this.player = {
      name: 'Farmer',
      energy: 270,
      maxEnergy: 270,
      health: 100,
      maxHealth: 100,
      gold: 500,
      backpackSlots: 12,
      activeTool: 'Basic Hoe',
      skills: { farming: 0, mining: 0, combat: 0, fishing: 0, foraging: 0 },
      skillExp: { farming: 0, mining: 0, combat: 0, fishing: 0, foraging: 0 },
      equipped: {
        weapon: 'Rusty Sword',
        boots: null,
        ring1: null,
        ring2: null
      }
    };

    this.world = {
      year: 1,
      season: 'Spring',
      day: 1,
      timeMin: 360, // 06:00 AM
      weather: 'Sunny',
      dailyLuck: 0.03,
      seasons: ['Spring', 'Summer', 'Fall', 'Winter']
    };

    this.inventory = [
      { name: 'Basic Hoe', type: 'tool', icon: '🪓', count: 1 },
      { name: 'Basic Water Can', type: 'tool', icon: '🚰', count: 1 },
      { name: 'Basic Pickaxe', type: 'tool', icon: '⛏️', count: 1 },
      { name: 'Basic Axe', type: 'tool', icon: '🪓', count: 1 },
      { name: 'Basic Scythe', type: 'tool', icon: '🌾', count: 1 },
      { name: 'Parsnip Seeds', type: 'seed', icon: '🌱', count: 15, crop: 'Parsnip' }
    ];

    this.chest = [];
    this.shippingBin = [];

    // Farm grid (6 rows x 8 cols = 48 plots)
    this.farm = [];
    this.initFarmGrid();

    // Mining state
    this.mines = {
      currentFloor: 1,
      highestFloorUnlocked: 1,
      elevators: [1],
      monsters: [],
      ores: [],
      hasLadder: false,
      cleared: false
    };

    // Fishing state
    this.fishing = {
      active: false,
      location: 'Ocean',
      targetFish: null,
      barPos: 50,
      barSize: 25,
      fishPos: 50,
      fishSpeed: 0,
      fishDir: 1,
      progress: 30,
      casting: false,
      biteTimer: null,
      minigameInterval: null
    };

    // Social state
    this.social = {};
    for (let npc in NPC_DB) {
      this.social[npc] = { hearts: 0, points: 0, chattedToday: false, giftedToday: false, spouse: false };
    }

    // Community Center state
    this.communityCenter = {
      unlocked: false,
      completedRooms: {},
      deposited: {}
    };

    // Tool upgrade state
    this.toolUpgrade = null; // { tool, target, readyDay }

    // Shipping ledger
    this.shippingHistory = [];
    this.actionLogs = ['Welcome to Meadowbrook Valley!'];
  }

  log(msg) {
    this.actionLogs.unshift(`[${this.getTimeString()}] ${msg}`);
    if (this.actionLogs.length > 50) this.actionLogs.pop();
  }

  getTimeString() {
    let hours = Math.floor(this.world.timeMin / 60);
    let mins = this.world.timeMin % 60;
    let ampm = hours >= 12 && hours < 24 ? 'PM' : 'AM';
    let displayHour = hours % 12;
    if (displayHour === 0) displayHour = 12;
    let displayMin = mins < 10 ? '0' + mins : mins;
    return `${displayHour}:${displayMin} ${ampm}`;
  }

  advanceTime(mins) {
    this.world.timeMin += mins;
    if (this.world.timeMin >= 1560) { // 02:00 AM
      this.passOut('Stayed up past 2:00 AM!');
    }
  }

  useEnergy(amount) {
    let toolEff = 1.0 - (this.player.skills.farming * 0.05);
    let finalCost = Math.max(1, Math.round(amount * toolEff));
    this.player.energy -= finalCost;
    if (this.player.energy <= 0) {
      if (this.player.energy < -15) {
        this.passOut('Exhaustion!');
      } else {
        this.log('⚠️ You are exhausted! Your tool swings are painfully slow.');
      }
    }
    return finalCost;
  }

  passOut(reason = 'Passed out!') {
    let goldLost = Math.min(1000, Math.floor(this.player.gold * 0.1));
    this.player.gold -= goldLost;
    this.log(`💥 ${reason} You collapsed! Mayor Lewis brought you home. -${goldLost} G medical bill.`);
    this.startNewDay(true);
  }

  initFarmGrid() {
    this.farm = [];
    for (let i = 0; i < 48; i++) {
      let isDebris = Math.random() < 0.65;
      let debrisType = ['weed', 'stone', 'twig'][Math.floor(Math.random() * 3)];
      this.farm.push({
        id: i,
        state: isDebris ? 'debris' : 'untilled',
        debrisType: isDebris ? debrisType : null,
        watered: false,
        crop: null,
        scarecrow: false
      });
    }
  }

  // --- FARMING METHODS ---

  clearDebris(tileId) {
    let tile = this.farm[tileId];
    if (tile.state !== 'debris') return false;

    if (tile.debrisType === 'weed') {
      this.addItem('Fiber', 1, 'material', '🌿', 1);
      if (window.soundEngine) window.soundEngine.toolSwing();
    } else if (tile.debrisType === 'stone') {
      this.useEnergy(2);
      this.addItem('Stone', 1, 'material', '🪨', 2);
      if (window.soundEngine) window.soundEngine.miningHit();
    } else if (tile.debrisType === 'twig') {
      this.useEnergy(2);
      this.addItem('Wood', 1, 'material', '🪵', 2);
      if (window.soundEngine) window.soundEngine.toolSwing();
    }

    tile.state = 'untilled';
    tile.debrisType = null;
    this.advanceTime(5);
    this.log('Cleared debris.');
    return true;
  }

  tillTile(tileId) {
    let tile = this.farm[tileId];
    if (tile.state === 'debris') {
      this.log('Clear the debris first!');
      return false;
    }
    if (tile.state === 'tilled') return false;

    this.useEnergy(2);
    tile.state = 'tilled';
    this.advanceTime(5);
    this.addSkillExp('farming', 2);
    if (window.soundEngine) window.soundEngine.toolSwing();
    this.log('Tilled soil.');
    return true;
  }

  waterTile(tileId) {
    let tile = this.farm[tileId];
    if (tile.state !== 'tilled') {
      this.log('Can only water tilled soil.');
      return false;
    }
    if (tile.watered) return false;

    this.useEnergy(2);
    tile.watered = true;
    this.advanceTime(5);
    if (window.soundEngine) window.soundEngine.water();
    this.log('Watered crop tile.');
    return true;
  }

  plantCrop(tileId, seedName) {
    let tile = this.farm[tileId];
    if (tile.state !== 'tilled') {
      this.log('Till the soil first!');
      return false;
    }
    if (tile.crop) {
      this.log('A crop is already planted here.');
      return false;
    }

    let seedItem = this.inventory.find(i => i.name === seedName && i.count > 0);
    if (!seedItem) {
      this.log(`No ${seedName} in inventory!`);
      return false;
    }

    let cropData = CROPS_DB[seedItem.crop || seedName.replace(' Seeds', '')];
    if (!cropData) {
      this.log('Invalid seed.');
      return false;
    }

    // Deduct seed
    seedItem.count--;
    if (seedItem.count <= 0) {
      this.inventory = this.inventory.filter(i => i !== seedItem);
    }

    tile.crop = {
      name: seedItem.crop || seedName.replace(' Seeds', ''),
      daysGrown: 0,
      totalDays: cropData.days,
      stage: 0,
      regrow: cropData.regrow || null,
      icon: cropData.icon
    };

    this.advanceTime(5);
    if (window.soundEngine) window.soundEngine.plantSeed();
    this.log(`Planted ${tile.crop.name}.`);
    return true;
  }

  harvestCrop(tileId) {
    let tile = this.farm[tileId];
    if (!tile.crop) return false;

    let cropData = CROPS_DB[tile.crop.name];
    if (tile.crop.daysGrown < tile.crop.totalDays) {
      this.log(`${tile.crop.name} is not ready yet! (${tile.crop.daysGrown}/${tile.crop.totalDays} days)`);
      return false;
    }

    // Quality Calculation
    let farmingLvl = this.player.skills.farming;
    let roll = Math.random() * 100 + (this.world.dailyLuck * 50) + (farmingLvl * 3);
    let quality = 'Normal';
    let priceMult = 1.0;

    if (roll > 90) { quality = 'Iridium'; priceMult = 2.0; }
    else if (roll > 70) { quality = 'Gold'; priceMult = 1.5; }
    else if (roll > 45) { quality = 'Silver'; priceMult = 1.25; }

    let count = 1;
    if (cropData.yieldCount) count = cropData.yieldCount;
    if (cropData.multiHarvestChance && Math.random() < cropData.multiHarvestChance) count += 1;

    let basePrice = cropData.sellPrice;
    let finalPrice = Math.round(basePrice * priceMult);

    this.addItem(tile.crop.name, count, 'crop', cropData.icon, finalPrice, quality);
    this.addSkillExp('farming', 15 * count);

    if (window.soundEngine) window.soundEngine.harvest();
    this.log(`🎉 Harvested ${count}x ${quality} ${tile.crop.name}! (+${finalPrice * count} G value)`);

    if (tile.crop.regrow) {
      tile.crop.daysGrown = tile.crop.totalDays - tile.crop.regrow;
    } else {
      tile.crop = null;
    }

    this.advanceTime(5);
    return true;
  }

  // --- MINING & COMBAT ---

  initMineFloor(floor) {
    this.mines.currentFloor = floor;
    if (!this.mines.elevators.includes(floor) && floor % 5 === 0) {
      this.mines.elevators.push(floor);
      this.mines.elevators.sort((a,b) => a-b);
      this.log(`🔔 Elevator unlocked for Floor ${floor}!`);
    }
    if (floor > this.mines.highestFloorUnlocked) {
      this.mines.highestFloorUnlocked = floor;
    }

    let section = MINING_DB.sections.find(s => floor >= s.range[0] && floor <= s.range[1]) || MINING_DB.sections[0];
    this.mines.sectionName = section.name;

    // Spawn 2-4 monsters
    this.mines.monsters = [];
    let monsterNames = Object.keys(MINING_DB.monsters);
    let count = 2 + Math.floor(Math.random() * 3);
    for (let i = 0; i < count; i++) {
      let mName = monsterNames[Math.min(monsterNames.length - 1, Math.floor(floor / 18))];
      let base = MINING_DB.monsters[mName];
      this.mines.monsters.push({
        name: mName,
        hp: base.hp,
        maxHp: base.hp,
        atk: base.atk,
        def: base.def,
        icon: base.icon,
        drops: base.drops,
        exp: base.exp
      });
    }

    // Spawn 3-6 ore/stone nodes
    this.mines.ores = [];
    let oreCount = 3 + Math.floor(Math.random() * 4);
    for (let i = 0; i < oreCount; i++) {
      let oreType = section.ores[Math.floor(Math.random() * section.ores.length)];
      this.mines.ores.push({
        name: oreType,
        hp: oreType.includes('Ore') ? 3 : 2,
        icon: oreType.includes('Ore') ? '⛏️' : (oreType.includes('Geode') ? '🪨' : '💎')
      });
    }

    this.mines.hasLadder = floor % 5 === 0; // elevator floors always have ladder/checkpoint
    this.mines.chestClaimed = false;
  }

  attackMonster(index) {
    let m = this.mines.monsters[index];
    if (!m || m.hp <= 0) return;

    let wep = MINING_DB.weapons[this.player.equipped.weapon] || MINING_DB.weapons['Rusty Sword'];
    let dmgRoll = Math.floor(wep.dmg[0] + Math.random() * (wep.dmg[1] - wep.dmg[0] + 1));
    let playerDmg = Math.max(1, dmgRoll * (1 + this.player.skills.combat * 0.05) - m.def);

    // Crit check
    let isCrit = Math.random() < 0.1;
    if (isCrit) playerDmg = Math.round(playerDmg * 2.0);

    m.hp -= playerDmg;
    if (window.soundEngine) window.soundEngine.swordSlash();
    this.log(`⚔️ Slashed ${m.name} for ${playerDmg} damage! ${isCrit ? '(CRITICAL!)' : ''}`);

    if (m.hp <= 0) {
      if (window.soundEngine) window.soundEngine.monsterHit();
      this.log(`💀 Slayed ${m.name}! +${m.exp} Combat XP.`);
      this.addSkillExp('combat', m.exp);

      // Drops
      m.drops.forEach(drop => {
        if (Math.random() < 0.75) {
          this.addItem(drop, 1, 'loot', '📦', 15);
        }
      });

      // Chance to reveal ladder
      if (!this.mines.hasLadder && Math.random() < 0.5) {
        this.mines.hasLadder = true;
        this.log('🪜 Slaying the monster revealed a ladder down!');
      }
    } else {
      // Monster retaliates
      let bootsDef = this.player.equipped.boots ? MINING_DB.boots[this.player.equipped.boots].def : 0;
      let mDmg = Math.max(1, m.atk - bootsDef);
      this.player.health -= mDmg;
      if (window.soundEngine) window.soundEngine.playerHurt();
      this.log(`💥 ${m.name} hit you for ${mDmg} damage!`);

      if (this.player.health <= 0) {
        this.passOut('Knocked unconscious in the Mines!');
      }
    }

    this.advanceTime(5);
  }

  mineOre(index) {
    let ore = this.mines.ores[index];
    if (!ore) return;

    this.useEnergy(2);
    ore.hp--;
    if (window.soundEngine) window.soundEngine.miningHit();

    if (ore.hp <= 0) {
      this.addItem(ore.name, 1 + Math.floor(Math.random() * 2), 'ore', ore.icon, 20);
      this.addSkillExp('mining', 8);
      this.log(`⛏️ Broke ${ore.name}!`);
      this.mines.ores.splice(index, 1);

      if (!this.mines.hasLadder && Math.random() < 0.45) {
        this.mines.hasLadder = true;
        this.log('🪜 Breaking the rock revealed a ladder down!');
      }
    }
    this.advanceTime(5);
  }

  descendLadder() {
    this.initMineFloor(this.mines.currentFloor + 1);
    this.log(`🪜 Descended to Floor ${this.mines.currentFloor}!`);
    this.advanceTime(10);
  }

  // --- FISHING MINIGAME ENGINE ---

  startFishing(location = 'Ocean') {
    this.fishing.location = location;
    this.fishing.active = true;
    this.fishing.progress = 35;
    this.fishing.barPos = 50;
    this.fishing.fishPos = 50;
    this.fishing.barSize = 25 + (this.player.skills.fishing * 3);

    // Pick fish matching location & season
    let candidateFish = Object.entries(FISH_DB).filter(([name, data]) => {
      return data.location === location && (data.season.includes(this.world.season) || data.season.includes('All'));
    });

    if (candidateFish.length === 0) candidateFish = [['Sardine', FISH_DB['Sardine']]];
    let chosen = candidateFish[Math.floor(Math.random() * candidateFish.length)];
    this.fishing.targetFish = { name: chosen[0], ...chosen[1] };

    if (window.soundEngine) window.soundEngine.fishBite();
    this.log(`🎣 Hit! Hooked a ${this.fishing.targetFish.name}! Reeling...`);
  }

  updateFishing(isReeling) {
    if (!this.fishing.active) return false;

    // Move bar
    if (isReeling) {
      this.fishing.barPos = Math.min(100 - this.fishing.barSize, this.fishing.barPos + 4);
    } else {
      this.fishing.barPos = Math.max(0, this.fishing.barPos - 3.5);
    }

    // Move fish
    let diff = this.fishing.targetFish.diff || 40;
    this.fishing.fishSpeed += (Math.random() - 0.5) * (diff / 10);
    this.fishing.fishSpeed = Math.max(-4, Math.min(4, this.fishing.fishSpeed));
    this.fishing.fishPos = Math.max(5, Math.min(95, this.fishing.fishPos + this.fishing.fishSpeed));

    // Check if fish inside bar
    let inBar = this.fishing.fishPos >= this.fishing.barPos && this.fishing.fishPos <= (this.fishing.barPos + this.fishing.barSize);
    if (inBar) {
      this.fishing.progress += 1.2;
    } else {
      this.fishing.progress -= 0.8;
    }

    if (this.fishing.progress >= 100) {
      // Victory!
      this.fishing.active = false;
      this.addSkillExp('fishing', 25);
      this.useEnergy(6);
      this.advanceTime(20);

      let quality = this.fishing.progress > 105 ? 'Gold' : (this.player.skills.fishing > 1 ? 'Silver' : 'Normal');
      let price = Math.round(this.fishing.targetFish.price * (quality === 'Gold' ? 1.5 : (quality === 'Silver' ? 1.25 : 1)));
      this.addItem(this.fishing.targetFish.name, 1, 'fish', this.fishing.targetFish.icon, price, quality);

      if (window.soundEngine) window.soundEngine.fishCatch();
      this.log(`🎉 CAUGHT IT! Landed a ${quality} ${this.fishing.targetFish.name} (+${price} G)!`);
      return 'caught';
    } else if (this.fishing.progress <= 0) {
      // Lost
      this.fishing.active = false;
      this.useEnergy(6);
      this.advanceTime(20);
      this.log(`❌ The ${this.fishing.targetFish.name} escaped off the hook!`);
      return 'escaped';
    }

    return 'playing';
  }

  // --- SOCIAL & GIFTS ---

  talkToNpc(name) {
    let npc = this.social[name];
    let db = NPC_DB[name];
    if (!npc || !db) return;

    if (!npc.chattedToday) {
      npc.points += 20;
      npc.hearts = Math.floor(npc.points / 250);
      npc.chattedToday = true;
      this.log(`Spoke with ${name} (+20 Friendship pts).`);
    }

    let dialogue = db.dialogue[0];
    let heartKeys = Object.keys(db.dialogue).map(Number).sort((a,b) => b-a);
    for (let k of heartKeys) {
      if (npc.hearts >= k) {
        dialogue = db.dialogue[k];
        break;
      }
    }

    if (window.soundEngine) window.soundEngine.dialogueBeep();
    return { name, dialogue, hearts: npc.hearts, title: db.title, icon: db.icon };
  }

  giftNpc(name, itemIndex) {
    let npc = this.social[name];
    let db = NPC_DB[name];
    let item = this.inventory[itemIndex];
    if (!npc || !db || !item) return;

    if (npc.giftedToday) {
      this.log(`${name} already received a gift today!`);
      return false;
    }

    let points = 20;
    let reaction = 'neutral';
    if (db.loves.includes(item.name)) {
      points = 80;
      reaction = 'loved';
      this.log(`❤️ ${name} LOVED the ${item.name}! (+80 pts)`);
    } else if (db.likes.includes(item.name)) {
      points = 45;
      reaction = 'liked';
      this.log(`😊 ${name} liked the ${item.name}. (+45 pts)`);
    } else if (db.dislikes.includes(item.name)) {
      points = -20;
      reaction = 'disliked';
      this.log(`😒 ${name} disliked the ${item.name}. (-20 pts)`);
    }

    npc.points = Math.max(0, npc.points + points);
    npc.hearts = Math.floor(npc.points / 250);
    npc.giftedToday = true;

    // Remove 1 item
    item.count--;
    if (item.count <= 0) this.inventory.splice(itemIndex, 1);

    if (window.soundEngine) window.soundEngine.harvest();
    return reaction;
  }

  // --- INVENTORY & ECONOMY ---

  addItem(name, count = 1, type = 'item', icon = '📦', price = 10, quality = 'Normal') {
    let existing = this.inventory.find(i => i.name === name && i.quality === quality);
    if (existing) {
      existing.count += count;
    } else {
      if (this.inventory.length >= this.player.backpackSlots) {
        this.log(`🎒 Inventory is full! Could not fit ${name}.`);
        return false;
      }
      this.inventory.push({ name, count, type, icon, price, quality });
    }
    return true;
  }

  shipItem(index) {
    let item = this.inventory[index];
    if (!item) return;
    this.shippingBin.push({ ...item });
    this.inventory.splice(index, 1);
    if (window.soundEngine) window.soundEngine.coin();
    this.log(`Deposited ${item.name} into the overnight Shipping Bin.`);
  }

  addSkillExp(skill, amount) {
    this.player.skillExp[skill] += amount;
    let currentLvl = this.player.skills[skill];
    let nextLvlExp = (currentLvl + 1) * 100;
    if (this.player.skillExp[skill] >= nextLvlExp && currentLvl < 10) {
      this.player.skills[skill]++;
      if (skill === 'combat') this.player.maxHealth += 5;
      if (window.soundEngine) window.soundEngine.levelUp();
      this.log(`⭐ LEVEL UP! ${skill.toUpperCase()} reached Level ${this.player.skills[skill]}!`);
    }
  }

  // --- OVERNIGHT PROGRESSION ---

  startNewDay(exhausted = false) {
    // 1. Calculate Shipping Profits
    let profit = 0;
    this.shippingBin.forEach(item => {
      profit += (item.price || 10) * (item.count || 1);
    });
    this.player.gold += profit;
    if (profit > 0) {
      this.shippingHistory.push({ day: this.world.day, season: this.world.season, profit });
      this.log(`💰 Overnight Shipping Profit: +${profit} G!`);
    }
    this.shippingBin = [];

    // 2. Advance Day & Weather
    this.world.day++;
    if (this.world.day > 28) {
      this.world.day = 1;
      let sIdx = (this.world.seasons.indexOf(this.world.season) + 1) % 4;
      this.world.season = this.world.seasons[sIdx];
      if (sIdx === 0) this.world.year++;
      this.log(`🍂 A new season has arrived: ${this.world.season} Year ${this.world.year}!`);
    }

    this.world.timeMin = 360; // 06:00 AM

    // Weather Roll (d100)
    let weatherRoll = Math.floor(Math.random() * 100) + 1;
    if (this.world.season === 'Winter') {
      this.world.weather = weatherRoll > 75 ? 'Snow' : 'Sunny';
    } else {
      if (weatherRoll <= 70) this.world.weather = 'Sunny';
      else if (weatherRoll <= 85) this.world.weather = 'Overcast';
      else if (weatherRoll <= 96) this.world.weather = 'Rain';
      else this.world.weather = 'Thunderstorm';
    }

    // Daily Luck Roll
    this.world.dailyLuck = (Math.random() * 0.16) - 0.08;

    // 3. Restore Vitals
    if (exhausted) {
      this.player.energy = Math.floor(this.player.maxEnergy * 0.5);
    } else {
      this.player.energy = this.player.maxEnergy;
    }
    this.player.health = this.player.maxHealth;

    // 4. Crop Growth & Auto-Watering
    let isRaining = this.world.weather === 'Rain' || this.world.weather === 'Thunderstorm';
    this.farm.forEach(tile => {
      if (tile.crop) {
        if (tile.watered || isRaining) {
          tile.crop.daysGrown++;
          tile.crop.stage = Math.min(3, Math.floor((tile.crop.daysGrown / tile.crop.totalDays) * 3));
        }
      }
      // Reset soil moisture unless it's raining today
      tile.watered = isRaining;
    });

    // 5. Reset Social Daily Flags
    for (let npc in this.social) {
      this.social[npc].chattedToday = false;
      this.social[npc].giftedToday = false;
    }

    // 6. Check Tool Upgrades
    if (this.toolUpgrade && this.world.day >= this.toolUpgrade.readyDay) {
      this.log(`🔨 Clint finished your ${this.toolUpgrade.target}! Pick it up at the Blacksmith.`);
      this.addItem(this.toolUpgrade.target, 1, 'tool', '⛏️', 0);
      this.toolUpgrade = null;
    }

    if (window.soundEngine) window.soundEngine.sleepJingle();
    this.log(`🌅 Day ${this.world.day} of ${this.world.season}. Weather: ${this.world.weather}.`);
  }

  // --- SAVE / LOAD SYSTEM ---

  saveGame() {
    let state = {
      player: this.player,
      world: this.world,
      inventory: this.inventory,
      chest: this.chest,
      farm: this.farm,
      mines: this.mines,
      social: this.social,
      communityCenter: this.communityCenter,
      toolUpgrade: this.toolUpgrade
    };
    try {
      localStorage.setItem('meadowbrook_save', JSON.stringify(state));
      this.log('💾 Game state saved to LocalStorage!');
      return JSON.stringify(state, null, 2);
    } catch (e) {
      return JSON.stringify(state, null, 2);
    }
  }

  loadGame(jsonString = null) {
    try {
      let data = jsonString ? JSON.parse(jsonString) : JSON.parse(localStorage.getItem('meadowbrook_save'));
      if (data) {
        this.player = data.player || this.player;
        this.world = data.world || this.world;
        this.inventory = data.inventory || this.inventory;
        this.chest = data.chest || this.chest;
        this.farm = data.farm || this.farm;
        this.mines = data.mines || this.mines;
        this.social = data.social || this.social;
        this.communityCenter = data.communityCenter || this.communityCenter;
        this.toolUpgrade = data.toolUpgrade || this.toolUpgrade;
        this.log('📂 Game state successfully loaded!');
        return true;
      }
    } catch (e) {
      this.log('❌ Error loading save file.');
    }
    return false;
  }
}

window.gameEngine = new GameEngine();
