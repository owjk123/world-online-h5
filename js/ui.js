// UI管理系统
class UIManager {
    constructor(game) {
        this.game = game;
        this.currentScreen = 'title'; // title, create, game, battle, menu
        this.subScreen = null; // inventory, skills, quest, etc.
        this.buttons = [];
        this.selectedButton = 0;
        this.hoveredButton = -1;
        this.dialogQueue = [];
        this.isDialogActive = false;
        this.currentDialog = null;
        this.dialogIndex = 0;
        this.tooltip = null;
        this.notification = null;
        this.notificationTimer = 0;
        
        // 菜单按钮定义
        this.menuButtons = [
            { id: 'character', text: '角色', icon: '👤' },
            { id: 'inventory', text: '背包', icon: '🎒' },
            { id: 'skills', text: '技能', icon: '⚔️' },
            { id: 'quest', text: '任务', icon: '📜' },
            { id: 'map', text: '地图', icon: '🗺️' },
            { id: 'city', text: '城市', icon: '🏰' },
            { id: 'pet', text: '宠物', icon: '🐾' },
            { id: 'save', text: '存档', icon: '💾' }
        ];
        
        // 初始化按钮点击事件
        this.initEventListeners();
    }
    
    initEventListeners() {
        // 键盘控制
        document.addEventListener('keydown', (e) => this.handleKeyDown(e));
        document.addEventListener('keyup', (e) => this.handleKeyUp(e));
        
        // 鼠标点击
        document.addEventListener('click', (e) => this.handleClick(e));
        document.addEventListener('mousemove', (e) => this.handleMouseMove(e));
        
        // 触摸事件 - 使用 passive: false 来允许 preventDefault
        this.game.canvas.addEventListener('touchstart', (e) => this.handleCanvasTouchStart(e), { passive: false });
        this.game.canvas.addEventListener('touchend', (e) => this.handleCanvasTouchEnd(e), { passive: false });
        this.game.canvas.addEventListener('touchmove', (e) => this.handleCanvasTouchMove(e), { passive: false });
    }
    
    // Canvas触摸开始
    handleCanvasTouchStart(e) {
        e.preventDefault();
        if (e.touches.length > 0) {
            const rect = this.game.canvas.getBoundingClientRect();
            const x = e.touches[0].clientX - rect.left;
            const y = e.touches[0].clientY - rect.top;
            
            this.lastTouchX = x;
            this.lastTouchY = y;
            this.touchStartTime = Date.now();
            
            this.handleInput(x, y);
        }
    }
    
    // Canvas触摸结束
    handleCanvasTouchEnd(e) {
        e.preventDefault();
        // 触摸结束时不重复触发点击
    }
    
    // Canvas触摸移动 - 用于战斗中的目标选择
    handleCanvasTouchMove(e) {
        // 如果在战斗中，可以添加滑动选择目标的逻辑
    }
    
    handleKeyDown(e) {
        switch(this.currentScreen) {
            case 'title':
                this.handleTitleKey(e);
                break;
            case 'create':
                this.handleCreateKey(e);
                break;
            case 'game':
                this.handleGameKey(e);
                break;
            case 'battle':
                this.handleBattleKey(e);
                break;
            case 'menu':
                this.handleMenuKey(e);
                break;
        }
        
        // 空格/确认键继续对话
        if (this.isDialogActive && (e.key === ' ' || e.key === 'Enter')) {
            this.advanceDialog();
        }
    }
    
    handleKeyUp(e) {
        // 可以添加按键释放的处理
    }
    
    handleClick(e) {
        const rect = this.game.canvas.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        this.handleInput(x, y);
    }
    
    handleMouseMove(e) {
        const rect = this.game.canvas.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        // 检测悬停
        this.hoveredButton = -1;
        this.buttons.forEach((btn, index) => {
            if (x >= btn.x && x <= btn.x + btn.width &&
                y >= btn.y && y <= btn.y + btn.height) {
                this.hoveredButton = index;
            }
        });
    }
    
