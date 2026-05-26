// Game State
const gameState = {
    clicks: 0,
    clickPower: 1,
    perSecond: 0,
    upgrades: {},
    autoClickers: {}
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
        
        Object.keys(upgradeDefinitions).forEach(key => {
            gameState.upgrades[key] = 0;
        });
        
        Object.keys(autoClickerDefinitions).forEach(key => {
            gameState.autoClickers[key] = 0;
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
}

// Render game UI
function renderGame() {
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
        updateUI();
        saveGame();
    }
}

// Initialize game on load
window.addEventListener('DOMContentLoaded', () => {
    initializeGame();
    document.getElementById('clickButton').addEventListener('click', handleClick);
    document.getElementById('resetButton').addEventListener('click', resetGame);
    
    // Auto click every 100ms (10 times per second)
    setInterval(autoClick, 100);
});