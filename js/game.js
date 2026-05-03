// 游戏主类
class Game {
    constructor() {
        this.canvas = document.getElementById('gameCanvas');
        this.player = null;
        this.currentMap = null;
        this.battle = null;
        this.selectedClass = 'warrior';
        this.characterName = '';
        this.isRunning = false;
        this.lastTime = 0;
        this.frameCount = 0;
        this.animationTime = 0;
        
        // 初始化
        this.init();
    }
    
    init() {
        // 初始化渲染器
        const width = Math.min(400, window.innerWidth);
        const height = Math.min(600, window.innerHeight - 50);
        Renderer.init(this.canvas, width, height, 2);
        
        // 创建UI管理器
        this.ui = new UIManager(this);
        
        // 检查是否有存档
        this.checkSaveData();
        
        // 开始游戏循环
        this.start();
    }
    
    checkSaveData() {
        const save = Utils.loadFromStorage('world_online_save');
        if (save) {
            this.ui.currentScreen = 'title';
        }
    }
    
    start() {
        this.isRunning = true;
        this.lastTime = performance.now();
        this.gameLoop();
    }
    
    gameLoop() {
        if (!this.isRunning) return;
        
        const currentTime = performance.now();
        const deltaTime = currentTime - this.lastTime;
        this.lastTime = currentTime;
        
        this.update(deltaTime);
        this.render();
        
        requestAnimationFrame(() => this.gameLoop());
    }
    
    update(deltaTime) {
        this.animationTime += deltaTime;
        this.frameCount++;
        
        this.ui.update(deltaTime);
        
        // 更新玩家位置动画
        if (this.player && this.currentMap) {
            // 简单的动画更新
        }
    }
    
    render() {
        this.ui.render();
    }
    
    // 创建新游戏
    startNewGame() {
        this.selectedClass = 'warrior';
    }
    
    // 创建角色
    createCharacter(name = '冒险者') {
        this.player = new Player(name || '冒险者', this.selectedClass);
        this.currentMap = MAPS[this.player.mapId];
        this.saveGame();
    }
    
    // 加载游戏
    loadGame() {
        const save = Utils.loadFromStorage('world_online_save');
        if (!save) return false;
        
        try {
            this.player = Player.deserialize(save.player);
            this.currentMap = MAPS[this.player.mapId];
            return true;
        } catch (e) {
            console.error('Failed to load save:', e);
            return false;
        }
    }
    
    // 保存游戏
    saveGame() {
        if (!this.player) return;
        
        const saveData = {
            player: this.player.serialize(),
            timestamp: Date.now()
        };
        
        Utils.saveToStorage('world_online_save', saveData);
    }
    
    // 移动玩家
    movePlayer(dx, dy) {
        if (!this.player || !this.currentMap) return;
        if (this.ui.isDialogActive || this.battle) return;
        
        const newX = this.player.x + dx;
        const newY = this.player.y + dy;
        
        // 检查边界
        if (newX < 0 || newX >= this.currentMap.width || 
            newY < 0 || newY >= this.currentMap.height) return;
        
        // 检查是否可通行
        const tileIndex = newY * this.currentMap.width + newX;
        const tileType = this.currentMap.tiles[tileIndex];
        const tileData = TILE_TYPES[tileType];
        
        if (!tileData.walkable) return;
        
        // 移动
        this.player.x = newX;
        this.player.y = newY;
        
        // 检查传送点
        this.checkTeleporter();
        
        // 检查遇敌
        this.checkEncounter();
        
        // 检查NPC交互
        this.checkNPC();
    }
    
    // 检查传送点
    checkTeleporter() {
        if (!this.currentMap.teleporters) return;
        
        for (const tp of this.currentMap.teleporters) {
            if (tp.x === this.player.x && tp.y === this.player.y) {
                this.player.moveTo(tp.targetMap, tp.targetX, tp.targetY);
                this.currentMap = MAPS[tp.targetMap];
                this.saveGame();
                break;
            }
        }
    }
    
    // 检查遇敌
    checkEncounter() {
        if (!this.currentMap.enemies || !this.currentMap.encounterRate) return;
        
        if (Math.random() < this.currentMap.encounterRate) {
            this.startBattle();
        }
    }
    