    handleInput(x, y) {
        // 检查按钮点击
        for (let i = 0; i < this.buttons.length; i++) {
            const btn = this.buttons[i];
            if (x >= btn.x && x <= btn.x + btn.width &&
                y >= btn.y && y <= btn.y + btn.height) {
                this.onButtonClick(btn);
                return;
            }
        }
    }
    
    onButtonClick(btn) {
        if (!btn.action) return;
        
        switch(btn.action) {
            case 'start':
                this.game.startNewGame();
                this.currentScreen = 'create';
                break;
            case 'load':
                if (this.game.loadGame()) {
                    this.currentScreen = 'game';
                } else {
                    this.showNotification('没有找到存档！');
                }
                break;
            case 'create_character':
                this.game.createCharacter();
                this.currentScreen = 'game';
                break;
            case 'select_class':
                this.game.selectedClass = btn.classId;
                this.render();
                break;
            case 'menu':
                this.currentScreen = 'menu';
                this.subScreen = btn.id;
                break;
            case 'close_menu':
                this.currentScreen = 'game';
                this.subScreen = null;
                break;
            case 'battle_attack':
                this.game.battle?.playerAttack();
                break;
            case 'battle_skill':
                this.game.battle?.useSkill(btn.skillId);
                break;
            case 'battle_item':
                this.game.useItem(btn.itemId);
                break;
            case 'battle_flee':
                this.game.attemptFlee();
                break;
            case 'battle_next':
                if (this.game.battle?.phase === 'victory') {
                    this.game.endBattle(true);
                } else if (this.game.battle?.phase === 'defeat') {
                    this.game.endBattle(false);
                }
                break;
            case 'talk':
                this.game.interactWithNPC(btn.npcId);
                break;
            case 'shop':
                this.game.openShop(btn.shopId);
                break;
            case 'buy':
                this.game.buyItem(btn.itemId, btn.price);
                break;
            case 'sell':
                this.game.sellItem(btn.itemId);
                break;
            case 'equip':
                this.game.equipItem(btn.itemId);
                break;
            case 'unequip':
                this.game.unequipItem(btn.slot);
                break;
            case 'use':
                this.game.useItem(btn.itemId);
                break;
            case 'upgrade_stat':
                this.game.allocateStat(btn.stat);
                break;
            case 'accept_quest':
                this.game.acceptQuest(btn.questId);
                break;
            case 'complete_quest':
                this.game.completeQuest(btn.questId);
                break;
            case 'dialog_next':
                this.advanceDialog();
                break;
            case 'save':
                this.game.saveGame();
                this.showNotification('游戏已保存！');
                break;
        }
    }
    
    handleTitleKey(e) {
        switch(e.key) {
            case 'ArrowUp':
                this.selectedButton = Math.max(0, this.selectedButton - 1);
                break;
            case 'ArrowDown':
                this.selectedButton = Math.min(1, this.selectedButton + 1);
                break;
            case 'Enter':
            case ' ':
                if (this.selectedButton === 0) {
                    this.game.startNewGame();
                    this.currentScreen = 'create';
                } else {
                    if (this.game.loadGame()) {
                        this.currentScreen = 'game';
                    } else {
                        this.showNotification('没有找到存档！');
                    }
                }
                break;
        }
    }
    
    handleCreateKey(e) {
        if (e.key === 'Enter') {
            this.game.createCharacter();
            this.currentScreen = 'game';
        }
    }
    
    handleGameKey(e) {
        switch(e.key) {
            case 'Escape':
            case 'i':
            case 'I':
                this.currentScreen = 'menu';
                this.subScreen = 'inventory';
                break;
            case 'ArrowUp':
            case 'w':
            case 'W':
                this.game.movePlayer(0, -1);
                break;
            case 'ArrowDown':
            case 's':
            case 'S':
                this.game.movePlayer(0, 1);
                break;
            case 'ArrowLeft':
            case 'a':
            case 'A':
                this.game.movePlayer(-1, 0);
                break;
            case 'ArrowRight':
            case 'd':
            case 'D':
                this.game.movePlayer(1, 0);
                break;
            case ' ':
                this.game.interact();
                break;
        }
    }
    
