// 角色系统
class Player {
    constructor(name, classId) {
        this.id = Utils.generateId();
        this.name = name;
        this.classId = classId;
        this.level = 1;
        this.exp = 0;
        this.expToNext = Utils.expForLevel(2);
        
        // 属性点
        this.statPoints = 0;
        
        // 位置
        this.mapId = 'newbie_village';
        this.x = 10;
        this.y = 8;
        
        // 装备
        this.equipment = {
            weapon: null,
            helmet: null,
            chest: null,
            legs: null,
            boots: null,
            shield: null,
            necklace: null,
            ring: null
        };
        
        // 背包
        this.inventory = [];
        this.maxInventorySize = 30;
        
        // 金币
        this.gold = 100;
        
        // 技能
        this.skills = [];
        this.skillPoints = 0;
        
        // 宠物
        this.pets = [];
        this.activePet = null;
        
        // 任务
        this.quests = {
            accepted: [],
            completed: [],
            dailyCompleted: {}
        };
        
        // 城市
        this.city = null;
        this.cityLevel = 0;
        
        // 统计数据
        this.stats = {
            kills: 0,
            deaths: 0,
            damageDealt: 0,
            damageTaken: 0,
            goldEarned: 0,
            playTime: 0
        };
        
        // 初始化职业属性
        this.initClass();
    }
    
    // 初始化职业
    initClass() {
        const classData = CLASSES[this.classId] || CLASSES.warrior;
        
        this.maxHp = classData.baseStats.hp;
        this.maxMp = classData.baseStats.mp;
        this.hp = this.maxHp;
        this.mp = this.maxMp;
        
        this.baseStats = {
            attack: classData.baseStats.attack,
            defense: classData.baseStats.defense,
            speed: classData.baseStats.speed,
            crit: classData.baseStats.crit,
            dodge: 5
        };
        
        // 初始化技能
        this.skills = getClassSkills(this.classId).map(skillId => ({
            id: skillId,
            level: 1,
            cooldown: 0
        }));
    }
    
    // 获取总属性
    getTotalStats() {
        const stats = { ...this.baseStats };
        
        // 加上装备属性
        for (const slot in this.equipment) {
            const equip = this.equipment[slot];
            if (equip && equip.baseStats) {
                for (const stat in equip.baseStats) {
                    stats[stat] = (stats[stat] || 0) + equip.baseStats[stat];
                }
            }
        }
        
        // 加成
        stats.attack *= (1 + this.level * 0.01);
        stats.defense *= (1 + this.level * 0.01);
        
        return stats;
    }
    
    // 获取攻击属性
    get attack() {
        return this.getTotalStats().attack;
    }
    
    // 获取防御属性
    get defense() {
        return this.getTotalStats().defense;
    }
    
    // 获取速度属性
    get speed() {
        return this.getTotalStats().speed;
    }
    
    // 获取暴击属性
    get crit() {
        return this.getTotalStats().crit;
    }
    
    // 获取闪避属性
    get dodge() {
        return this.getTotalStats().dodge;
    }
    
    // 获得经验
    gainExp(amount) {
        this.exp += amount;
        let leveledUp = false;
        
        while (this.exp >= this.expToNext && this.level < 50) {
            this.exp -= this.expToNext;
            this.levelUp();
            leveledUp = true;
        }
        
        return leveledUp;
    }
    
    // 升级
    levelUp() {
        this.level++;
        this.expToNext = Utils.expForLevel(this.level + 1);
        
        // 增加属性
        const classData = CLASSES[this.classId] || CLASSES.warrior;
        const growth = classData.growthStats;
        
        this.maxHp += growth.hp;
        this.maxMp += growth.mp;
        this.baseStats.attack += growth.attack;
        this.baseStats.defense += growth.defense;
        this.baseStats.speed += growth.speed;
        this.baseStats.crit += growth.crit;
        
        // 恢复满血蓝
        this.hp = this.maxHp;
        this.mp = this.maxMp;
        
        // 获得属性点
        this.statPoints += 3;
        this.skillPoints += 1;
        
        return true;
    }
    
    // 分配属性点
    allocateStat(stat, points = 1) {
        if (this.statPoints < points) return false;
        
        const statName = {
            hp: 'maxHp',
            mp: 'maxMp',
            attack: 'attack',
            defense: 'defense',
            speed: 'speed',
            crit: 'crit'
        }[stat];
        
        if (!statName) return false;
        
        this[statName] = (this[statName] || 0) + points * 5;
        this.statPoints -= points;
        
        return true;
    }
    
    // 改变职业
    changeClass(newClassId) {
        if (!CLASSES[newClassId] && !EVOLVED_CLASSES[newClassId]) {
            return false;
        }
        
        const oldClass = this.classId;
        this.classId = newClassId;
        
        // 重新计算属性（保留部分成长）
        const levelBonus = this.level;
        this.initClass();
        
        // 恢复一定比例的属性
        this.maxHp = Math.floor(this.maxHp * (1 + levelBonus * 0.02));
        this.maxMp = Math.floor(this.maxMp * (1 + levelBonus * 0.02));
        this.baseStats.attack = Math.floor(this.baseStats.attack * (1 + levelBonus * 0.02));
        this.baseStats.defense = Math.floor(this.baseStats.defense * (1 + levelBonus * 0.02));
        
        this.hp = this.maxHp;
        this.mp = this.maxMp;
        
        // 更新技能
        this.skills = getClassSkills(newClassId).map(skillId => ({
            id: skillId,
            level: 1,
            cooldown: 0
        }));
        
        return true;
    }
    