    // 开始战斗
    startBattle() {
        const enemyData = getRandomEnemy(this.player.level);
        if (!enemyData) return;
        
        // 敌人数量
        const enemyCount = Math.min(3, Math.ceil(this.player.level / 10) + 1);
        const enemies = [];
        
        for (let i = 0; i < enemyCount; i++) {
            const enemy = { ...enemyData };
            // 增加属性
            const levelDiff = this.player.level - enemyData.level;
            enemy.hp = Math.floor(enemy.hp * (1 + levelDiff * 0.1));
            enemy.maxHp = enemy.hp;
            enemy.attack = Math.floor(enemy.attack * (1 + levelDiff * 0.1));
            enemy.defense = Math.floor(enemy.defense * (1 + levelDiff * 0.1));
            enemies.push(enemy);
        }
        
        this.battle = new Battle(this.player, enemies);
        this.ui.currentScreen = 'battle';
    }
    
    // 结束战斗
    endBattle(victory) {
        if (victory && this.battle.rewards) {
            // 获得奖励
            this.player.gainExp(this.battle.rewards.exp);
            this.player.addGold(this.battle.rewards.gold);
            
            // 获得物品
            this.battle.rewards.items.forEach(item => {
                this.player.addToInventory(item);
            });
            
            // 更新任务进度
            this.battle.enemies.forEach(enemy => {
                updateQuestProgress(this.player, 'kill', enemy.id);
            });
            
            this.saveGame();
        } else if (!victory) {
            // 死亡惩罚
            this.player.hp = Math.floor(this.player.maxHp * 0.5);
            this.player.gold = Math.floor(this.player.gold * 0.9);
        }
        
        this.battle = null;
        this.ui.currentScreen = 'game';
    }
    
    // 尝试逃跑
    attemptFlee() {
        if (!this.battle || this.battle.phase !== 'player_turn') return;
        
        // 30%基础逃跑成功率 + 速度修正
        const fleeChance = 0.3 + (this.player.speed - this.battle.enemies[0].speed) * 0.02;
        
        if (Math.random() < fleeChance) {
            this.ui.showNotification('逃跑成功！');
            this.battle = null;
            this.ui.currentScreen = 'game';
        } else {
            this.ui.showNotification('逃跑失败！');
            this.battle.phase = 'enemy_turn';
            setTimeout(() => {
                this.battle?.enemyTurn();
            }, 500);
        }
    }
    
    // 检查NPC
    checkNPC() {
        if (!this.currentMap.npcs) return;
        
        for (const npc of this.currentMap.npcs) {
            if (npc.x === this.player.x && npc.y === this.player.y) {
                return;
            }
        }
    }
    
    // 交互
    interact() {
        if (!this.currentMap) return;
        
        // 检查附近的NPC
        const nearbyNPC = this.findNearbyNPC();
        if (nearbyNPC) {
            this.interactWithNPC(nearbyNPC.id);
        }
    }
    
    findNearbyNPC() {
        if (!this.currentMap.npcs) return null;
        
        for (const npc of this.currentMap.npcs) {
            const dist = Math.abs(npc.x - this.player.x) + Math.abs(npc.y - this.player.y);
            if (dist <= 1) {
                return npc;
            }
        }
        return null;
    }
    
    // 与NPC交互
    interactWithNPC(npcId) {
        const npc = this.currentMap.npcs.find(n => n.id === npcId);
        if (!npc) return;
        
        if (npc.dialog) {
            this.ui.showDialog(npc.dialog, () => {
                // 对话结束后的回调
                if (npc.shop) {
                    this.openShop(npc.shop);
                }
            });
        }
    }
    
    // 打开商店
    openShop(shopId) {
        // 商店逻辑
        const shopItems = this.generateShopItems(shopId);
        this.currentShop = {
            id: shopId,
            items: shopItems
        };
        this.ui.subScreen = 'shop';
    }
    
    generateShopItems(shopId) {
        const items = [];
        const level = this.player.level;
        
        // 根据商店类型生成不同物品
        for (let i = 0; i < 8; i++) {
            if (shopId.includes('weapon')) {
                const types = ['sword', 'axe', 'staff', 'dagger', 'bow'];
                const type = types[Math.floor(Math.random() * types.length)];
                const template = ITEMS.weapon_templates[type];
                items.push(generateEquipment('weapon', template, level));
            } else if (shopId.includes('potion') || shopId.includes('herb')) {
                const potions = ['hp_potion_small', 'mp_potion_small', 'hp_potion_medium'];
                const potionId = potions[Math.floor(Math.random() * potions.length)];
                items.push({ ...ITEMS[potionId], amount: 3 });
            } else {
                // 混合商店
                if (Math.random() < 0.5) {
                    const types = ['sword', 'axe', 'staff'];
                    const type = types[Math.floor(Math.random() * types.length)];
                    items.push(generateEquipment('weapon', ITEMS.weapon_templates[type], level));
                } else {
                    const potions = ['hp_potion_small', 'mp_potion_small'];
                    items.push({ ...ITEMS[potions[Math.floor(Math.random() * potions.length)]], amount: 2 });
                }
            }
        }
        
        return items;
    }
    
