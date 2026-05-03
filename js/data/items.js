// 物品数据
const ITEMS = {
    // 消耗品
    hp_potion_small: {
        id: 'hp_potion_small',
        name: '小型生命药水',
        type: 'consumable',
        subtype: 'heal',
        description: '恢复50点生命值',
        value: 30,
        effect: { type: 'heal', target: 'self', value: 50 },
        stackable: true,
        maxStack: 99,
        color: '#e74c3c'
    },
    hp_potion_medium: {
        id: 'hp_potion_medium',
        name: '中型生命药水',
        type: 'consumable',
        subtype: 'heal',
        description: '恢复150点生命值',
        value: 80,
        effect: { type: 'heal', target: 'self', value: 150 },
        stackable: true,
        maxStack: 99,
        color: '#c0392b'
    },
    hp_potion_large: {
        id: 'hp_potion_large',
        name: '大型生命药水',
        type: 'consumable',
        subtype: 'heal',
        description: '恢复300点生命值',
        value: 200,
        effect: { type: 'heal', target: 'self', value: 300 },
        stackable: true,
        maxStack: 99,
        color: '#922b21'
    },
    mp_potion_small: {
        id: 'mp_potion_small',
        name: '小型魔法药水',
        type: 'consumable',
        subtype: 'mana',
        description: '恢复30点魔法值',
        value: 25,
        effect: { type: 'mana', target: 'self', value: 30 },
        stackable: true,
        maxStack: 99,
        color: '#3498db'
    },
    mp_potion_medium: {
        id: 'mp_potion_medium',
        name: '中型魔法药水',
        type: 'consumable',
        subtype: 'mana',
        description: '恢复100点魔法值',
        value: 70,
        effect: { type: 'mana', target: 'self', value: 100 },
        stackable: true,
        maxStack: 99,
        color: '#2980b9'
    },
    mp_potion_large: {
        id: 'mp_potion_large',
        name: '大型魔法药水',
        type: 'consumable',
        subtype: 'mana',
        description: '恢复200点魔法值',
        value: 180,
        effect: { type: 'mana', target: 'self', value: 200 },
        stackable: true,
        maxStack: 99,
        color: '#1f618d'
    },
    elixir: {
        id: 'elixir',
        name: '万能药水',
        type: 'consumable',
        subtype: 'both',
        description: '同时恢复30%生命值和魔法值',
        value: 500,
        effect: { type: 'both', target: 'self', value: 0.3 },
        stackable: true,
        maxStack: 10,
        color: '#9b59b6'
    },
    
    // 材料
    slime_gel: {
        id: 'slime_gel',
        name: '史莱姆凝胶',
        type: 'material',
        description: '史莱姆体内提取的凝胶，可用于制作药水',
        value: 5,
        stackable: true,
        maxStack: 999,
        color: '#a3e4d7'
    },
    boar_meat: {
        id: 'boar_meat',
        name: '野猪肉',
        type: 'material',
        description: '新鲜的野猪肉，可食用恢复生命',
        value: 8,
        stackable: true,
        maxStack: 99,
        color: '#f5b7b1'
    },
    goblin_ear: {
        id: 'goblin_ear',
        name: '哥布林耳朵',
        type: 'material',
        description: '证明你击败了哥布林',
        value: 10,
        stackable: true,
        maxStack: 99,
        color: '#82e0aa'
    },
    gold_coin: {
        id: 'gold_coin',
        name: '金币',
        type: 'currency',
        description: '游戏中的通用货币',
        value: 1,
        stackable: true,
        maxStack: 99999,
        color: '#f1c40f'
    },
    wolf_fur: {
        id: 'wolf_fur',
        name: '狼皮',
        type: 'material',
        description: '可用于制作皮甲的材料',
        value: 15,
        stackable: true,
        maxStack: 99,
        color: '#85929e'
    },
    wolf_tooth: {
        id: 'wolf_tooth',
        name: '狼牙',
        type: 'material',
        description: '锋利的狼牙，可用于制作项链',
        value: 20,
        stackable: true,
        maxStack: 99,
        color: '#ecf0f1'
    },
    bone: {
        id: 'bone',
        name: '骨头',
        type: 'material',
        description: '骷髅身上收集的骨头',
        value: 12,
        stackable: true,
        maxStack: 99,
        color: '#d5dbdb'
    },
    dragon_scale: {
        id: 'dragon_scale',
        name: '龙鳞',
        type: 'material',
        description: '极其珍贵的龙族材料',
        value: 100,
        stackable: true,
        maxStack: 99,
        color: '#e74c3c'
    },
    dragon_blood: {
        id: 'dragon_blood',
        name: '龙血',
        type: 'material',
        description: '蕴含强大力量的龙血',
        value: 200,
        stackable: true,
        maxStack: 20,
        color: '#c0392b'
    },
    
    // 装备模板（会随机生成属性）
    weapon_templates: {
        sword: { name: '剑', baseAttack: 10, level: 1 },
        axe: { name: '斧', baseAttack: 12, level: 1 },
        staff: { name: '法杖', baseAttack: 8, level: 1 },
        dagger: { name: '匕首', baseAttack: 7, level: 1 },
        bow: { name: '弓', baseAttack: 9, level: 1 }
    },
    armor_templates: {
        helmet: { name: '头盔', baseDefense: 5, level: 1 },
        chest: { name: '胸甲', baseDefense: 10, level: 1 },
        legs: { name: '护腿', baseDefense: 7, level: 1 },
        boots: { name: '鞋子', baseDefense: 4, level: 1 },
        shield: { name: '盾牌', baseDefense: 8, level: 1 }
    },
    accessory_templates: {
        necklace: { name: '项链', baseDefense: 2, level: 1 },
        ring: { name: '戒指', baseAttack: 3, level: 1 }
    }
};