    handleBattleKey(e) {
        switch(e.key) {
            case 'ArrowLeft':
                if (this.game.battle) {
                    this.game.battle.selectedTarget = Math.max(0, this.game.battle.selectedTarget - 1);
                }
                break;
            case 'ArrowRight':
                if (this.game.battle) {
                    const maxTarget = this.game.battle.enemyCount - 1;
                    this.game.battle.selectedTarget = Math.min(maxTarget, this.game.battle.selectedTarget + 1);
                }
                break;
            case '1':
                this.game.battle?.playerAttack();
                break;
            case 'Escape':
                this.game.attemptFlee();
                break;
        }
    }
    
    handleMenuKey(e) {
        if (e.key === 'Escape' || e.key === 'i' || e.key === 'I') {
            this.currentScreen = 'game';
            this.subScreen = null;
        }
    }
    
    // 显示对话框
    showDialog(lines, callback) {
        this.dialogQueue = Array.isArray(lines) ? lines : [lines];
        this.dialogIndex = 0;
        this.currentDialog = {
            text: this.dialogQueue[0],
            callback: callback
        };
        this.isDialogActive = true;
    }
    
    advanceDialog() {
        this.dialogIndex++;
        if (this.dialogIndex < this.dialogQueue.length) {
            this.currentDialog.text = this.dialogQueue[this.dialogIndex];
        } else {
            this.isDialogActive = false;
            if (this.currentDialog?.callback) {
                this.currentDialog.callback();
            }
            this.currentDialog = null;
        }
    }
    
    // 显示通知
    showNotification(text, duration = 2000) {
        this.notification = text;
        this.notificationTimer = duration;
    }
    
    // 更新
    update(deltaTime) {
        if (this.notificationTimer > 0) {
            this.notificationTimer -= deltaTime;
            if (this.notificationTimer <= 0) {
                this.notification = null;
            }
        }
        
        if (this.game.battle) {
            this.game.battle.updateAnimations();
        }
    }
    
    // 渲染
    render() {
        this.buttons = [];
        Renderer.clear();
        
        switch(this.currentScreen) {
            case 'title':
                this.renderTitle();
                break;
            case 'create':
                this.renderCreate();
                break;
            case 'game':
                this.renderGame();
                break;
            case 'battle':
                this.renderBattle();
                break;
            case 'menu':
                this.renderMenu();
                break;
        }
        
        // 渲染对话框
        if (this.isDialogActive) {
            this.renderDialog();
        }
        
        // 渲染通知
        if (this.notification) {
            this.renderNotification();
        }
        
        // 渲染Tooltip
        if (this.tooltip) {
            this.renderTooltip();
        }
    }
    
    renderTitle() {
        const w = Renderer.width;
        const h = Renderer.height;
        
        // 背景
        Renderer.drawRect(0, 0, w, h, '#1a1a2e');
        
        // 标题
        Renderer.drawTextCenter('世界 Online', w / 2, h / 4, '#f1c40f', 24);
        Renderer.drawTextCenter('H5 像素风回合制RPG', w / 2, h / 4 + 30, '#ffffff', 12);
        
        // 菜单选项
        const options = ['开始游戏', '继续游戏'];
        options.forEach((opt, i) => {
            const y = h / 2 + i * 40;
            const selected = i === this.selectedButton;
            Renderer.drawButton(w / 2 - 80, y, 160, 32, opt, selected);
            this.buttons.push({
                x: w / 2 - 80,
                y: y,
                width: 160,
                height: 32,
                action: i === 0 ? 'start' : 'load'
            });
        });
        
        // 底部信息
        Renderer.drawTextCenter('方向键/WASD移动 | 空格键交互 | ESC打开菜单', w / 2, h - 30, '#888888', 8);
    }
    