    // 购买物品
    buyItem(itemId, price) {
        if (!this.player || !this.currentShop) return;
        
        if (this.player.gold < price) {
            this.ui.showNotification('金币不足！');
            return;
        }
        
        if (this.player.inventory.length >= this.player.maxInventorySize) {
            this.ui.showNotification('背包已满！');
            return;
        }
        
        const item = this.currentShop.items.find(i => i.id === itemId);
        if (!item) return;
        
        this.player.spendGold(price);
        this.player.addToInventory({ ...item, id: Utils.generateId() });
        this.ui.showNotification(`购买了 ${item.name}！`);
        this.saveGame();
    }
    
    // 出售物品
    sellItem(itemId) {
        if (!this.player) return;
        
        const item = this.player.inventory.find(i => i.id === itemId);
        if (!item) return;
        
        const price = Math.floor((item.price || 10) * 0.5);
        this.player.addGold(price);
        this.player.removeFromInventory(itemId);
        this.ui.showNotification(`出售获得 ${price} 金币`);
        this.saveGame();
    }
    
    // 装备物品
    equipItem(itemId) {
        if (!this.player) return;
        
        const item = this.player.inventory.find(i => i.id === itemId);
        if (!item) return;
        
        const oldEquip = this.player.equipItem(item);
        this.ui.showNotification(`装备了 ${item.name}`);
        this.saveGame();
    }
    
    // 卸下装备
    unequipItem(slot) {
        if (!this.player) return;
        
        const item = this.player.unequipItem(slot);
        if (item) {
            this.ui.showNotification(`卸下了 ${item.name}`);
            this.saveGame();
        }
    }
    
    // 使用物品
    useItem(itemId) {
        if (!this.player) return;
        
        const item = this.player.inventory.find(i => i.id === itemId);
        if (!item || item.type !== 'consumable') return;
        
        if (this.player.useItem(item)) {
            this.ui.showNotification(`使用了 ${item.name}`);
            this.saveGame();
        }
    }
    
    // 接受任务
    acceptQuest(questId) {
        if (!this.player) return;
        
        const quest = QUESTS[questId];
        if (!quest) return;
        
        if (!this.player.quests.accepted.includes(questId)) {
            this.player.quests.accepted.push(questId);
            this.ui.showNotification(`接受了任务: ${quest.name}`);
            this.saveGame();
        }
    }
    
    // 完成任务
    completeQuest(questId) {
        if (!this.player) return;
        
        const quest = QUESTS[questId];
        if (!quest) return;
        
        if (checkQuestComplete(this.player, questId)) {
            // 发放奖励
            this.player.gainExp(quest.rewards.exp);
            this.player.addGold(quest.rewards.gold);
            
            if (quest.rewards.items) {
                quest.rewards.items.forEach(reward => {
                    if (reward.generated) {
                        // 生成装备
                        const equip = generateEquipment('weapon', ITEMS.weapon_templates.sword, this.player.level);
                        this.player.addToInventory(equip);
                    } else {
                        this.player.addToInventory({ ...ITEMS[reward.id], amount: reward.amount });
                    }
                });
            }
            
            // 标记完成
            const index = this.player.quests.accepted.indexOf(questId);
            if (index > -1) {
                this.player.quests.accepted.splice(index, 1);
            }
            this.player.quests.completed.push(questId);
            
            this.ui.showNotification(`完成了任务: ${quest.name}`);
            this.saveGame();
        }
    }
    
    // 分配属性点
    allocateStat(stat) {
        if (!this.player) return;
        
        if (this.player.allocateStat(stat)) {
            this.ui.showNotification(`分配了一点${stat}！`);
            this.saveGame();
        }
    }
    
    // 渲染游戏画面
    render() {
        if (!this.currentMap || !this.player) {
            Renderer.clear('#1a1a2e');
            return;
        }
        
        const w = Renderer.width;
        const h = Renderer.height;
        const gridSize = 32;
        
        // 渲染地图
        this.renderMap();
        
        // 渲染NPC
        this.renderNPCs();
        
        // 渲染玩家
        this.renderPlayer();
        
        // 渲染顶部状态栏
        this.renderStatusBar();
    }
    