// 装备品质
const EQUIPMENT_QUALITIES = {
    white: { name: '普通', color: '#ffffff', statMultiplier: 1.0, dropChance: 0.5 },
    green: { name: '优秀', color: '#2ecc71', statMultiplier: 1.2, dropChance: 0.25 },
    blue: { name: '精良', color: '#3498db', statMultiplier: 1.5, dropChance: 0.15 },
    purple: { name: '史诗', color: '#9b59b6', statMultiplier: 1.8, dropChance: 0.08 },
    orange: { name: '传说', color: '#e67e22', statMultiplier: 2.2, dropChance: 0.02 }
};

// 随机装备属性
const RANDOM_STATS = [
    { stat: 'hp', name: '生命', min: 10, max: 50 },
    { stat: 'mp', name: '魔法', min: 5, max: 30 },
    { stat: 'attack', name: '攻击', min: 3, max: 15 },
    { stat: 'defense', name: '防御', min: 2, max: 10 },
    { stat: 'speed', name: '速度', min: 1, max: 5 },
    { stat: 'crit', name: '暴击', min: 1, max: 3 }
];

// 生成随机装备
function generateEquipment(type, template, playerLevel) {
    const levelFactor = Math.max(1, playerLevel);
    const qualityRoll = Math.random();
    let quality;
    let cumChance = 0;
    for (const q in EQUIPMENT_QUALITIES) {
        cumChance += EQUIPMENT_QUALITIES[q].dropChance;
        if (qualityRoll < cumChance) {
            quality = q;
            break;
        }
    }
    if (!quality) quality = 'white';
    
    const qualityData = EQUIPMENT_QUALITIES[quality];
    const levelBonus = Math.floor(levelFactor / 5);
    
    let baseStats = {};
    if (type === 'weapon') {
        baseStats.attack = template.baseAttack + levelBonus * 3;
    } else if (type === 'armor' || type === 'shield') {
        baseStats.defense = template.baseDefense + levelBonus * 2;
    } else {
        baseStats.attack = template.baseAttack || 0;
        baseStats.defense = template.baseDefense || 0;
    }
    
    // 添加随机属性
    const randomStatCount = quality === 'white' ? 0 : 
                             quality === 'green' ? 1 : 
                             quality === 'blue' ? 2 : 
                             quality === 'purple' ? 3 : 4;
    
    const extraStats = {};
    for (let i = 0; i < randomStatCount; i++) {
        const randomStat = RANDOM_STATS[Math.floor(Math.random() * RANDOM_STATS.length)];
        const value = Math.floor((randomStat.min + Math.random() * (randomStat.max - randomStat.min)) * qualityData.statMultiplier * (1 + levelBonus * 0.2));
        if (extraStats[randomStat.stat]) {
            extraStats[randomStat.stat] += value;
        } else {
            extraStats[randomStat.stat] = value;
        }
    }
    
    // 合并属性
    for (const stat in extraStats) {
        baseStats[stat] = (baseStats[stat] || 0) + extraStats[stat];
    }
    
    const equipId = `${type}_${template.name}_${Date.now()}_${Math.random().toString(36).substr(2, 5)}`;
    
    return {
        id: equipId,
        type: type,
        template: template.name,
        name: `[${qualityData.name}]${template.name}`,
        quality: quality,
        level: playerLevel,
        baseStats: baseStats,
        enhanceLevel: 0,
        price: Math.floor((template.baseAttack || template.baseDefense) * 10 * (1 + levelBonus) * qualityData.statMultiplier)
    };
}

// 生成商店装备
function generateShopEquipment(type, shopLevel) {
    const templates = type === 'weapon' ? ITEMS.weapon_templates :
                      type === 'armor' ? ITEMS.armor_templates : ITEMS.accessory_templates;
    const templateKeys = Object.keys(templates);
    const template = templates[templateKeys[Math.floor(Math.random() * templateKeys.length)]];
    return generateEquipment(type, template, shopLevel);
}

if (typeof module !== 'undefined' && module.exports) {
    module.exports = { ITEMS, EQUIPMENT_QUALITIES, RANDOM_STATS, generateEquipment, generateShopEquipment };
}
