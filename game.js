// Game State
const gameState = {
    clicks: 0,
    clickPower: 1,
    perSecond: 0,
    layer: 1,
    layer2Currency: 0,
    skillTreeUnlocked: false,
    upgrades: {},
    autoClickers: {},
    skills: {}
};

// Upgrade definitions
const upgradeDefinitions = {
    doublePower: {
        name: '🔋 Double Power',
        description: 'Doubles your click power',
        baseCost: 10,
        multiplier: (count) => 1.15,
        effect: () => {
            gameState.clickPower *= 2;
        }
    },
    tripleClick: {
        name: '⚡ Triple Click',
        description: '+3 to click power',
        baseCost: 50,
        multiplier: (count) => 1.12,
        effect: () => {
            gameState.clickPower += 3;
        }
    },
    megaClick: {
        name: '💥 Mega Click',
        description: '+10 to click power',
        baseCost: 200,
        multiplier: (count) => 1.1,
        effect: () => {
            gameState.clickPower += 10;
        }
    }
};

// Auto clicker definitions
const autoClickerDefinitions = {
    robot: {
        name: '🤖 Robot',
        description: '+1 click per second',
        baseCost: 15,
        perSecond: 1,
        multiplier: (count) => 1.15
    },
    satellite: {
        name: '🛰️ Satellite',
        description: '+5 clicks per second',
        baseCost: 100,
        perSecond: 5,
        multiplier: (count) => 1.15
    },
    blackHole: {
        name: '🕳️ Black Hole',
        description: '+25 clicks per second',
        baseCost: 500,
        perSecond: 25,
        multiplier: (count) => 1.15
    }
};