    renderCreate() {
        const w = Renderer.width;
        const h = Renderer.height;
        
        Renderer.drawRect(0, 0, w, h, '#1a1a2e');
        
        // 标题
        Renderer.drawTextCenter('创建角色', w / 2, 30, '#f1c40f', 16);
        
        // 职业选择
        Renderer.drawText('选择职业:', 20, 70, '#ffffff', 10);
        
        const classes = Object.values(CLASSES);
        classes.forEach((cls, i) => {
            const x = 20 + (i % 2) * (w / 2 - 10);
            const y = 100 + Math.floor(i / 2) * 100;
            const selected = this.game.selectedClass === cls.id;
            
            Renderer.drawRect(x, y, w / 2 - 30, 90, selected ? '#2c3e50' : '#1a1a2e');
            Renderer.drawRect(x, y, w / 2 - 30, 90, selected ? '#3498db' : '#4a4a6a', false);
            
            // 职业名
            Renderer.drawText(cls.name, x + 10, y + 10, cls.color, 12);
            
            // 描述
            Renderer.drawText(cls.description.substring(0, 25), x + 10, y + 30, '#aaaaaa', 8);
            
            // 属性预览
            const stats = cls.baseStats;
            Renderer.drawText(`攻击:${stats.attack} 防御:${stats.defense} 血:${stats.hp}`, x + 10, y + 50, '#888888', 8);
            
            this.buttons.push({
                x: x,
                y: y,
                width: w / 2 - 30,
                height: 90,
                action: 'select_class',
                classId: cls.id
            });
        });
        
        // 确认按钮
        if (this.game.selectedClass) {
            const y = h - 80;
            Renderer.drawButton(w / 2 - 60, y, 120, 40, '创建角色', true);
            this.buttons.push({
                x: w / 2 - 60,
                y: y,
                width: 120,
                height: 40,
                action: 'create_character'
            });
        }
    }
    
    renderGame() {
        // 渲染游戏画面
        this.game.render();
        
        // 渲染底部菜单栏
        this.renderBottomMenu();
    }
    
    renderBottomMenu() {
        const w = Renderer.width;
        const h = Renderer.height;
        const menuHeight = 50;
        const btnWidth = w / this.menuButtons.length;
        
        Renderer.drawRect(0, h - menuHeight, w, menuHeight, '#1a1a2e');
        Renderer.drawRect(0, h - menuHeight, w, 2, '#4a4a6a');
        
        this.menuButtons.forEach((btn, i) => {
            const x = i * btnWidth;
            const y = h - menuHeight;
            
            Renderer.drawTextCenter(btn.icon, x + btnWidth / 2, y + 5, '#ffffff', 12);
            Renderer.drawTextCenter(btn.text, x + btnWidth / 2, y + 28, '#aaaaaa', 8);
            
            this.buttons.push({
                x: x,
                y: y,
                width: btnWidth,
                height: menuHeight,
                action: 'menu',
                id: btn.id
            });
        });
    }
    
