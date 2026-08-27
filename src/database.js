/**
 * Meadowbrook Valley - Complete Static Databases
 */

const CROPS_DB = {
  // Spring Crops
  'Parsnip': { season: 'Spring', days: 4, buyPrice: 20, sellPrice: 35, regrow: null, icon: '🥕', seedIcon: '🌱' },
  'Potato': { season: 'Spring', days: 6, buyPrice: 50, sellPrice: 80, regrow: null, multiHarvestChance: 0.2, icon: '🥔', seedIcon: '🌱' },
  'Cauliflower': { season: 'Spring', days: 12, buyPrice: 80, sellPrice: 175, regrow: null, giantChance: 0.05, icon: '🥦', seedIcon: '🌱' },
  'Kale': { season: 'Spring', days: 6, buyPrice: 70, sellPrice: 110, regrow: null, icon: '🥬', seedIcon: '🌱' },
  'Green Bean': { season: 'Spring', days: 10, buyPrice: 60, sellPrice: 40, regrow: 3, icon: '🫘', seedIcon: '🌱' },
  'Strawberry': { season: 'Spring', days: 8, buyPrice: 100, sellPrice: 120, regrow: 4, icon: '🍓', seedIcon: '🌱' },
  
  // Summer Crops
  'Blueberry': { season: 'Summer', days: 13, buyPrice: 80, sellPrice: 50, regrow: 4, yieldCount: 3, icon: '🫐', seedIcon: '🌱' },
  'Melon': { season: 'Summer', days: 12, buyPrice: 80, sellPrice: 250, regrow: null, giantChance: 0.05, icon: '🍈', seedIcon: '🌱' },
  'Hot Pepper': { season: 'Summer', days: 5, buyPrice: 40, sellPrice: 40, regrow: 3, icon: '🌶️', seedIcon: '🌱' },
  'Starfruit': { season: 'Summer', days: 13, buyPrice: 400, sellPrice: 750, regrow: null, icon: '⭐', seedIcon: '🌱' },
  'Red Cabbage': { season: 'Summer', days: 9, buyPrice: 100, sellPrice: 260, regrow: null, icon: '🥬', seedIcon: '🌱' },
  'Tomato': { season: 'Summer', days: 11, buyPrice: 50, sellPrice: 60, regrow: 4, icon: '🍅', seedIcon: '🌱' },
  
  // Fall Crops
  'Cranberries': { season: 'Fall', days: 7, buyPrice: 240, sellPrice: 75, regrow: 5, yieldCount: 2, icon: '🍒', seedIcon: '🌱' },
  'Pumpkin': { season: 'Fall', days: 13, buyPrice: 100, sellPrice: 320, regrow: null, giantChance: 0.05, icon: '🎃', seedIcon: '🌱' },
  'Eggplant': { season: 'Fall', days: 5, buyPrice: 20, sellPrice: 60, regrow: 5, icon: '🍆', seedIcon: '🌱' },
  'Sweet Gem Berry': { season: 'Fall', days: 24, buyPrice: 1000, sellPrice: 3000, regrow: null, icon: '🔮', seedIcon: '🌱' },
  
  // Special
  'Ancient Fruit': { season: 'All', days: 28, buyPrice: 500, sellPrice: 550, regrow: 7, icon: '✨', seedIcon: '🌱' },
  'Spring Wild Seeds': { season: 'Spring', days: 7, buyPrice: 35, sellPrice: 45, regrow: null, icon: '🌿', seedIcon: '🌱' }
};