// Skill Tree definitions (Only for Layer 2+)
const skillDefinitions = {
    // Row 1 - Left Column
    powerStrike: {
        name: '⚔️ Power Strike',
        description: '+50% click power',
        cost: 500,
        maxPurchases: 1,
        effect: () => { gameState.clickPower *= 1.5; }
    },
    // Row 1 - Center Column
    criticalStrike: {
        name: '🔥 Critical Strike',
        description: '+100% click power',
        cost: 750,
        maxPurchases: 1,
        effect: () => { gameState.clickPower *= 2; }
    },
    // Row 1 - Right Column
    megaStrike: {
        name: '💥 Mega Strike',
        description: '+150% click power',
        cost: 1000,
        maxPurchases: 1,
        effect: () => { gameState.clickPower *= 2.5; }
    },
    // Row 1 - Far Right Column
    ultraStrike: {
        name: '⚡ Ultra Strike',
        description: '+200% click power',
        cost: 1500,
        maxPurchases: 1,
        effect: () => { gameState.clickPower *= 3; }
    },
    // Row 1 - Far Far Right Column
    infinityStrike: {
        name: '∞ Infinity Strike',
        description: '+300% click power',
        cost: 2500,
        maxPurchases: 1,
        effect: () => { gameState.clickPower *= 4; }
    },

    // Row 2 - Left Column
    autoBoost1: {
        name: '⚙️ Auto Boost I',
        description: '+50% auto speed',
        cost: 600,
        maxPurchases: 1,
        effect: () => { gameState.perSecond *= 1.5; }
    },
    // Row 2 - Center Column
    autoBoost2: {
        name: '🔧 Auto Boost II',
        description: '+100% auto speed',
        cost: 900,
        maxPurchases: 1,
        effect: () => { gameState.perSecond *= 2; }
    },
    // Row 2 - Right Column
    autoBoost3: {
        name: '⚡ Auto Boost III',
        description: '+150% auto speed',
        cost: 1200,
        maxPurchases: 1,
        effect: () => { gameState.perSecond *= 2.5; }
    },
    // Row 2 - Far Right Column
    autoBoost4: {
        name: '🚀 Auto Boost IV',
        description: '+200% auto speed',
        cost: 1800,
        maxPurchases: 1,
        effect: () => { gameState.perSecond *= 3; }
    },
    // Row 2 - Far Far Right Column
    autoBoost5: {
        name: '💎 Auto Boost V',
        description: '+300% auto speed',
        cost: 3000,
        maxPurchases: 1,
        effect: () => { gameState.perSecond *= 4; }
    },

    // Row 3 - Left Column
    doubleReward1: {
        name: '💰 Double Reward I',
        description: 'x1.5 all gains',
        cost: 800,
        maxPurchases: 1,
        effect: () => {
            gameState.clickPower *= 1.5;
            gameState.perSecond *= 1.5;
        }
    },
    // Row 3 - Center Column
    doubleReward2: {
        name: '💎 Double Reward II',
        description: 'x2 all gains',
        cost: 1100,
        maxPurchases: 1,
        effect: () => {
            gameState.clickPower *= 2;
            gameState.perSecond *= 2;
        }
    },
    // Row 3 - Right Column
    doubleReward3: {
        name: '✨ Triple Reward',
        description: 'x2.5 all gains',
        cost: 1600,
        maxPurchases: 1,
        effect: () => {
            gameState.clickPower *= 2.5;
            gameState.perSecond *= 2.5;
        }
    },
    // Row 3 - Far Right Column
    doubleReward4: {
        name: '🌟 Quad Reward',
        description: 'x3 all gains',
        cost: 2200,
        maxPurchases: 1,
        effect: () => {
            gameState.clickPower *= 3;
            gameState.perSecond *= 3;
        }
    },
    // Row 3 - Far Far Right Column
    doubleReward5: {
        name: '⭐ Infinite Reward',
        description: 'x5 all gains',
        cost: 4000,
        maxPurchases: 1,
        effect: () => {
            gameState.clickPower *= 5;
            gameState.perSecond *= 5;
        }
    },

    // Row 4 - Left Column
    efficiencyI: {
        name: '🎯 Efficiency I',
        description: '+25% efficiency',
        cost: 700,
        maxPurchases: 1,
        effect: () => { gameState.clickPower *= 1.25; }
    },
    // Row 4 - Center Column
    efficiencyII: {
        name: '🎯 Efficiency II',
        description: '+50% efficiency',
        cost: 1000,
        maxPurchases: 1,
        effect: () => { gameState.clickPower *= 1.5; }
    },
    // Row 4 - Right Column
    efficiencyIII: {
        name: '🏆 Efficiency III',
        description: '+75% efficiency',
        cost: 1400,
        maxPurchases: 1,
        effect: () => { gameState.clickPower *= 1.75; }
    },
    // Row 4 - Far Right Column
    efficiencyIV: {
        name: '👑 Efficiency IV',
        description: '+100% efficiency',
        cost: 2000,
        maxPurchases: 1,
        effect: () => { gameState.clickPower *= 2; }
    },
    // Row 4 - Far Far Right Column
    efficiencyV: {
        name: '💫 Efficiency V',
        description: '+150% efficiency',
        cost: 3500,
        maxPurchases: 1,
        effect: () => { gameState.clickPower *= 2.5; }
    },

    // Row 5 - Left Column
    powerSurge1: {
        name: '⚡ Power Surge I',
        description: 'Surge +100%',
        cost: 900,
        maxPurchases: 1,
        effect: () => { gameState.clickPower *= 2; }
    },
    // Row 5 - Center Column
    powerSurge2: {
        name: '🔋 Power Surge II',
        description: 'Surge +150%',
        cost: 1300,
        maxPurchases: 1,
        effect: () => { gameState.clickPower *= 2.5; }
    },
    // Row 5 - Right Column
    powerSurge3: {
        name: '⚡ Power Surge III',
        description: 'Surge +200%',
        cost: 1800,
        maxPurchases: 1,
        effect: () => { gameState.clickPower *= 3; }
    },
    // Row 5 - Far Right Column
    powerSurge4: {
        name: '🌪️ Power Surge IV',
        description: 'Surge +300%',
        cost: 2800,
        maxPurchases: 1,
        effect: () => { gameState.clickPower *= 4; }
    },
    // Row 5 - Far Far Right Column
    powerSurge5: {
        name: '🌠 Power Surge V',
        description: 'Surge +500%',
        cost: 5000,
        maxPurchases: 1,
        effect: () => { gameState.clickPower *= 6; }
    }
};