    renderBattle() {
        this.game.renderBattle();
        
        const w = Renderer.width;
        const h = Renderer.height;
        const battle = this.game.battle;
        if (!battle) return;
        
        // 底部操作栏
        const actionBarHeight = 80;
        Renderer.drawRect(0, h - actionBarHeight, w, actionBarHeight, '#1a1a2e');
        
        if (battle.phase === 'player_turn' && !battle.isAnimating) {
            // 攻击按钮
            const attackBtnWidth = 60;
            Renderer.drawButton(10, h - actionBarHeight + 15, attackBtnWidth, 50, '攻击', false);
            this.buttons.push({
                x: 10,
                y: h - actionBarHeight + 15,
                width: attackBtnWidth,
                height: 50,
                action: 'battle_attack'
            });
            
            // 技能栏
            const skillBtnWidth = 50;
            const startX = 80;
            battle.skills?.forEach((skill, i) => {
                const x = startX + i * (skillBtnWidth + 5);
                if (x + skillBtnWidth > w - 80) return;
                
                const skillData = SKILLS[skill.id];
                const canUse = this.game.player.mp >= skillData.mpCost;
                
                Renderer.drawRect(x, h - actionBarHeight + 15, skillBtnWidth, 50, canUse ? '#2c3e50' : '#1a1a2e');
                Renderer.drawTextCenter(skillData.name.substring(0, 3), x + skillBtnWidth / 2, h - actionBarHeight + 25, canUse ? '#ffffff' : '#666666', 7);
                Renderer.drawTextCenter(`MP:${skillData.mpCost}`, x + skillBtnWidth / 2, h - actionBarHeight + 50, canUse ? '#3498db' : '#666666', 6);
                
                this.buttons.push({
                    x: x,
                    y: h - actionBarHeight + 15,
                    width: skillBtnWidth,
                    height: 50,
                    action: 'battle_skill',
                    skillId: skill.id
                });
            });
            
            // 物品按钮
            const itemBtnX = w - 70;
            Renderer.drawButton(itemBtnX, h - actionBarHeight + 15, 60, 50, '物品', false);
            this.buttons.push({
                x: itemBtnX,
                y: h - actionBarHeight + 15,
                width: 60,
                height: 50,
                action: 'menu',
                id: 'inventory'
            });
        }
        
        // 逃跑按钮
        if (battle.phase === 'player_turn' && !battle.isAnimating) {
            Renderer.drawButton(w - 60, 60, 50, 30, '逃跑', false);
            this.buttons.push({
                x: w - 60,
                y: 60,
                width: 50,
                height: 30,
                action: 'battle_flee'
            });
        }
        
        // 战斗结果
        if (battle.phase === 'victory' || battle.phase === 'defeat') {
            const text = battle.phase === 'victory' ? '胜利!' : '失败...';
            const color = battle.phase === 'victory' ? '#f1c40f' : '#e74c3c';
            
            Renderer.drawRect(w / 2 - 80, h / 2 - 40, 160, 80, '#1a1a2e');
            Renderer.drawRect(w / 2 - 80, h / 2 - 40, 160, 80, '#4a4a6a', false);
            
            Renderer.drawTextCenter(text, w / 2, h / 2 - 20, color, 20);
            
            if (battle.phase === 'victory' && battle.rewards) {
                Renderer.drawTextCenter(`经验:+${battle.rewards.exp} 金币:+${battle.rewards.gold}`, w / 2, h / 2 + 10, '#ffffff', 8);
            }
            
            Renderer.drawButton(w / 2 - 40, h / 2 + 25, 80, 25, '继续', true);
            this.buttons.push({
                x: w / 2 - 40,
                y: h / 2 + 25,
                width: 80,
                height: 25,
                action: 'battle_next'
            });
        }
        
        // 操作提示
        if (battle.phase === 'player_turn' && !battle.isAnimating) {
            Renderer.drawText('←→选择目标 | 1攻击 | ESC逃跑', w / 2, 10, '#888888', 8);
        }
    }
    
    renderMenu() {
        // 半透明背景
        Renderer.drawRect(0, 0, Renderer.width, Renderer.height, 'rgba(0,0,0,0.7)');
        
        // 渲染各个子菜单
        switch(this.subScreen) {
            case 'character':
                this.renderCharacterMenu();
                break;
            case 'inventory':
                this.renderInventoryMenu();
                break;
            case 'skills':
                this.renderSkillsMenu();
                break;
            case 'quest':
                this.renderQuestMenu();
                break;
            case 'map':
                this.renderMapMenu();
                break;
            case 'city':
                this.renderCityMenu();
                break;
            case 'pet':
                this.renderPetMenu();
                break;
        }
        
        // 返回按钮
        Renderer.drawButton(Renderer.width - 70, 10, 60, 25, '返回', false);
        this.buttons.push({
            x: Renderer.width - 70,
            y: 10,
            width: 60,
            height: 25,
            action: 'close_menu'
        });
    }
    