const FISH_DB = {
  'Sardine': { location: 'Ocean', season: ['Spring', 'Fall', 'Winter'], weather: 'Any', diff: 30, price: 40, icon: '🐟' },
  'Herring': { location: 'Ocean', season: ['Spring', 'Winter'], weather: 'Any', diff: 25, price: 30, icon: '🐟' },
  'Anchovy': { location: 'Ocean', season: ['Spring', 'Fall'], weather: 'Any', diff: 30, price: 30, icon: '🐟' },
  'Halibut': { location: 'Ocean', season: ['Spring', 'Summer', 'Winter'], weather: 'Any', diff: 50, price: 75, icon: '🐠' },
  'Flounder': { location: 'Ocean', season: ['Spring', 'Summer'], weather: 'Any', diff: 50, price: 100, icon: '🐠' },
  'Tuna': { location: 'Ocean', season: ['Summer', 'Winter'], weather: 'Sunny', diff: 70, price: 100, icon: '🐟' },
  'Red Snapper': { location: 'Ocean', season: ['Summer', 'Fall'], weather: 'Rain', diff: 40, price: 50, icon: '🐠' },
  'Sunfish': { location: 'River', season: ['Spring', 'Summer'], weather: 'Sunny', diff: 30, price: 30, icon: '🐟' },
  'Catfish': { location: 'River', season: ['Spring', 'Fall'], weather: 'Rain', diff: 75, price: 200, icon: '🐡' },
  'Shad': { location: 'River', season: ['Spring', 'Summer', 'Fall'], weather: 'Rain', diff: 45, price: 60, icon: '🐟' },
  'Smallmouth Bass': { location: 'River', season: ['Spring', 'Fall'], weather: 'Any', diff: 28, price: 50, icon: '🐟' },
  'Largemouth Bass': { location: 'Mountain Lake', season: ['Spring', 'Summer', 'Fall', 'Winter'], weather: 'Any', diff: 50, price: 100, icon: '🐟' },
  'Bullhead': { location: 'Mountain Lake', season: ['Spring', 'Summer', 'Fall', 'Winter'], weather: 'Any', diff: 46, price: 75, icon: '🐡' },
  'Carp': { location: 'Mountain Lake', season: ['Spring', 'Summer', 'Fall'], weather: 'Any', diff: 15, price: 30, icon: '🐟' },
  'Chub': { location: 'Mountain Lake', season: ['Spring', 'Summer', 'Fall', 'Winter'], weather: 'Any', diff: 35, price: 50, icon: '🐟' },
  'Glacierfish': { location: 'River', season: ['Winter'], weather: 'Any', diff: 95, price: 1000, legendary: true, icon: '👑' },
  'Legend': { location: 'Mountain Lake', season: ['Spring'], weather: 'Rain', diff: 110, price: 5000, legendary: true, icon: '👑' }
};

const MINING_DB = {
  sections: [
    { range: [1, 39], name: 'Earth Caverns', ores: ['Copper Ore', 'Coal', 'Geode', 'Earth Crystal'], bg: '#3e2723' },
    { range: [40, 79], name: 'Frozen Front', ores: ['Iron Ore', 'Coal', 'Frozen Geode', 'Frozen Tear', 'Aquamarine', 'Jade'], bg: '#1a237e' },
    { range: [80, 119], name: 'Magma Core', ores: ['Gold Ore', 'Coal', 'Magma Geode', 'Fire Quartz', 'Ruby', 'Emerald', 'Diamond'], bg: '#b71c1c' },
    { range: [120, 120], name: 'The Skull Abyss', ores: ['Iridium Ore', 'Prismatic Shard', 'Omnigeode'], bg: '#4a148c' }
  ],
  monsters: {
    'Green Slime': { hp: 24, atk: 5, def: 0, exp: 5, drops: ['Slime Gel'], icon: '🟢' },
    'Cave Bat': { hp: 24, atk: 7, def: 1, exp: 7, drops: ['Bat Wing'], icon: '🦇' },
    'Rock Crab': { hp: 30, atk: 6, def: 4, exp: 8, drops: ['Crab Shell'], icon: '🦀' },
    'Dust Sprite': { hp: 40, atk: 6, def: 1, exp: 12, drops: ['Coal'], icon: '✨' },
    'Skeleton': { hp: 80, atk: 12, def: 3, exp: 20, drops: ['Bone Fragment'], icon: '💀' },
    'Frost Bat': { hp: 45, atk: 12, def: 2, exp: 15, drops: ['Bat Wing'], icon: '🦇' },
    'Lava Crab': { hp: 90, atk: 16, def: 8, exp: 25, drops: ['Magma Geode'], icon: '🦀' },
    'Shadow Shaman': { hp: 120, atk: 20, def: 4, exp: 35, drops: ['Solar Essence', 'Void Essence'], icon: '🧙' }
  },
  weapons: {
    'Rusty Sword': { dmg: [2, 5], spd: 0, icon: '🗡️' },
    'Steel Smallsword': { dmg: [8, 14], spd: 2, icon: '⚔️' },
    'Crystal Dagger': { dmg: [18, 25], spd: 4, icon: '🗡️' },
    'Obsidian Edge': { dmg: [30, 45], spd: -1, icon: '🗡️' },
    'Galaxy Sword': { dmg: [60, 80], spd: 4, icon: '🌟' }
  },
  boots: {
    'Leather Boots': { def: 1, imm: 1, icon: '🥾' },
    'Tundra Boots': { def: 2, imm: 1, icon: '🥾' },
    'Space Boots': { def: 4, imm: 4, icon: '👢' }
  }
};

