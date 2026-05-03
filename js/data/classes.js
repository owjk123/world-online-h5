// 职业数据
const CLASSES = {
    warrior: {
        id: 'warrior',
        name: '战士',
        description: '西方世界的战士，以强大的力量和坚韧的防御著称',
        faction: 'western',
        baseStats: {
            hp: 120,
            mp: 30,
            attack: 15,
            defense: 12,
            speed: 8,
            crit: 5
        },
        growthStats: {
            hp: 12,
            mp: 3,
            attack: 2.5,
            defense: 2,
            speed: 1,
            crit: 0.5
        },
        color: '#e74c3c'
    },
    mage: {
        id: 'mage',
        name: '法师',
        description: '西方世界的法师，掌控元素之力，输出惊人',
        faction: 'western',
        baseStats: {
            hp: 80,
            mp: 100,
            attack: 8,
            defense: 5,
            speed: 10,
            crit: 8
        },
        growthStats: {
            hp: 8,
            mp: 12,
            attack: 1.5,
            defense: 0.8,
            speed: 1.2,
            crit: 0.8
        },
        color: '#9b59b6'
    },
    xia: {
        id: 'xia',
        name: '侠客',
        description: '东方世界的侠客，身法敏捷，剑法凌厉',
        faction: 'eastern',
        baseStats: {
            hp: 100,
            mp: 50,
            attack: 12,
            defense: 8,
            speed: 15,
            crit: 12
        },
        growthStats: {
            hp: 10,
            mp: 5,
            attack: 2,
            defense: 1.2,
            speed: 2,
            crit: 1.2
        },
        color: '#27ae60'
    },
    cultivator: {
        id: 'cultivator',
        name: '修真',
        description: '东方世界的修真者，修炼法术，追求长生',
        faction: 'eastern',
        baseStats: {
            hp: 90,
            mp: 80,
            attack: 10,
            defense: 6,
            speed: 12,
            crit: 10
        },
        growthStats: {
            hp: 9,
            mp: 10,
            attack: 1.8,
            defense: 1,
            speed: 1.5,
            crit: 1
        },
        color: '#3498db'
    }
};

// 职业转职路径
const CLASS_EVOLUTIONS = {
    warrior: ['knight', 'berserker'],
    mage: ['archmage', 'summoner'],
    xia: ['swordsman', 'assassin'],
    cultivator: ['immortal', 'warlock']
};

// 转职后的职业数据
const EVOLVED_CLASSES = {
    knight: {
        id: 'knight',
        name: '圣骑士',
        parent: 'warrior',
        description: '战士的进阶职业，攻防兼备',
        baseStats: {
            hp: 150,
            mp: 40,
            attack: 20,
            defense: 18,
            speed: 10,
            crit: 6
        },
        growthStats: {
            hp: 15,
            mp: 4,
            attack: 3,
            defense: 2.5,
            speed: 1.2,
            crit: 0.6
        },
        color: '#f1c40f'
    },
    berserker: {
        id: 'berserker',
        name: '狂战士',
        parent: 'warrior',
        description: '战士的进阶职业，极限输出',
        baseStats: {
            hp: 140,
            mp: 25,
            attack: 25,
            defense: 10,
            speed: 12,
            crit: 10
        },
        growthStats: {
            hp: 14,
            mp: 2.5,
            attack: 3.5,
            defense: 1.2,
            speed: 1.5,
            crit: 1.2
        },
        color: '#c0392b'
    },
    archmage: {
        id: 'archmage',
        name: '大法师',
        parent: 'mage',
        description: '法师的进阶职业，元素大师',
        baseStats: {
            hp: 100,
            mp: 130,
            attack: 12,
            defense: 7,
            speed: 12,
            crit: 10
        },
        growthStats: {
            hp: 10,
            mp: 15,
            attack: 2,
            defense: 1,
            speed: 1.5,
            crit: 1
        },
        color: '#8e44ad'
    },
    summoner: {
        id: 'summoner',
        name: '召唤师',
        parent: 'mage',
        description: '法师的进阶职业，召唤异界生物',
        baseStats: {
            hp: 90,
            mp: 120,
            attack: 10,
            defense: 6,
            speed: 11,
            crit: 12
        },
        growthStats: {
            hp: 9,
            mp: 14,
            attack: 1.8,
            defense: 0.8,
            speed: 1.3,
            crit: 1.3
        },
        color: '#16a085'
    },
    swordsman: {
        id: 'swordsman',
        name: '剑圣',
        parent: 'xia',
        description: '侠客的进阶职业，剑道宗师',
        baseStats: {
            hp: 120,
            mp: 60,
            attack: 18,
            defense: 10,
            speed: 20,
            crit: 15
        },
        growthStats: {
            hp: 12,
            mp: 6,
            attack: 2.8,
            defense: 1.5,
            speed: 2.5,
            crit: 1.5
        },
        color: '#2ecc71'
    },
    assassin: {
        id: 'assassin',
        name: '刺客',
        parent: 'xia',
        description: '侠客的进阶职业，暗影杀手',
        baseStats: {
            hp: 95,
            mp: 55,
            attack: 20,
            defense: 7,
            speed: 25,
            crit: 20
        },
        growthStats: {
            hp: 9.5,
            mp: 5.5,
            attack: 3,
            defense: 1,
            speed: 3,
            crit: 2
        },
        color: '#34495e'
    },
    immortal: {
        id: 'immortal',
        name: '仙人',
        parent: 'cultivator',
        description: '修真的进阶职业，超脱凡尘',
        baseStats: {
            hp: 110,
            mp: 110,
            attack: 15,
            defense: 8,
            speed: 15,
            crit: 12
        },
        growthStats: {
            hp: 11,
            mp: 13,
            attack: 2.3,
            defense: 1.2,
            speed: 1.8,
            crit: 1.2
        },
        color: '#00bcd4'
    },
    warlock: {
        id: 'warlock',
        name: '术士',
        parent: 'cultivator',
        description: '修真的进阶职业，暗黑魔法',
        baseStats: {
            hp: 100,
            mp: 115,
            attack: 18,
            defense: 6,
            speed: 14,
            crit: 14
        },
        growthStats: {
            hp: 10,
            mp: 14,
            attack: 2.5,
            defense: 0.8,
            speed: 1.6,
            crit: 1.5
        },
        color: '#673ab7'
    }
};

if (typeof module !== 'undefined' && module.exports) {
    module.exports = { CLASSES, CLASS_EVOLUTIONS, EVOLVED_CLASSES };
}