    renderMap() {
        const map = this.currentMap;
        const gridSize = 32;
        
        // 计算可视区域
        const startX = Math.max(0, this.player.x - 6);
        const startY = Math.max(0, this.player.y - 5);
        const endX = Math.min(map.width, startX + 13);
        const endY = Math.min(map.height, startY + 11);
        
        // 渲染背景色
        Renderer.drawRect(0, 0, Renderer.width, Renderer.height, map.background);
        
        // 渲染图块
        for (let y = startY; y < endY; y++) {
            for (let x = startX; x < endX; x++) {
                const tileIndex = y * map.width + x;
                const tileType = map.tiles[tileIndex];
                const tileData = TILE_TYPES[tileType];
                
                const screenX = (x - startX) * gridSize;
                const screenY = (y - startY) * gridSize;
                
                // 绘制图块
                Renderer.drawRect(screenX, screenY, gridSize, gridSize, tileData.color);
                
                // 绘制装饰
                if (tileType === 'tree') {
                    this.drawTree(screenX, screenY);
                } else if (tileType === 'house') {
                    this.drawHouse(screenX, screenY);
                } else if (tileType === 'rock') {
                    this.drawRock(screenX, screenY);
                }
            }
        }
        
        // 渲染传送点
        if (map.teleporters) {
            map.teleporters.forEach(tp => {
                if (tp.x >= startX && tp.x < endX && tp.y >= startY && tp.y < endY) {
                    const screenX = (tp.x - startX) * gridSize;
                    const screenY = (tp.y - startY) * gridSize;
                    Renderer.drawRect(screenX + 4, screenY + 4, gridSize - 8, gridSize - 8, '#f1c40f');
                }
            });
        }
    }
    
    drawTree(x, y) {
        // 树干
        Renderer.drawRect(x + 12, y + 20, 8, 12, '#8b4513');
        // 树冠
        Renderer.drawPixelCharacter(x, y + 4, 'warrior', 'down', 0);
        Renderer.ctx.fillStyle = '#27ae60';
        Renderer.ctx.fillRect(x + 4, y + 4, 24, 16);
        Renderer.ctx.fillRect(x + 8, y + 2, 16, 4);
    }
    
    drawHouse(x, y) {
        // 屋顶
        Renderer.ctx.fillStyle = '#c0392b';
        Renderer.ctx.fillRect(x + 2, y + 8, 28, 8);
        // 墙体
        Renderer.ctx.fillStyle = '#d4a574';
        Renderer.ctx.fillRect(x + 4, y + 16, 24, 16);
        // 门
        Renderer.ctx.fillStyle = '#8b4513';
        Renderer.ctx.fillRect(x + 12, y + 20, 8, 12);
    }
    
    drawRock(x, y) {
        Renderer.ctx.fillStyle = '#7f8c8d';
        Renderer.ctx.fillRect(x + 4, y + 16, 24, 16);
        Renderer.ctx.fillRect(x + 8, y + 12, 16, 8);
    }
    
    renderNPCs() {
        if (!this.currentMap.npcs) return;
        
        const map = this.currentMap;
        const gridSize = 32;
        
        const startX = Math.max(0, this.player.x - 6);
        const startY = Math.max(0, this.player.y - 5);
        
        this.currentMap.npcs.forEach(npc => {
            if (npc.x >= startX && npc.x < startX + 13 &&
                npc.y >= startY && npc.y < startY + 11) {
                const screenX = (npc.x - startX) * gridSize;
                const screenY = (npc.y - startY) * gridSize;
                
                Renderer.drawNPC(screenX + 8, screenY + 8, npc.sprite, Math.floor(this.animationTime / 500));
            }
        });
    }
    
    renderPlayer() {
        const map = this.currentMap;
        const gridSize = 32;
        
        const startX = Math.max(0, this.player.x - 6);
        const startY = Math.max(0, this.player.y - 5);
        
        const screenX = (this.player.x - startX) * gridSize;
        const screenY = (this.player.y - startY) * gridSize;
        
        // 玩家位置始终在中心
        const centerX = 6 * gridSize;
        const centerY = 5 * gridSize;
        
        Renderer.drawPixelCharacter(centerX + 8, centerY + 8, this.player.classId, 'down', Math.floor(this.animationTime / 300));
    }
    