    renderCharacterMenu() {
        const player = this.game.player;
        const w = Renderer.width;
        const h = Renderer.height;
        
        // 标题
        Renderer.drawText('角色信息', 20, 50, '#f1c40f', 14);
        
        // 基本信息
        Renderer.drawText(`名字: ${player.name}`, 20, 80, '#ffffff', 10);
        Renderer.drawText(`等级: ${player.level}`, 20, 100, '#ffffff', 10);
        Renderer.drawText(`职业: ${CLASSES[player.classId]?.name || player.classId}`, 20, 120, '#ffffff', 10);
        Renderer.drawText(`金币: ${player.gold}`, 20, 140, '#f1c40f', 10);
        
        // 属性
        Renderer.drawText('属性', 20, 170, '#f1c40f', 12);
        const stats = player.getTotalStats();
        Renderer.drawText(`攻击: ${Math.floor(stats.attack)}`, 20, 195, '#e74c3c', 9);
        Renderer.drawText(`防御: ${Math.floor(stats.defense)}`, 20, 210, '#3498db', 9);
        Renderer.drawText(`速度: ${Math.floor(stats.speed)}`, 20, 225, '#2ecc71', 9);
        Renderer.drawText(`暴击: ${stats.crit.toFixed(1)}%`, 120, 195, '#f1c40f', 9);
        Renderer.drawText(`闪避: ${stats.dodge.toFixed(1)}%`, 120, 210, '#9b59b6', 9);
        
        // 可分配点数
        if (player.statPoints > 0) {
            Renderer.drawText(`可分配点数: ${player.statPoints}`, 20, 250, '#e67e22', 10);
            
            const stats_to_allocate = ['hp', 'mp', 'attack', 'defense', 'speed', 'crit'];
            stats_to_allocate.forEach((stat, i) => {
                const x = 20 + (i % 3) * 80;
                const y = 275 + Math.floor(i / 3) * 25;
                const statName = { hp: '生命', mp: '魔法', attack: '攻击', defense: '防御', speed: '速度', crit: '暴击' };
                
                Renderer.drawButton(x, y, 70, 20, `+${statName[stat]}`, false);
                this.buttons.push({
                    x: x,
                    y: y,
                    width: 70,
                    height: 20,
                    action: 'upgrade_stat',
                    stat: stat
                });
            });
        }
        
        // 转职选项
        if (player.level >= 15 && CLASS_EVOLUTIONS[player.classId]) {
            Renderer.drawText('转职:', 20, 340, '#f1c40f', 10);
            CLASS_EVOLUTIONS[player.classId].forEach((evoId, i) => {
                const evo = EVOLVED_CLASSES[evoId];
                if (evo) {
                    const x = 20 + i * 90;
                    Renderer.drawButton(x, 360, 80, 25, evo.name, false);
                    this.buttons.push({
                        x: x,
                        y: 360,
                        width: 80,
                        height: 25,
                        action: 'menu',
                        id: 'evolve_' + evoId
                    });
                }
            });
        }
        
        // 装备概览
        Renderer.drawText('装备', w / 2, 80, '#f1c40f', 12);
        let equipY = 105;
        for (const slot in player.equipment) {
            const equip = player.equipment[slot];
            const slotName = { weapon: '武器', helmet: '头盔', chest: '胸甲', legs: '护腿', boots: '鞋子', shield: '盾牌', necklace: '项链', ring: '戒指' };
            const eqText = equip ? equip.name : `[${slotName[slot]}]`;
            Renderer.drawText(`${slotName[slot]}: ${eqText}`, w / 2, equipY, equip ? '#2ecc71' : '#666666', 9);
            equipY += 18;
        }
        
        // 战斗力
        Renderer.drawText(`战斗力: ${player.getPower()}`, w / 2, equipY + 20, '#e67e22', 12);
    }
    
