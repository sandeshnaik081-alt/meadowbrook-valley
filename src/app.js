/**
 * Meadowbrook Valley - Main UI View Controller and Event Router
 */

document.addEventListener('DOMContentLoaded', () => {
  const engine = window.gameEngine;
  const sfx = window.soundEngine;

  // Selected tool / inventory item
  let selectedInventoryIndex = 0;
  let currentTab = 'farm';
  let isReeling = false;

  // Cache DOM elements
  const elDate = document.getElementById('hud-date');
  const elTime = document.getElementById('hud-time');
  const elWeather = document.getElementById('hud-weather');
  const elLuck = document.getElementById('hud-luck');
  const elGold = document.getElementById('hud-gold');
  const elEnergyBar = document.getElementById('energy-fill');
  const elEnergyText = document.getElementById('energy-text');
  const elHealthBar = document.getElementById('health-fill');
  const elHealthText = document.getElementById('health-text');
  const elLog = document.getElementById('action-log');
  const elHotbar = document.getElementById('hotbar-slots');
  const elFarmGrid = document.getElementById('farm-grid');
  const elDialogueModal = document.getElementById('dialogue-modal');
  const elDialogueTitle = document.getElementById('dialogue-title');
  const elDialogueText = document.getElementById('dialogue-text');
  const elDialogueNpcIcon = document.getElementById('dialogue-npc-icon');
  const elDialogueHearts = document.getElementById('dialogue-hearts');
  const elDialogueGiftBtn = document.getElementById('dialogue-gift-btn');

  let activeDialogueNpc = null;

  // Initial update
  updateHUD();
  renderHotbar();
  renderFarm();
  renderMines();
  renderSocial();
  renderShops();
  renderCommunityCenter();

  // Tab navigation
  document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      sfx.click();
      document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
      document.querySelectorAll('.game-panel').forEach(p => p.classList.remove('active'));

      btn.classList.add('active');
      currentTab = btn.dataset.tab;
      const targetPanel = document.getElementById(`panel-${currentTab}`);
      if (targetPanel) targetPanel.classList.add('active');

      if (currentTab === 'farm') renderFarm();
      if (currentTab === 'mines') renderMines();
      if (currentTab === 'social') renderSocial();
      if (currentTab === 'shops') renderShops();
      if (currentTab === 'community') renderCommunityCenter();
    });
  });

  // Global Quick Sleep Button
  document.getElementById('btn-sleep').addEventListener('click', () => {
    if (confirm('End the day and go to sleep?')) {
      engine.startNewDay();
      updateAll();
    }
  });

  // Save / Load Buttons
  document.getElementById('btn-save').addEventListener('click', () => {
    let json = engine.saveGame();
    alert('Game saved to LocalStorage! You can also copy your save JSON from the export modal.');
  });

  document.getElementById('btn-export').addEventListener('click', () => {
    let json = engine.saveGame();
    let blob = new Blob([json], { type: 'application/json' });
    let url = URL.createObjectURL(blob);
    let a = document.createElement('a');
    a.href = url;
    a.download = `meadowbrook_save_day${engine.world.day}_${engine.world.season}.json`;
    a.click();
  });

  document.getElementById('btn-import').addEventListener('click', () => {
    let input = prompt('Paste your Meadowbrook Save JSON payload here:');
    if (input) {
      let success = engine.loadGame(input);
      if (success) {
        updateAll();
        alert('Save file successfully restored!');
      } else {
        alert('Invalid save file format.');
      }
    }
  });

  // --- HUD & LOG ---
  function updateHUD() {
    elDate.innerText = `Year ${engine.world.year}, ${engine.world.season} Day ${engine.world.day}`;
    elTime.innerText = `⏰ ${engine.getTimeString()}`;
    
    let weatherIcons = { 'Sunny': '☀️', 'Overcast': '⛅', 'Rain': '🌧️', 'Thunderstorm': '⛈️', 'Snow': '❄️' };
    elWeather.innerText = `${weatherIcons[engine.world.weather] || '🌤️'} ${engine.world.weather}`;
    
    let luckText = engine.world.dailyLuck > 0.05 ? '🍀 Great' : (engine.world.dailyLuck > 0 ? '🍀 Good' : (engine.world.dailyLuck < -0.05 ? '🦇 Bad' : '⚪ Neutral'));
    elLuck.innerText = `Luck: ${luckText}`;
    elGold.innerText = `${engine.player.gold.toLocaleString()} G`;

    // Energy
    let ePct = Math.max(0, Math.min(100, (engine.player.energy / engine.player.maxEnergy) * 100));
    elEnergyBar.style.width = `${ePct}%`;
    elEnergyText.innerText = `${Math.max(0, engine.player.energy)} / ${engine.player.maxEnergy}`;

    // Health
    let hPct = Math.max(0, Math.min(100, (engine.player.health / engine.player.maxHealth) * 100));
    elHealthBar.style.width = `${hPct}%`;
    elHealthText.innerText = `${Math.max(0, engine.player.health)} / ${engine.player.maxHealth}`;

    // Action Logs
    elLog.innerHTML = engine.actionLogs.map(l => `<div class="log-entry">${l}</div>`).join('');
  }

  function updateAll() {
    updateHUD();
    renderHotbar();
    if (currentTab === 'farm') renderFarm();
    if (currentTab === 'mines') renderMines();
    if (currentTab === 'social') renderSocial();
    if (currentTab === 'shops') renderShops();
    if (currentTab === 'community') renderCommunityCenter();
  }

  // --- HOTBAR & INVENTORY ---
  function renderHotbar() {
    elHotbar.innerHTML = '';
    for (let i = 0; i < engine.player.backpackSlots; i++) {
      let item = engine.inventory[i];
      let slot = document.createElement('div');
      slot.className = `hotbar-slot ${selectedInventoryIndex === i ? 'selected' : ''}`;
      if (item) {
        let qBadge = item.quality && item.quality !== 'Normal' ? `<span class="quality-badge ${item.quality.toLowerCase()}">★</span>` : '';
        slot.innerHTML = `
          <span class="item-icon">${item.icon}</span>
          <span class="item-count">${item.count > 1 ? item.count : ''}</span>
          ${qBadge}
        `;
        slot.title = `${item.name} (${item.count}) - ${item.quality || 'Normal'}`;
      } else {
        slot.innerHTML = `<span class="empty-slot"></span>`;
      }

      slot.addEventListener('click', () => {
        sfx.click();
        selectedInventoryIndex = i;
        renderHotbar();
      });

      // Double click or right click to ship item
      slot.addEventListener('contextmenu', (e) => {
        e.preventDefault();
        if (item && item.type !== 'tool') {
          if (confirm(`Ship 1x ${item.name} for ~${item.price} G?`)) {
            engine.shipItem(i);
            updateAll();
          }
        }
      });

      elHotbar.appendChild(slot);
    }
  }

  // --- FARM RENDERING & INTERACTIONS ---
  function renderFarm() {
    elFarmGrid.innerHTML = '';
    engine.farm.forEach((tile) => {
      let div = document.createElement('div');
      div.className = `farm-tile tile-${tile.state} ${tile.watered ? 'watered' : ''}`;

      if (tile.state === 'debris') {
        let icons = { 'weed': '🌿', 'stone': '🪨', 'twig': '🪵' };
        div.innerHTML = `<span class="debris-icon">${icons[tile.debrisType] || '🌿'}</span>`;
      } else if (tile.state === 'tilled' || tile.state === 'untilled') {
        if (tile.crop) {
          let ready = tile.crop.daysGrown >= tile.crop.totalDays;
          let stageIcon = ready ? tile.crop.icon : (tile.crop.stage === 0 ? '🌱' : (tile.crop.stage === 1 ? '🌿' : '🪴'));
          div.innerHTML = `
            <span class="crop-icon ${ready ? 'ready-harvest pulse' : ''}">${stageIcon}</span>
            <span class="crop-label">${ready ? 'READY!' : `${tile.crop.daysGrown}/${tile.crop.totalDays}d`}</span>
          `;
        }
      }

      div.addEventListener('click', () => {
        handleFarmTileClick(tile.id);
      });

      elFarmGrid.appendChild(div);
    });
  }

  function handleFarmTileClick(tileId) {
    let tile = engine.farm[tileId];
    let selectedItem = engine.inventory[selectedInventoryIndex];

    if (tile.state === 'debris') {
      engine.clearDebris(tileId);
      updateAll();
      return;
    }

    if (tile.crop && tile.crop.daysGrown >= tile.crop.totalDays) {
      engine.harvestCrop(tileId);
      updateAll();
      return;
    }

    if (!selectedItem) {
      engine.log('Select a tool or seed from your hotbar!');
      return;
    }

    if (selectedItem.name.includes('Hoe')) {
      engine.tillTile(tileId);
    } else if (selectedItem.name.includes('Water Can')) {
      engine.waterTile(tileId);
    } else if (selectedItem.type === 'seed' || selectedItem.name.includes('Seeds')) {
      engine.plantCrop(tileId, selectedItem.name);
    } else if (selectedItem.name.includes('Axe') || selectedItem.name.includes('Pickaxe')) {
      if (tile.state === 'tilled' && !tile.crop) {
        tile.state = 'untilled';
        engine.log('Flattened soil.');
      }
    }

    updateAll();
  }

  // --- MINING PANEL ---
  function renderMines() {
    const elFloorDisplay = document.getElementById('mine-floor-display');
    const elElevatorSelect = document.getElementById('elevator-select');
    const elMonsterArena = document.getElementById('monster-arena');
    const elOreNodes = document.getElementById('ore-nodes');
    const elLadderBtn = document.getElementById('btn-ladder');

    if (!elFloorDisplay) return;

    elFloorDisplay.innerText = `Floor ${engine.mines.currentFloor} - ${engine.mines.sectionName || 'Earth Caverns'}`;

    // Update elevator options
    elElevatorSelect.innerHTML = engine.mines.elevators.map(f => `<option value="${f}" ${f === engine.mines.currentFloor ? 'selected' : ''}>Floor ${f}</option>`).join('');

    // Monsters
    elMonsterArena.innerHTML = '';
    engine.mines.monsters.forEach((m, idx) => {
      let mDiv = document.createElement('div');
      mDiv.className = `monster-card ${m.hp <= 0 ? 'dead' : ''}`;
      let hpPct = Math.max(0, (m.hp / m.maxHp) * 100);
      mDiv.innerHTML = `
        <div class="monster-icon">${m.icon}</div>
        <div class="monster-name">${m.name}</div>
        <div class="monster-hp-bar"><div class="monster-hp-fill" style="width:${hpPct}%"></div></div>
        <button class="btn-attack" ${m.hp <= 0 ? 'disabled' : ''}>⚔️ Attack</button>
      `;
      mDiv.querySelector('.btn-attack').addEventListener('click', () => {
        engine.attackMonster(idx);
        updateAll();
      });
      elMonsterArena.appendChild(mDiv);
    });

    // Ores
    elOreNodes.innerHTML = '';
    engine.mines.ores.forEach((ore, idx) => {
      let oDiv = document.createElement('button');
      oDiv.className = 'ore-node-btn';
      oDiv.innerHTML = `${ore.icon} Break ${ore.name} (${ore.hp} HP)`;
      oDiv.addEventListener('click', () => {
        engine.mineOre(idx);
        updateAll();
      });
      elOreNodes.appendChild(oDiv);
    });

    // Ladder Down
    if (elLadderBtn) {
      elLadderBtn.style.display = engine.mines.hasLadder ? 'inline-block' : 'none';
    }
  }

  document.getElementById('elevator-select')?.addEventListener('change', (e) => {
    let target = parseInt(e.target.value);
    engine.initMineFloor(target);
    updateAll();
  });

  document.getElementById('btn-ladder')?.addEventListener('click', () => {
    engine.descendLadder();
    updateAll();
  });

  // --- FISHING MINIGAME ---
  const elFishLocationSelect = document.getElementById('fish-location');
  const elBtnCast = document.getElementById('btn-cast-rod');
  const elFishingCanvas = document.getElementById('fishing-canvas');
  const elBtnReel = document.getElementById('btn-reel');
  const elFishingStatus = document.getElementById('fishing-status-text');

  elBtnCast?.addEventListener('click', () => {
    let loc = elFishLocationSelect.value;
    engine.startFishing(loc);
    elBtnCast.disabled = true;
    elBtnReel.disabled = false;
    startFishingLoop();
  });

  function startFishingLoop() {
    if (engine.fishing.minigameInterval) clearInterval(engine.fishing.minigameInterval);
    engine.fishing.minigameInterval = setInterval(() => {
      let status = engine.updateFishing(isReeling);
      drawFishing();

      if (status === 'caught' || status === 'escaped') {
        clearInterval(engine.fishing.minigameInterval);
        elBtnCast.disabled = false;
        elBtnReel.disabled = true;
        elFishingStatus.innerText = status === 'caught' ? '🎉 You caught the fish!' : '❌ Fish escaped!';
        updateAll();
      }
    }, 40);
  }

  elBtnReel?.addEventListener('mousedown', () => { isReeling = true; });
  elBtnReel?.addEventListener('mouseup', () => { isReeling = false; });
  elBtnReel?.addEventListener('touchstart', (e) => { e.preventDefault(); isReeling = true; });
  elBtnReel?.addEventListener('touchend', (e) => { e.preventDefault(); isReeling = false; });

  function drawFishing() {
    if (!elFishingCanvas) return;
    const ctx = elFishingCanvas.getContext('2d');
    const w = elFishingCanvas.width;
    const h = elFishingCanvas.height;

    ctx.clearRect(0, 0, w, h);

    // Background water
    ctx.fillStyle = '#0288d1';
    ctx.fillRect(0, 0, w, h);

    // Fishing gauge track
    let trackX = 40;
    let trackW = 40;
    ctx.fillStyle = '#01579b';
    ctx.fillRect(trackX, 20, trackW, h - 40);

    // Green Catch Bar
    let barH = ((h - 40) * engine.fishing.barSize) / 100;
    let barY = (h - 20) - ((h - 40) * (engine.fishing.barPos + engine.fishing.barSize)) / 100;
    ctx.fillStyle = '#4caf50';
    ctx.fillRect(trackX + 2, barY, trackW - 4, barH);

    // Fish Icon
    let fishY = (h - 20) - ((h - 40) * engine.fishing.fishPos) / 100;
    ctx.font = '24px sans-serif';
    ctx.fillText('🐟', trackX + 6, fishY + 12);

    // Progress Bar on the Right
    let progX = w - 50;
    ctx.fillStyle = '#37474f';
    ctx.fillRect(progX, 20, 20, h - 40);

    let progH = ((h - 40) * Math.max(0, Math.min(100, engine.fishing.progress))) / 100;
    ctx.fillStyle = '#ff9800';
    ctx.fillRect(progX + 2, (h - 20) - progH, 16, progH);

    elFishingStatus.innerText = `Reeling ${engine.fishing.targetFish ? engine.fishing.targetFish.name : 'Fish'}... Progress: ${Math.round(engine.fishing.progress)}%`;
  }

  // --- SOCIAL PANEL & DIALOGUE ---
  function renderSocial() {
    const elSocialList = document.getElementById('social-list');
    if (!elSocialList) return;

    elSocialList.innerHTML = '';
    for (let name in NPC_DB) {
      let npc = engine.social[name];
      let db = NPC_DB[name];
      let card = document.createElement('div');
      card.className = 'npc-card';
      
      let heartsStr = '❤️'.repeat(npc.hearts) + '🤍'.repeat(Math.max(0, 10 - npc.hearts));
      card.innerHTML = `
        <div class="npc-header">
          <span class="npc-avatar">${db.icon}</span>
          <div class="npc-info">
            <strong>${name}</strong> <span class="npc-title">(${db.title})</span>
            <div class="npc-hearts">${heartsStr} (${npc.points} pts)</div>
          </div>
        </div>
        <div class="npc-actions">
          <button class="btn-talk">💬 Talk</button>
          <button class="btn-gift" ${npc.giftedToday ? 'disabled' : ''}>🎁 Gift Item</button>
        </div>
      `;

      card.querySelector('.btn-talk').addEventListener('click', () => {
        let res = engine.talkToNpc(name);
        openDialogue(res);
        updateAll();
      });

      card.querySelector('.btn-gift').addEventListener('click', () => {
        let sel = engine.inventory[selectedInventoryIndex];
        if (!sel) {
          alert('Select an item from your hotbar to give as a gift!');
          return;
        }
        engine.giftNpc(name, selectedInventoryIndex);
        updateAll();
      });

      elSocialList.appendChild(card);
    }
  }

  function openDialogue(res) {
    activeDialogueNpc = res.name;
    elDialogueTitle.innerText = `${res.name} (${res.title})`;
    elDialogueNpcIcon.innerText = res.icon;
    elDialogueText.innerText = `"${res.dialogue}"`;
    elDialogueHearts.innerText = `Friendship: ${'❤️'.repeat(res.hearts)}`;
    elDialogueModal.classList.add('active');
  }

  document.getElementById('btn-close-dialogue')?.addEventListener('click', () => {
    elDialogueModal.classList.remove('active');
  });

  // --- SHOPS PANEL ---
  function renderShops() {
    const elSeedShop = document.getElementById('shop-seeds');
    if (!elSeedShop) return;

    elSeedShop.innerHTML = '';
    // Show seeds for current season + specials
    for (let cropName in CROPS_DB) {
      let crop = CROPS_DB[cropName];
      if (crop.season === engine.world.season || crop.season === 'All') {
        let itemDiv = document.createElement('div');
        itemDiv.className = 'shop-item-card';
        itemDiv.innerHTML = `
          <div class="shop-item-icon">${crop.seedIcon}</div>
          <div class="shop-item-info">
            <strong>${cropName} Seeds</strong>
            <span>Grows in ${crop.days} days | Sells for ~${crop.sellPrice} G</span>
            <span class="shop-item-price">💰 ${crop.buyPrice} G</span>
          </div>
          <button class="btn-buy" ${engine.player.gold < crop.buyPrice ? 'disabled' : ''}>Buy 1x</button>
        `;
        itemDiv.querySelector('.btn-buy').addEventListener('click', () => {
          if (engine.player.gold >= crop.buyPrice) {
            engine.player.gold -= crop.buyPrice;
            engine.addItem(`${cropName} Seeds`, 1, 'seed', crop.seedIcon, Math.round(crop.buyPrice / 2));
            sfx.coin();
            engine.log(`Purchased 1x ${cropName} Seeds from Pierre's Store.`);
            updateAll();
          }
        });
        elSeedShop.appendChild(itemDiv);
      }
    }
  }

  // --- COMMUNITY CENTER PANEL ---
  function renderCommunityCenter() {
    const elRoomsContainer = document.getElementById('community-rooms');
    if (!elRoomsContainer) return;

    elRoomsContainer.innerHTML = '';
    for (let roomName in COMMUNITY_CENTER_DB) {
      let room = COMMUNITY_CENTER_DB[roomName];
      let roomDiv = document.createElement('div');
      roomDiv.className = 'bundle-room-card';
      
      let bundlesHtml = '';
      for (let bundleName in room.bundles) {
        let bundle = room.bundles[bundleName];
        let itemsHtml = bundle.items ? bundle.items.map(it => `<span class="bundle-item-tag">📦 ${it}</span>`).join('') : `<span>💰 ${bundle.cost} G</span>`;
        bundlesHtml += `
          <div class="bundle-box">
            <strong>${bundleName}</strong>
            <div class="bundle-requirements">${itemsHtml}</div>
            <div class="bundle-reward">🎁 Reward: ${bundle.reward}</div>
          </div>
        `;
      }

      roomDiv.innerHTML = `
        <h3 class="room-title">🏛️ ${room.name}</h3>
        <p class="room-reward"><strong>Grand Reward:</strong> ${room.reward}</p>
        <div class="room-bundles">${bundlesHtml}</div>
      `;

      elRoomsContainer.appendChild(roomDiv);
    }
  }

  // Keyboard Shortcuts (1-9 hotbar selection)
  window.addEventListener('keydown', (e) => {
    let keyNum = parseInt(e.key);
    if (!isNaN(keyNum) && keyNum >= 1 && keyNum <= 9) {
      selectedInventoryIndex = keyNum - 1;
      renderHotbar();
    }
  });
});