    renderStatusBar() {
        if (!this.player) return;
        
        const w = Renderer.width;
        const barWidth = w - 120;
        
        // 背景
        Renderer.drawRect(0, 0, w, 45, 'rgba(0,0,0,0.7)');
        
        // 名字和等级
        Renderer.drawText(`${this.player.name}`, 10, 5, '#ffffff', 10);
        Renderer.drawText(`Lv.${this.player.level} ${CLASSES[this.player.classId]?.name || ''}`, 10, 20, '#aaaaaa', 8);
        
        // HP条
        Renderer.drawText('HP', 80, 5, '#e74c3c', 8);
        Renderer.drawHealthBar(95, 5, barWidth - 100, this.player.hp, this.player.maxHp);
        
        // MP条
        Renderer.drawText('MP', 80, 18, '#3498db', 8);
        Renderer.drawManaBar(95, 18, barWidth - 100, this.player.mp, this.player.maxMp);
        
        // 经验条
        Renderer.drawText('EXP', 80, 31, '#f1c40f', 8);
        Renderer.drawExpBar(95, 31, barWidth - 100, this.player.exp, this.player.expToNext);
        
        // 金币
        Renderer.drawText(`💰${this.player.gold}`, w - 70, 5, '#f1c40f', 8);
        
        // 地图名
        Renderer.drawText(this.currentMap?.name || '', w - 100, 25, '#aaaaaa', 8);
    }
    
    // 渲染战斗画面
    renderBattle() {
        if (!this.battle) return;
        
        const w = Renderer.width;
        const h = Renderer.height;
        const battle = this.battle;
        
        // 背景
        Renderer.drawRect(0, 0, w, h, '#1a1a2e');
        
        // 敌人区域
        const enemyAreaY = 60;
        const enemyCount = battle.enemyCount;
        const enemySpacing = w / (enemyCount + 1);
        
        battle.enemies.forEach((enemy, i) => {
            if (enemy.hp <= 0) return;
            
            const x = enemySpacing * (i + 1) - 20;
            const y = enemyAreaY;
            const isTarget = i === battle.selectedTarget;
            
            // 目标框
            if (isTarget) {
                Renderer.drawRect(x - 5, y - 5, 50, 60, '#f1c40f', false);
            }
            
            // 怪物
            Renderer.drawPixelEnemy(x, y, enemy.sprite, Math.floor(this.animationTime / 400));
            
            // 名字
            Renderer.drawTextCenter(enemy.name, x + 10, y + 50, '#ffffff', 8);
            
            // 血条
            Renderer.drawHealthBar(x - 5, y + 55, 40, enemy.hp, enemy.maxHp);
            
            // 等级
            Renderer.drawText(`Lv.${enemy.level}`, x + 5, y - 15, '#aaaaaa', 7);
        });
        
        // 玩家区域
        const playerAreaY = h - 200;
        
        // 玩家角色
        Renderer.drawPixelCharacter(w / 2 - 16, playerAreaY, this.player.classId, 'up', Math.floor(this.animationTime / 300));
        
        // 玩家状态
        Renderer.drawTextCenter(this.player.name, w / 2, playerAreaY + 50, '#ffffff', 10);
        Renderer.drawHealthBar(w / 2 - 50, playerAreaY + 65, 100, this.player.hp, this.player.maxHp);
        Renderer.drawManaBar(w / 2 - 50, playerAreaY + 75, 100, this.player.mp, this.player.maxMp);
        Renderer.drawText(`HP: ${this.player.hp}/${this.player.maxHp}`, w / 2 - 30, playerAreaY + 85, '#aaaaaa', 7);
        
        // 战斗日志
        if (battle.actionLog.length > 0) {
            const recentLogs = battle.actionLog.slice(-3);
            let logY = 100;
            recentLogs.forEach(log => {
                let text = '';
                let color = '#ffffff';
                
                if (log.type === 'player_attack') {
                    text = `对 ${log.target} 造成 ${log.damage} 伤害${log.crit ? ' (暴击!)' : ''}`;
                    color = '#e74c3c';
                } else if (log.type === 'skill_damage') {
                    text = `${log.skillName} 对 ${log.target} 造成 ${log.damage} 伤害${log.crit ? ' (暴击!)' : ''}`;
                    color = '#9b59b6';
                } else if (log.type === 'enemy_attack') {
                    text = `${log.target} 攻击你造成 ${log.damage} 伤害`;
                    color = '#e67e22';
                } else if (log.type === 'heal') {
                    text = `恢复了 ${log.amount} HP`;
                    color = '#2ecc71';
                } else if (log.type === 'buff') {
                    text = `获得 ${log.stat} +${Math.floor(log.value * 100)}%`;
                    color = '#3498db';
                } else if (log.type === 'dodge') {
                    text = `${log.target} 闪避了攻击！`;
                    color = '#f1c40f';
                } else if (log.type === 'system') {
                    text = log.message;
                    color = '#e74c3c';
                }
                
                Renderer.drawText(text, 20, logY, color, 8);
                logY += 15;
            });
        }
        
        // 渲染动画
        Renderer.drawParticles();
    }
}

// 初始化游戏
let game;

document.addEventListener('DOMContentLoaded', () => {
    game = new Game();
});