    renderInventoryMenu() {
        const player = this.game.player;
        const w = Renderer.width;
        const h = Renderer.height;
        
        Renderer.drawText('背包', 20, 50, '#f1c40f', 14);
        Renderer.drawText(`容量: ${player.inventory.length}/${player.maxInventorySize}`, w - 120, 50, '#888888', 8);
        
        // 物品列表
        const itemsPerRow = 5;
        const itemSize = 50;
        const startX = 20;
        const startY = 80;
        
        player.inventory.forEach((item, i) => {
            const x = startX + (i % itemsPerRow) * (itemSize + 5);
            const y = startY + Math.floor(i / itemsPerRow) * (itemSize + 5);
            
            if (y + itemSize > h - 100) return;
            
            // 物品背景
            const color = ITEMS[item.id]?.color || '#888888';
            Renderer.drawRect(x, y, itemSize, itemSize, '#2c2c2c');
            Renderer.drawRect(x, y, itemSize, itemSize, color, false);
            
            // 物品名称
            Renderer.drawText(item.name.substring(0, 6), x + 2, y + itemSize - 15, '#ffffff', 6);
            
            // 数量
            if (item.amount > 1) {
                Renderer.drawText(`x${item.amount}`, x + itemSize - 25, y + 2, '#f1c40f', 6);
            }
            
            // 按钮
            this.buttons.push({
                x: x,
                y: y,
                width: itemSize,
                height: itemSize,
                action: item.type === 'consumable' ? 'use' : 'equip',
                itemId: item.id,
                item: item
            });
        });
        
        // 金币
        Renderer.drawText(`💰 ${player.gold}`, w / 2, h - 60, '#f1c40f', 12);
    }
    
    renderSkillsMenu() {
        const player = this.game.player;
        const w = Renderer.width;
        const h = Renderer.height;
        
        Renderer.drawText('技能', 20, 50, '#f1c40f', 14);
        Renderer.drawText(`技能点: ${player.skillPoints}`, w - 100, 50, '#e67e22', 10);
        
        let y = 80;
        player.skills.forEach((skillRef, i) => {
            const skill = SKILLS[skillRef.id];
            if (!skill) return;
            
            Renderer.drawText(`${skill.name}`, 20, y, '#ffffff', 10);
            Renderer.drawText(`MP: ${skill.mpCost} | ${skill.description}`, 20, y + 15, '#888888', 8);
            
            y += 35;
            if (y > h - 100) return;
        });
    }
    
    renderQuestMenu() {
        const player = this.game.player;
        const w = Renderer.width;
        const h = Renderer.height;
        
        Renderer.drawText('任务', 20, 50, '#f1c40f', 14);
        
        let y = 80;
        
        // 进行中的任务
        Renderer.drawText('进行中:', 20, y, '#3498db', 10);
        y += 25;
        
        player.quests.accepted.forEach(questId => {
            const quest = QUESTS[questId];
            if (!quest) return;
            
            Renderer.drawText(`[${quest.type === 'main' ? '主线' : '日常'}] ${quest.name}`, 20, y, '#ffffff', 10);
            
            // 进度
            quest.objectives.forEach(obj => {
                const progress = typeof obj.current === 'number' ? `${obj.current}/${obj.count}` : '0/1';
                Renderer.drawText(`  - ${progress}`, 30, y + 15, '#aaaaaa', 8);
            });
            
            y += 40;
            if (y > h - 100) return;
        });
        
        // 可接任务
        const available = getAvailableQuests(player);
        if (available.length > 0) {
            Renderer.drawText('可接任务:', 20, y + 10, '#2ecc71', 10);
            y += 35;
            
            available.slice(0, 3).forEach(quest => {
                Renderer.drawText(`[${quest.type === 'main' ? '主线' : '日常'}] ${quest.name}`, 20, y, '#ffffff', 9);
                
                Renderer.drawButton(w - 100, y - 3, 60, 20, '接受', false);
                this.buttons.push({
                    x: w - 100,
                    y: y - 3,
                    width: 60,
                    height: 20,
                    action: 'accept_quest',
                    questId: quest.id
                });
                
                y += 25;
                if (y > h - 100) return;
            });
        }
    }
    
