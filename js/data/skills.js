// 技能数据
const SKILLS = {
    // 战士技能
    slash: {
        id: 'slash',
        name: '普通攻击',
        description: '基础的物理攻击',
        type: 'active',
        mpCost: 0,
        level: 0,
        effects: [{
            type: 'damage',
            valueType: 'attack',
            value: 1.0,
            target: 'enemy'
        }],
        cooldown: 0,
        animation: 'attack'
    },
    powerStrike: {
        id: 'powerStrike',
        name: '强力斩击',
        description: '凝聚力量的一击，造成150%伤害',
        type: 'active',
        mpCost: 10,
        level: 1,
        effects: [{
            type: 'damage',
            valueType: 'attack',
            value: 1.5,
            target: 'enemy'
        }],
        cooldown: 2,
        animation: 'power'
    },
    shieldBash: {
        id: 'shieldBash',
        name: '盾击',
        description: '用盾牌攻击敌人，有概率眩晕',
        type: 'active',
        mpCost: 15,
        level: 3,
        effects: [{
            type: 'damage',
            valueType: 'attack',
            value: 1.2,
            target: 'enemy'
        }, {
            type: 'stun',
            chance: 0.3,
            duration: 1,
            target: 'enemy'
        }],
        cooldown: 3,
        animation: 'shield'
    },
    battleCry: {
        id: 'battleCry',
        name: '战吼',
        description: '大声怒吼，提升自身攻击力',
        type: 'active',
        mpCost: 20,
        level: 5,
        effects: [{
            type: 'buff',
            stat: 'attack',
            value: 0.3,
            duration: 3,
            target: 'self'
        }],
        cooldown: 4,
        animation: 'buff'
    },
    heavySwing: {
        id: 'heavySwing',
        name: '重劈',
        description: '全力下劈，造成200%伤害',
        type: 'active',
        mpCost: 25,
        level: 8,
        effects: [{
            type: 'damage',
            valueType: 'attack',
            value: 2.0,
            target: 'enemy'
        }],
        cooldown: 3,
        animation: 'heavy'
    },
    ironBody: {
        id: 'ironBody',
        name: '铁壁',
        description: '进入防御姿态，提升防御力',
        type: 'active',
        mpCost: 15,
        level: 10,
        effects: [{
            type: 'buff',
            stat: 'defense',
            value: 0.5,
            duration: 3,
            target: 'self'
        }],
        cooldown: 5,
        animation: 'buff'
    },
    whirlwind: {
        id: 'whirlwind',
        name: '旋风斩',
        description: '旋转攻击所有敌人',
        type: 'active',
        mpCost: 30,
        level: 15,
        effects: [{
            type: 'damage',
            valueType: 'attack',
            value: 1.3,
            target: 'all_enemy'
        }],
        cooldown: 4,
        animation: 'whirlwind'
    },
    warMaster: {
        id: 'warMaster',
        name: '战神之力',
        description: '召唤战神之力，全属性提升',
        type: 'active',
        mpCost: 50,
        level: 20,
        effects: [{
            type: 'buff',
            stat: 'attack',
            value: 0.5,
            duration: 5,
            target: 'self'
        }, {
            type: 'buff',
            stat: 'crit',
            value: 20,
            duration: 5,
            target: 'self'
        }],
        cooldown: 8,
        animation: 'ultimate'
    },
    // 法师技能
    fireball: {
        id: 'fireball',
        name: '火球术',
        description: '发射一个火球攻击敌人',
        type: 'active',
        mpCost: 15,
        level: 1,
        effects: [{
            type: 'damage',
            valueType: 'magic',
            value: 1.5,
            target: 'enemy'
        }],
        cooldown: 2,
        animation: 'fire'
    },
    iceBolt: {
        id: 'iceBolt',
        name: '寒冰箭',
        description: '发射寒冰箭，造成伤害并减速',
        type: 'active',
        mpCost: 12,
        level: 2,
        effects: [{
            type: 'damage',
            valueType: 'magic',
            value: 1.2,
            target: 'enemy'
        }, {
            type: 'debuff',
            stat: 'speed',
            value: 0.2,
            duration: 2,
            target: 'enemy'
        }],
        cooldown: 2,
        animation: 'ice'
    },
    lightning: {
        id: 'lightning',
        name: '闪电链',
        description: '闪电在敌人间跳跃',
        type: 'active',
        mpCost: 25,
        level: 5,
        effects: [{
            type: 'damage',
            valueType: 'magic',
            value: 1.8,
            target: 'enemy'
        }],
        cooldown: 3,
        animation: 'lightning'
    },
    frostArmor: {
        id: 'frostArmor',
        name: '冰霜护甲',
        description: '为自身施加冰霜护甲',
        type: 'active',
        mpCost: 20,
        level: 7,
        effects: [{
            type: 'buff',
            stat: 'defense',
            value: 0.4,
            duration: 4,
            target: 'self'
        }],
        cooldown: 5,
        animation: 'buff'
    },
    meteor: {
        id: 'meteor',
        name: '流星火雨',
        description: '召唤陨石攻击所有敌人',
        type: 'active',
        mpCost: 45,
        level: 12,
        effects: [{
            type: 'damage',
            valueType: 'magic',
            value: 2.0,
            target: 'all_enemy'
        }],
        cooldown: 5,
        animation: 'meteor'
    },
    manaShield: {
        id: 'manaShield',
        name: '法力护盾',
        description: '用魔法值抵消伤害',
        type: 'active',
        mpCost: 30,
        level: 15,
        effects: [{
            type: 'shield',
            valueType: 'mp',
            value: 0.5,
            duration: 3,
            target: 'self'
        }],
        cooldown: 6,
        animation: 'shield'
    },
    chainLightning: {
        id: 'chainLightning',
        name: '连锁闪电',
        description: '闪电连续攻击多个敌人',
        type: 'active',
        mpCost: 35,
        level: 18,
        effects: [{
            type: 'damage',
            valueType: 'magic',
            value: 1.5,
            target: 'all_enemy'
        }],
        cooldown: 4,
        animation: 'lightning'
    },
    archmageWisdom: {
        id: 'archmageWisdom',
        name: '大法师智慧',
        description: '激活大法师的智慧，魔法伤害大幅提升',
        type: 'active',
        mpCost: 60,
        level: 20,
        effects: [{
            type: 'buff',
            stat: 'magic',
            value: 0.8,
            duration: 5,
            target: 'self'
        }],
        cooldown: 8,
        animation: 'ultimate'
    },
    // 侠客技能
    swiftStrike: {
        id: 'swiftStrike',
        name: '疾风剑',
        description: '快速出剑，连击两次',
        type: 'active',
        mpCost: 10,
        level: 1,
        effects: [{
            type: 'damage',
            valueType: 'attack',
            value: 0.8,
            target: 'enemy',
            times: 2
        }],
        cooldown: 2,
        animation: 'quick'
    },
    windStep: {
        id: 'windStep',
        name: '风步',
        description: '踏风而行，提升速度和闪避',
        type: 'active',
        mpCost: 15,
        level: 3,
        effects: [{
            type: 'buff',
            stat: 'speed',
            value: 0.3,
            duration: 3,
            target: 'self'
        }, {
            type: 'buff',
            stat: 'dodge',
            value: 0.2,
            duration: 3,
            target: 'self'
        }],
        cooldown: 4,
        animation: 'wind'
    },
    swordDance: {
        id: 'swordDance',
        name: '剑舞',
        description: '舞动长剑，连续攻击',
        type: 'active',
        mpCost: 20,
        level: 5,
        effects: [{
            type: 'damage',
            valueType: 'attack',
            value: 1.2,
            target: 'enemy',
            times: 3
        }],
        cooldown: 3,
        animation: 'dance'
    },
    shadowSlash: {
        id: 'shadowSlash',
        name: '影斩',
        description: '留下残影攻击，暴击率提高',
        type: 'active',
        mpCost: 25,
        level: 8,
        effects: [{
            type: 'damage',
            valueType: 'attack',
            value: 1.6,
            target: 'enemy'
        }, {
            type: 'buff',
            stat: 'crit',
            value: 15,
            duration: 2,
            target: 'self'
        }],
        cooldown: 3,
        animation: 'shadow'
    },
    qiBlast: {
        id: 'qiBlast',
        name: '气功波',
        description: '释放内力攻击远程敌人',
        type: 'active',
        mpCost: 20,
        level: 10,
        effects: [{
            type: 'damage',
            valueType: 'attack',
            value: 1.4,
            target: 'enemy'
        }],
        cooldown: 3,
        animation: 'energy'
    },
    bladeFury: {
        id: 'bladeFury',
        name: '刀光剑影',
        description: '刀剑乱舞，攻击全体敌人',
        type: 'active',
        mpCost: 35,
        level: 15,
        effects: [{
            type: 'damage',
            valueType: 'attack',
            value: 1.0,
            target: 'all_enemy',
            times: 2
        }],
        cooldown: 4,
        animation: 'fury'
    },
    thousandCuts: {
        id: 'thousandCuts',
        name: '千刃斩',
        description: '无数剑光斩向敌人',
        type: 'active',
        mpCost: 40,
        level: 18,
        effects: [{
            type: 'damage',
            valueType: 'attack',
            value: 2.2,
            target: 'enemy'
        }],
        cooldown: 5,
        animation: 'ultimate'
    },
    swordSaint: {
        id: 'swordSaint',
        name: '剑圣觉醒',
        description: '化身剑圣，所有属性提升',
        type: 'active',
        mpCost: 55,
        level: 20,
        effects: [{
            type: 'buff',
            stat: 'attack',
            value: 0.5,
            duration: 5,
            target: 'self'
        }, {
            type: 'buff',
            stat: 'crit',
            value: 25,
            duration: 5,
            target: 'self'
        }, {
            type: 'buff',
            stat: 'speed',
            value: 0.3,
            duration: 5,
            target: 'self'
        }],
        cooldown: 8,
        animation: 'ultimate'
    },
    // 修真技能
    spiritArrow: {
        id: 'spiritArrow',
        name: '灵箭术',
        description: '凝聚灵气发射箭矢',
        type: 'active',
        mpCost: 12,
        level: 1,
        effects: [{
            type: 'damage',
            valueType: 'magic',
            value: 1.3,
            target: 'enemy'
        }],
        cooldown: 2,
        animation: 'spirit'
    },
    healingWave: {
        id: 'healingWave',
        name: '治疗波',
        description: '释放治疗能量恢复生命',
        type: 'active',
        mpCost: 20,
        level: 3,
        effects: [{
            type: 'heal',
            valueType: 'maxHp',
            value: 0.3,
            target: 'self'
        }],
        cooldown: 3,
        animation: 'heal'
    },
    poisonCloud: {
        id: 'poisonCloud',
        name: '毒云术',
        description: '召唤毒云持续伤害敌人',
        type: 'active',
        mpCost: 25,
        level: 5,
        effects: [{
            type: 'dot',
            valueType: 'magic',
            value: 0.15,
            duration: 3,
            target: 'enemy'
        }],
        cooldown: 4,
        animation: 'poison'
    },
    spiritShield: {
        id: 'spiritShield',
        name: '灵力护盾',
        description: '凝聚灵力形成护盾',
        type: 'active',
        mpCost: 25,
        level: 8,
        effects: [{
            type: 'buff',
            stat: 'defense',
            value: 0.5,
            duration: 3,
            target: 'self'
        }],
        cooldown: 5,
        animation: 'shield'
    },
    fiveThunder: {
        id: 'fiveThunder',
        name: '五雷轰顶',
        description: '召唤五道天雷攻击',
        type: 'active',
        mpCost: 35,
        level: 12,
        effects: [{
            type: 'damage',
            valueType: 'magic',
            value: 1.8,
            target: 'enemy',
            times: 2
        }],
        cooldown: 4,
        animation: 'lightning'
    },
    lifeDrain: {
        id: 'lifeDrain',
        name: '生命汲取',
        description: '吸取敌人生命值',
        type: 'active',
        mpCost: 30,
        level: 15,
        effects: [{
            type: 'damage',
            valueType: 'magic',
            value: 1.5,
            target: 'enemy'
        }, {
            type: 'heal',
            valueType: 'damage',
            value: 0.5,
            target: 'self'
        }],
        cooldown: 4,
        animation: 'drain'
    },
    immortalsBlessing: {
        id: 'immortalsBlessing',
        name: '仙人祝福',
        description: '获得仙人的祝福',
        type: 'active',
        mpCost: 40,
        level: 18,
        effects: [{
            type: 'heal',
            valueType: 'maxHp',
            value: 0.5,
            target: 'self'
        }, {
            type: 'buff',
            stat: 'defense',
            value: 0.3,
            duration: 4,
            target: 'self'
        }],
        cooldown: 6,
        animation: 'ultimate'
    },
    transcendent: {
        id: 'transcendent',
        name: '飞升',
        description: '超脱凡尘，化为仙人',
        type: 'active',
        mpCost: 60,
        level: 20,
        effects: [{
            type: 'buff',
            stat: 'attack',
            value: 0.4,
            duration: 5,
            target: 'self'
        }, {
            type: 'buff',
            stat: 'magic',
            value: 0.6,
            duration: 5,
            target: 'self'
        }, {
            type: 'heal',
            valueType: 'maxHp',
            value: 0.3,
            target: 'self'
        }],
        cooldown: 8,
        animation: 'ultimate'
    }
};