const NPC_DB = {
  'Abigail': {
    title: 'Bachelorette',
    icon: '🔮',
    loves: ['Amethyst', 'Pumpkin', 'Chocolate Cake', 'Spicy Eel'],
    likes: ['Quartz', 'Fire Quartz'],
    dislikes: ['Wild Horseradish', 'Clay'],
    dialogue: {
      0: "Oh, hey. You're the new farmer, right? I'd love to go explore the mountain caves sometime...",
      2: "I've been practicing my flute in the graveyard. The acoustics there are surprisingly comforting.",
      4: "Do you ever feel like this valley is holding a secret? Like something magical is waiting in the deep woods?",
      8: "Farmer... you've really made this place feel like home. Whenever you're around, my heart beats a little faster.",
      10: "I love everything about you! Let's explore every corner of the world together."
    }
  },
  'Leah': {
    title: 'Bachelorette',
    icon: '🎨',
    loves: ['Salad', 'Goat Cheese', 'Wine', 'Truffle'],
    likes: ['Daffodil', 'Dandelion', 'Spring Onion', 'Wild Horseradish'],
    dislikes: ['Bread', 'Pizza'],
    dialogue: {
      0: "Hello! The natural scenery here is my greatest inspiration for wood sculptures.",
      2: "I love walking along the riverbank in the morning. The light through the trees is magical.",
      4: "Here, I carved this tiny wooden bird for your farmhouse porch. Do you like it?",
      8: "Living alone in the forest was peaceful, but seeing you walk down the path is the highlight of my day.",
      10: "You understand my soul, farmer. I want to build a life with you by the woods."
    }
  },
  'Sebastian': {
    title: 'Bachelor',
    icon: '💻',
    loves: ['Obsidian', 'Frozen Tear', 'Sashimi', 'Pumpkin Soup'],
    likes: ['Quartz', 'Flounder'],
    dislikes: ['Clay', 'Daffodil'],
    dialogue: {
      0: "Hey. It's quiet up in the mountains. I prefer rainy days when nobody is outside.",
      4: "I've been working on a new software project. Sometimes I ride my motorcycle down to the beach at 2 AM.",
      8: "You're one of the few people who doesn't exhaust me. Thanks for coming by.",
      10: "I never thought I'd want to stay in Meadowbrook... until I fell in love with you."
    }
  },
  'Robin': {
    title: 'Carpenter',
    icon: '🔨',
    loves: ['Hardwood', 'Spaghetti', 'Peach'],
    likes: ['Wood', 'Stone', 'Clay'],
    dislikes: ['Wild Horseradish'],
    dialogue: {
      0: "Welcome to Meadowbrook! Bring me timber and stone, and I can build you coops, barns, or expand your house!",
      4: "Demetrius is busy analyzing soil samples, but I'm always ready to build!"
    }
  },
  'Pierre': {
    title: 'Store Owner',
    icon: '🏪',
    loves: ['Fried Calamari'],
    likes: ['Parsnip', 'Potato', 'Cauliflower', 'Melon', 'Pumpkin'],
    dislikes: ['Joja Cola', 'Garlic'],
    dialogue: {
      0: "Welcome to Pierre's General Store! Buy fresh seeds here—and please don't shop at JojaMart!",
      4: "Our town's economy depends on local farmers like you. Keep up the great work!"
    }
  },
  'Clint': {
    title: 'Blacksmith',
    icon: '⚒️',
    loves: ['Gold Bar', 'Omnigeode', 'Ruby', 'Emerald', 'Amethyst'],
    likes: ['Copper Bar', 'Iron Bar', 'Coal'],
    dislikes: ['Copper Ore', 'Stone'],
    dialogue: {
      0: "I'm Clint. Bring me copper or iron ore and coal, and I can upgrade your tools or crack open geodes.",
      4: "The forge fire gets hot, but hearing the sound of freshly tempered steel makes it all worthwhile."
    }
  },
  'Gus': {
    title: 'Saloon Owner',
    icon: '🍺',
    loves: ['Diamond', 'Orange', 'Fish Taco'],
    likes: ['Daffodil', 'Beer', 'Salad'],
    dislikes: ['Clay', 'Trash'],
    dialogue: {
      0: "Welcome to The Stardrop Saloon! The heart of town after dark. Pull up a chair and enjoy the warmth!",
      4: "Everyone has a story to tell over a hot plate of food. Glad you're part of our valley family."
    }
  },
  'Linus': {
    title: 'Wilderness Forager',
    icon: '⛺',
    loves: ['Dish O The Sea', 'Coconut', 'Cactus Fruit', 'Yam'],
    likes: ['Spring Onion', 'Wild Horseradish', 'Dandelion', 'Daffodil', 'Leek'],
    dislikes: ['Trash', 'Clay'],
    dialogue: {
      0: "I live here in harmony with nature. Please, don't destroy my tent. Have a peaceful day, friend.",
      4: "The trees provide shelter, the bushes provide berries. Nature takes care of those who respect her."
    }
  },
  'Willy': {
    title: 'Fisherman',
    icon: '🎣',
    loves: ['Catfish', 'Octopus', 'Sea Cucumber', 'Diamond'],
    likes: ['Largemouth Bass', 'Halibut', 'Tuna', 'Clam'],
    dislikes: ['Trash'],
    dialogue: {
      0: "Ahoy, lad! The sea whisper is the sweetest song in the valley. Keep your rod bent and your line wet!",
      4: "When the rain falls on the ocean, that's when the big ones bite!"
    }
  },
  'Wizard': {
    title: 'Arcane Scholar',
    icon: '🧙‍♂️',
    loves: ['Solar Essence', 'Void Essence', 'Purple Mushroom', 'Super Cucumber'],
    likes: ['Quartz', 'Frozen Tear', 'Earth Crystal'],
    dislikes: ['Trash'],
    dialogue: {
      0: "I am M. Rasmodius. The Junimos and forest spirits speak to those who listen to the earth pulse.",
      4: "Your presence in the valley has awakened ancient forces of renewal. The golden scrolls respond to you."
    }
  }
};