    renderMapMenu() {
        const w = Renderer.width;
        const h = Renderer.height;
        
        Renderer.drawText('地图', 20, 50, '#f1c40f', 14);
        
        const maps = Object.values(MAPS);
        maps.forEach((map, i) => {
            const x = 20 + (i % 2) * (w / 2 - 10);
            const y = 80 + Math.floor(i / 2) * 80;
            
            const isCurrent = map.id === this.game.player.mapId;
            const canAccess = this.game.player.level >= map.levelRange[0] - 2;
            
            Renderer.drawRect(x, y, w / 2 - 30, 70, isCurrent ? '#3498db' : (canAccess ? '#2c3e50' : '#1a1a2e'));
            Renderer.drawText(map.name, x + 10, y + 10, '#ffffff', 10);
            Renderer.drawText(`等级: ${map.levelRange[0]}-${map.levelRange[1]}`, x + 10, y + 30, '#888888', 8);
            Renderer.drawText(map.description.substring(0, 30), x + 10, y + 50, '#666666', 7);
        });
    }
    
    renderCityMenu() {
        const player = this.game.player;
        const w = Renderer.width;
        const h = Renderer.height;
        
        if (player.level < 15) {
            Renderer.drawTextCenter('城市功能需要15级解锁', w / 2, h / 2, '#888888', 12);
            return;
        }
        
        Renderer.drawText('我的城市', 20, 50, '#f1c40f', 14);
        Renderer.drawText(`城市等级: ${player.cityLevel}`, 20, 80, '#ffffff', 10);
        Renderer.drawText('功能开发中...', w / 2, h / 2, '#888888', 12);
    }
    
    renderPetMenu() {
        const player = this.game.player;
        const w = Renderer.width;
        const h = Renderer.height;
        
        Renderer.drawText('宠物', 20, 50, '#f1c40f', 14);
        
        if (player.pets.length === 0) {
            Renderer.drawTextCenter('还没有宠物，去野外捕捉吧！', w / 2, h / 2, '#888888', 10);
        } else {
            let y = 80;
            player.pets.forEach(pet => {
                Renderer.drawText(`${pet.name} Lv.${pet.level}`, 20, y, '#ffffff', 10);
                y += 30;
            });
        }
    }
    
    renderDialog() {
        if (!this.currentDialog) return;
        
        const w = Renderer.width;
        const h = Renderer.height;
        const boxHeight = 100;
        const boxY = h - boxHeight - 60;
        
        Renderer.drawDialogBox(10, boxY, w - 20, boxHeight, '');
        Renderer.drawText(this.currentDialog.text, 25, boxY + 20, '#ffffff', 10);
        Renderer.drawText('点击继续...', w - 80, boxY + boxHeight - 20, '#888888', 8);
        
        this.buttons.push({
            x: 10,
            y: boxY,
            width: w - 20,
            height: boxHeight,
            action: 'dialog_next'
        });
    }
    
    renderNotification() {
        const w = Renderer.width;
        const alpha = Math.min(1, this.notificationTimer / 500);
        
        Renderer.ctx.globalAlpha = alpha;
        Renderer.drawTextCenter(this.notification, w / 2, 60, '#f1c40f', 12);
        Renderer.ctx.globalAlpha = 1;
    }
    
    renderTooltip() {
        if (!this.tooltip) return;
        
        const { x, y, text, title } = this.tooltip;
        
        Renderer.drawRect(x, y, 150, title ? 50 : 30, '#1a1a2e');
        Renderer.drawRect(x, y, 150, title ? 50 : 30, '#4a4a6a', false);
        
        if (title) {
            Renderer.drawText(title, x + 5, y + 5, '#f1c40f', 8);
            Renderer.drawText(text, x + 5, y + 20, '#ffffff', 7);
        } else {
            Renderer.drawText(text, x + 5, y + 8, '#ffffff', 8);
        }
    }
}

if (typeof module !== 'undefined' && module.exports) {
    module.exports = UIManager;
}