// Initialize game state from localStorage
function initializeGame() {
    const saved = localStorage.getItem('galaxyClickerState');
    if (saved) {
        const savedState = JSON.parse(saved);
        Object.assign(gameState, savedState);
    }
    
    // Initialize upgrade counts
    Object.keys(upgradeDefinitions).forEach(key => {
        if (!gameState.upgrades[key]) {
            gameState.upgrades[key] = 0;
        }
    });
    
    // Initialize auto clicker counts
    Object.keys(autoClickerDefinitions).forEach(key => {
        if (!gameState.autoClickers[key]) {
            gameState.autoClickers[key] = 0;
        }
    });

    // Initialize skills
    Object.keys(skillDefinitions).forEach(key => {
        if (!gameState.skills[key]) {
            gameState.skills[key] = 0;
        }
    });
    
    renderGame();
}

// Save game state to localStorage
function saveGame() {
    localStorage.setItem('galaxyClickerState', JSON.stringify(gameState));
}

// Reset game
function resetGame() {
    if (confirm('Are you sure you want to reset your entire game progress? This cannot be undone!')) {
        gameState.clicks = 0;
        gameState.clickPower = 1;
        gameState.perSecond = 0;
        gameState.layer = 1;
        gameState.layer2Currency = 0;
        gameState.skillTreeUnlocked = false;
        
        Object.keys(upgradeDefinitions).forEach(key => {
            gameState.upgrades[key] = 0;
        });
        
        Object.keys(autoClickerDefinitions).forEach(key => {
            gameState.autoClickers[key] = 0;
        });

        Object.keys(skillDefinitions).forEach(key => {
            gameState.skills[key] = 0;
        });
        
        localStorage.removeItem('galaxyClickerState');
        renderGame();
    }
}

// Calculate cost for an item
function calculateCost(baseCost, count, multiplier) {
    return Math.floor(baseCost * Math.pow(multiplier(count), count));
}

// Handle main click
function handleClick(event) {
    gameState.clicks += gameState.clickPower;
    
    // Generate Layer 2 Currency after prestige
    if (gameState.layer >= 2) {
        gameState.layer2Currency += Math.floor(gameState.clickPower * 0.01);
    }
    
    // Create damage number
    const rect = document.getElementById('clickButton').getBoundingClientRect();
    createDamageNumber(Math.floor(gameState.clickPower), rect.left + rect.width / 2, rect.top);
    
    updateUI();
    saveGame();
}

// Create floating damage number
function createDamageNumber(amount, x, y) {
    const damageEl = document.createElement('div');
    damageEl.className = 'damage-number';
    damageEl.textContent = '+' + amount;
    damageEl.style.left = (x + (Math.random() - 0.5) * 50) + 'px';
    damageEl.style.top = y + 'px';
    document.body.appendChild(damageEl);
    
    setTimeout(() => damageEl.remove(), 1000);
}

// Buy upgrade
function buyUpgrade(upgradeKey) {
    const definition = upgradeDefinitions[upgradeKey];
    const count = gameState.upgrades[upgradeKey];
    const cost = calculateCost(definition.baseCost, count, definition.multiplier);
    
    if (gameState.clicks >= cost) {
        gameState.clicks -= cost;
        gameState.upgrades[upgradeKey]++;
        definition.effect();
        updateUI();
        saveGame();
    }
}

// Buy auto clicker
function buyAutoClicker(clickerKey) {
    const definition = autoClickerDefinitions[clickerKey];
    const count = gameState.autoClickers[clickerKey];
    const cost = calculateCost(definition.baseCost, count, definition.multiplier);
    
    if (gameState.clicks >= cost) {
        gameState.clicks -= cost;
        gameState.autoClickers[clickerKey]++;
        updatePerSecond();
        updateUI();
        saveGame();
    }
}