// 被动技能
const PASSIVE_SKILLS = {
    warrior: {
        id: 'warrior_toughness',
        name: '战士体质',
        description: '生命值上限+10%',
        type: 'passive',
        effects: [{
            type: 'stat_mod',
            stat: 'maxHp',
            value: 0.1
        }]
    },
    mage: {
        id: 'mage_intelligence',
        name: '法师智慧',
        description: '魔法伤害+15%',
        type: 'passive',
        effects: [{
            type: 'stat_mod',
            stat: 'magicDamage',
            value: 0.15
        }]
    },
    xia: {
        id: 'xia_agility',
        name: '侠客身法',
        description: '速度+10%，闪避+5%',
        type: 'passive',
        effects: [{
            type: 'stat_mod',
            stat: 'speed',
            value: 0.1
        }, {
            type: 'stat_mod',
            stat: 'dodge',
            value: 0.05
        }]
    },
    cultivator: {
        id: 'cultivator_spirit',
        name: '修真灵气',
        description: '魔法值上限+15%，技能消耗-10%',
        type: 'passive',
        effects: [{
            type: 'stat_mod',
            stat: 'maxMp',
            value: 0.15
        }, {
            type: 'stat_mod',
            stat: 'mpCost',
            value: -0.1
        }]
    }
};