    // 转职
    evolveClass(evolutionId) {
        if (!EVOLVED_CLASSES[evolutionId]) return false;
        if (!CLASS_EVOLUTIONS[this.classId]?.includes(evolutionId)) return false;
        if (this.level < 15) return false;
        
        return this.changeClass(evolutionId);
    }
    
    // 穿戴装备
    equipItem(item) {
        if (!item || !item.type) return null;
        
        const slot = this.getEquipSlot(item.type);
        if (!slot) return null;
        
        const oldEquip = this.equipment[slot];
        this.equipment[slot] = item;
        
        // 从背包移除
        this.removeFromInventory(item.id);
        
        // 放回旧装备
        if (oldEquip) {
            this.addToInventory(oldEquip);
        }
        
        return oldEquip;
    }
    
    // 卸下装备
    unequipItem(slot) {
        const item = this.equipment[slot];
        if (!item) return null;
        
        if (this.inventory.length >= this.maxInventorySize) {
            return null; // 背包满了
        }
        
        this.equipment[slot] = null;
        this.addToInventory(item);
        
        return item;
    }
    
    // 获取装备槽位
    getEquipSlot(itemType) {
        const slotMap = {
            weapon: 'weapon',
            sword: 'weapon', axe: 'weapon', staff: 'weapon', dagger: 'weapon', bow: 'weapon',
            helmet: 'helmet',
            chest: 'chest',
            legs: 'legs',
            boots: 'boots',
            shield: 'shield',
            necklace: 'necklace',
            ring: 'ring'
        };
        return slotMap[itemType] || null;
    }
    
    // 添加到背包
    addToInventory(item) {
        if (item.stackable) {
            const existing = this.inventory.find(i => i.id === item.id || (i.template === item.template && i.quality === item.quality));
            if (existing) {
                existing.amount = Math.min(existing.amount + (item.amount || 1), item.maxStack || 99);
                return true;
            }
        }
        
        if (this.inventory.length >= this.maxInventorySize) {
            return false;
        }
        
        this.inventory.push({ ...item, amount: item.amount || 1 });
        return true;
    }
    
    // 从背包移除
    removeFromInventory(itemId, amount = 1) {
        const index = this.inventory.findIndex(i => i.id === itemId);
        if (index === -1) return null;
        
        const item = this.inventory[index];
        if (item.amount > amount) {
            item.amount -= amount;
        } else {
            this.inventory.splice(index, 1);
        }
        
        return item;
    }
    
    // 使用物品
    useItem(item) {
        if (!item || item.type !== 'consumable') return false;
        
        const effect = item.effect;
        switch (effect.type) {
            case 'heal':
                this.hp = Math.min(this.maxHp, this.hp + effect.value);
                break;
            case 'mana':
                this.mp = Math.min(this.maxMp, this.mp + effect.value);
                break;
            case 'both':
                this.hp = Math.min(this.maxHp, this.hp + Math.floor(this.maxHp * effect.value));
                this.mp = Math.min(this.maxMp, this.mp + Math.floor(this.maxMp * effect.value));
                break;
        }
        
        this.removeFromInventory(item.id);
        return true;
    }
    
    // 添加金币
    addGold(amount) {
        this.gold += amount;
        this.stats.goldEarned += amount;
    }
    
    // 消耗金币
    spendGold(amount) {
        if (this.gold < amount) return false;
        this.gold -= amount;
        return true;
    }
    
    // 移动
    moveTo(mapId, x, y) {
        this.mapId = mapId;
        this.x = x;
        this.y = y;
    }
    
    // 获取战斗力评估
    getPower() {
        const stats = this.getTotalStats();
        return Math.floor(
            stats.attack * 2 +
            stats.defense * 1.5 +
            this.maxHp * 0.5 +
            this.maxMp * 0.3 +
            stats.crit * 3
        );
    }
    
    // 序列化
    serialize() {
        return {
            id: this.id,
            name: this.name,
            classId: this.classId,
            level: this.level,
            exp: this.exp,
            expToNext: this.expToNext,
            statPoints: this.statPoints,
            mapId: this.mapId,
            x: this.x,
            y: this.y,
            maxHp: this.maxHp,
            maxMp: this.maxMp,
            hp: this.hp,
            mp: this.mp,
            baseStats: this.baseStats,
            equipment: this.equipment,
            inventory: this.inventory,
            gold: this.gold,
            skills: this.skills,
            skillPoints: this.skillPoints,
            pets: this.pets,
            activePet: this.activePet,
            quests: this.quests,
            city: this.city,
            cityLevel: this.cityLevel,
            stats: this.stats
        };
    }
    
    // 反序列化
    static deserialize(data) {
        const player = new Player(data.name, data.classId);
        Object.assign(player, data);
        return player;
    }
}

if (typeof module !== 'undefined' && module.exports) {
    module.exports = Player;
}