// Buy skill (only once per skill)
function buySkill(skillKey) {
    const definition = skillDefinitions[skillKey];
    const count = gameState.skills[skillKey];
    
    // Can only buy once
    if (count >= definition.maxPurchases) {
        alert('You can only purchase this skill once!');
        return;
    }
    
    if (gameState.layer2Currency >= definition.cost) {
        gameState.layer2Currency -= definition.cost;
        gameState.skills[skillKey]++;
        definition.effect();
        updateUI();
        saveGame();
    }
}

// Prestige to next layer
function prestige() {
    gameState.layer++;
    gameState.clicks = 0;
    gameState.clickPower *= 1.2; // +20% permanent bonus
    
    // Reset upgrades and auto clickers
    Object.keys(upgradeDefinitions).forEach(key => {
        gameState.upgrades[key] = 0;
    });
    
    Object.keys(autoClickerDefinitions).forEach(key => {
        gameState.autoClickers[key] = 0;
    });
    
    gameState.perSecond = 0;
    
    document.getElementById('prestigeBox').style.display = 'none';
    renderGame();
    updateUI();
    saveGame();
}

// Update per second value
function updatePerSecond() {
    gameState.perSecond = 0;
    Object.keys(autoClickerDefinitions).forEach(key => {
        gameState.perSecond += gameState.autoClickers[key] * autoClickerDefinitions[key].perSecond;
    });
}

// Update UI
function updateUI() {
    document.getElementById('clicks').textContent = Math.floor(gameState.clicks);
    document.getElementById('clickPower').textContent = Math.floor(gameState.clickPower);
    document.getElementById('perSecond').textContent = gameState.perSecond;
    document.getElementById('layerDisplay').textContent = gameState.layer;
    
    // Show/hide layer 2 currency
    const layer2Box = document.getElementById('layer2CurrencyBox');
    if (gameState.layer >= 2) {
        layer2Box.style.display = 'block';
        document.getElementById('layer2Currency').textContent = Math.floor(gameState.layer2Currency);
    } else {
        layer2Box.style.display = 'none';
    }
    
    // Check prestige milestone
    if (gameState.layer === 1 && gameState.clicks >= 500) {
        document.getElementById('prestigeBox').style.display = 'block';
        document.getElementById('prestigeLayer').textContent = 'Layer 2';
    }
    
    // Check skill tree unlock (10000 layer 2 currency)
    if (gameState.layer >= 2 && gameState.layer2Currency >= 10000 && !gameState.skillTreeUnlocked) {
        gameState.skillTreeUnlocked = true;
        document.getElementById('skillTreeUnlock').style.display = 'block';
    }
    
    // Update upgrade buttons
    Object.keys(upgradeDefinitions).forEach(key => {
        const definition = upgradeDefinitions[key];
        const count = gameState.upgrades[key];
        const cost = calculateCost(definition.baseCost, count, definition.multiplier);
        const button = document.getElementById(`upgrade-${key}`);
        
        if (button) {
            button.disabled = gameState.clicks < cost;
            button.textContent = `Buy for ${cost}`;
        }
    });
    
    // Update auto clicker buttons
    Object.keys(autoClickerDefinitions).forEach(key => {
        const definition = autoClickerDefinitions[key];
        const count = gameState.autoClickers[key];
        const cost = calculateCost(definition.baseCost, count, definition.multiplier);
        const button = document.getElementById(`clicker-${key}`);
        
        if (button) {
            button.disabled = gameState.clicks < cost;
            button.textContent = `Buy for ${cost}`;
        }
    });
    
    // Update skill buttons
    Object.keys(skillDefinitions).forEach(key => {
        const definition = skillDefinitions[key];
        const count = gameState.skills[key];
        const button = document.getElementById(`skill-${key}`);
        
        if (button) {
            const canAfford = gameState.layer2Currency >= definition.cost;
            const alreadyBought = count >= definition.maxPurchases;
            button.disabled = !canAfford || alreadyBought;
            button.textContent = alreadyBought ? 'PURCHASED' : `Buy for ${definition.cost}`;
        }
    });
}