const COMMUNITY_CENTER_DB = {
  'Crafts Room': {
    name: 'Crafts Room (Bridge Repair)',
    reward: 'Bridge to Quarry Repaired',
    bundles: {
      'Spring Foraging': { items: ['Wild Horseradish', 'Daffodil', 'Leek', 'Dandelion'], reward: 'Spring Seeds x30' },
      'Summer Foraging': { items: ['Grape', 'Spice Berry', 'Sweet Pea'], reward: 'Summer Seeds x30' },
      'Fall Foraging': { items: ['Common Mushroom', 'Wild Plum', 'Hazelnut', 'Blackberry'], reward: 'Fall Seeds x30' },
      'Construction': { items: ['Wood x99', 'Wood x99', 'Stone x99', 'Hardwood x10'], reward: 'Charcoal Kiln' }
    }
  },
  'Pantry': {
    name: 'Pantry (Greenhouse Restoration)',
    reward: 'Greenhouse Restored',
    bundles: {
      'Spring Crops': { items: ['Parsnip', 'Green Bean', 'Cauliflower', 'Potato'], reward: 'Speed-Gro x20' },
      'Summer Crops': { items: ['Tomato', 'Hot Pepper', 'Blueberry', 'Melon'], reward: 'Quality Sprinkler' },
      'Fall Crops': { items: ['Corn', 'Eggplant', 'Pumpkin', 'Yam'], reward: 'Bee House' },
      'Quality Crops': { items: ['Gold Parsnip', 'Gold Melon', 'Gold Pumpkin', 'Gold Corn'], reward: 'Preserves Jar' }
    }
  },
  'Boiler Room': {
    name: 'Boiler Room (Minecarts)',
    reward: 'Minecart Fast-Travel Network',
    bundles: {
      'Blacksmith': { items: ['Copper Bar', 'Iron Bar', 'Gold Bar'], reward: 'Furnace' },
      'Geologist': { items: ['Quartz', 'Earth Crystal', 'Frozen Tear', 'Fire Quartz'], reward: 'Omnigeode x5' },
      'Adventurer': { items: ['Slime Gel x99', 'Bat Wing x10', 'Solar Essence', 'Void Essence'], reward: 'Small Magnet Ring' }
    }
  },
  'Fish Tank': {
    name: 'Fish Tank (Panning and Boulder Clear)',
    reward: 'Glittering Boulder Cleared and Copper Pan',
    bundles: {
      'River Fish': { items: ['Sunfish', 'Catfish', 'Shad', 'Tiger Trout'], reward: 'Bait x30' },
      'Lake Fish': { items: ['Largemouth Bass', 'Carp', 'Bullhead', 'Sturgeon'], reward: 'Dressed Spinner' },
      'Ocean Fish': { items: ['Sardine', 'Tuna', 'Red Snapper', 'Tilapia'], reward: 'Warp Totem: Beach x5' },
      'Night Fishing': { items: ['Walleye', 'Bream', 'Eel'], reward: 'Small Glow Ring' }
    }
  },
  'Vault': {
    name: 'Vault (Desert Bus Repair)',
    reward: 'Desert Bus Repaired (Calico Desert)',
    bundles: {
      '2,500g Bundle': { cost: 2500, reward: 'Chocolate Cake x3' },
      '5,000g Bundle': { cost: 5000, reward: 'Quality Fertilizer x30' },
      '10,000g Bundle': { cost: 10000, reward: 'Lightning Rod' },
      '25,000g Bundle': { cost: 25000, reward: 'Crystalarium' }
    }
  }
};