// 获取职业初始技能
function getClassSkills(classId) {
    const skills = ['slash']; // 所有职业都有普通攻击
    switch (classId) {
        case 'warrior':
        case 'knight':
        case 'berserker':
            skills.push('powerStrike', 'shieldBash', 'battleCry', 'heavySwing', 'ironBody', 'whirlwind', 'warMaster');
            break;
        case 'mage':
        case 'archmage':
        case 'summoner':
            skills.push('fireball', 'iceBolt', 'lightning', 'frostArmor', 'meteor', 'manaShield', 'chainLightning', 'archmageWisdom');
            break;
        case 'xia':
        case 'swordsman':
        case 'assassin':
            skills.push('swiftStrike', 'windStep', 'swordDance', 'shadowSlash', 'qiBlast', 'bladeFury', 'thousandCuts', 'swordSaint');
            break;
        case 'cultivator':
        case 'immortal':
        case 'warlock':
            skills.push('spiritArrow', 'healingWave', 'poisonCloud', 'spiritShield', 'fiveThunder', 'lifeDrain', 'immortalsBlessing', 'transcendent');
            break;
    }
    return skills;
}

if (typeof module !== 'undefined' && module.exports) {
    module.exports = { SKILLS, PASSIVE_SKILLS, getClassSkills };
}