// Render game UI
function renderGame() {
    // Render skills (only on layer 2+)
    if (gameState.skillTreeUnlocked) {
        const skillTreeGrid = document.getElementById('skillTreeGrid');
        skillTreeGrid.innerHTML = '';
        
        Object.keys(skillDefinitions).forEach(key => {
            const definition = skillDefinitions[key];
            const count = gameState.skills[key];
            
            const div = document.createElement('div');
            div.className = 'skill-item';
            div.innerHTML = `
                <span class="item-title">${definition.name}</span>
                <span class="item-description">${definition.description}</span>
                <span class="item-cost">Cost: ${definition.cost} Currency</span>
                <button id="skill-${key}">Buy for ${definition.cost}</button>
            `;
            
            div.querySelector('button').addEventListener('click', () => buySkill(key));
            skillTreeGrid.appendChild(div);
        });
        
        document.getElementById('skillTreeSection').style.display = 'block';
    } else {
        document.getElementById('skillTreeSection').style.display = 'none';
    }
    
    // Render upgrades
    const upgradesGrid = document.getElementById('upgradesGrid');
    upgradesGrid.innerHTML = '';
    
    Object.keys(upgradeDefinitions).forEach(key => {
        const definition = upgradeDefinitions[key];
        const count = gameState.upgrades[key];
        const cost = calculateCost(definition.baseCost, count, definition.multiplier);
        
        const div = document.createElement('div');
        div.className = 'upgrade-item';
        div.innerHTML = `
            <span class="item-title">${definition.name}</span>
            <span class="item-description">${definition.description}</span>
            <span class="item-count">Owned: ${count}</span>
            <span class="item-cost">Cost: ${cost}</span>
            <button id="upgrade-${key}">Buy for ${cost}</button>
        `;
        
        div.querySelector('button').addEventListener('click', () => buyUpgrade(key));
        upgradesGrid.appendChild(div);
    });
    
    // Render auto clickers
    const autoClickersGrid = document.getElementById('autoClickersGrid');
    autoClickersGrid.innerHTML = '';
    
    Object.keys(autoClickerDefinitions).forEach(key => {
        const definition = autoClickerDefinitions[key];
        const count = gameState.autoClickers[key];
        const cost = calculateCost(definition.baseCost, count, definition.multiplier);
        
        const div = document.createElement('div');
        div.className = 'auto-clicker-item';
        div.innerHTML = `
            <span class="item-title">${definition.name}</span>
            <span class="item-description">${definition.description}</span>
            <span class="item-count">Owned: ${count}</span>
            <span class="item-cost">Cost: ${cost}</span>
            <button id="clicker-${key}">Buy for ${cost}</button>
        `;
        
        div.querySelector('button').addEventListener('click', () => buyAutoClicker(key));
        autoClickersGrid.appendChild(div);
    });
    
    updateUI();
}

// Auto click loop
function autoClick() {
    if (gameState.perSecond > 0) {
        gameState.clicks += gameState.perSecond / 10; // Update 10 times per second
        
        // Generate Layer 2 Currency
        if (gameState.layer >= 2) {
            gameState.layer2Currency += (gameState.perSecond / 10) * 0.01;
        }
        
        updateUI();
        saveGame();
    }
}

// Initialize game on load
window.addEventListener('DOMContentLoaded', () => {
    initializeGame();
    document.getElementById('clickButton').addEventListener('click', handleClick);
    document.getElementById('resetButton').addEventListener('click', resetGame);
    document.getElementById('prestigeButton').addEventListener('click', prestige);
    document.getElementById('skillTreeToggle').addEventListener('click', () => {
        document.getElementById('skillTreeUnlock').style.display = 'none';
    });
    
    // Auto click every 100ms (10 times per second)
    setInterval(autoClick, 100);
});