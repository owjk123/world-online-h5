// 怪物数据
const ENEMIES = {
    // 新手村怪物 (1-5级)
    slime: {
        id: 'slime',
        name: '史莱姆',
        level: 1,
        hp: 30,
        attack: 5,
        defense: 2,
        speed: 3,
        exp: 10,
        gold: 5,
        skills: ['splash'],
        loot: [
            { itemId: 'slime_gel', chance: 0.3, amount: 1 }
        ],
        sprite: 'slime'
    },
    greenSlime: {
        id: 'greenSlime',
        name: '绿色史莱姆',
        level: 2,
        hp: 40,
        attack: 7,
        defense: 3,
        speed: 4,
        exp: 15,
        gold: 8,
        skills: ['splash'],
        loot: [
            { itemId: 'slime_gel', chance: 0.4, amount: 1 },
            { itemId: 'hp_potion_small', chance: 0.1, amount: 1 }
        ],
        sprite: 'slime'
    },
    wildBoar: {
        id: 'wildBoar',
        name: '野猪',
        level: 3,
        hp: 50,
        attack: 10,
        defense: 5,
        speed: 6,
        exp: 20,
        gold: 10,
        skills: ['charge'],
        loot: [
            { itemId: 'boar_meat', chance: 0.4, amount: 1 },
            { itemId: 'hp_potion_small', chance: 0.15, amount: 1 }
        ],
        sprite: 'boar'
    },
    goblin: {
        id: 'goblin',
        name: '哥布林',
        level: 4,
        hp: 60,
        attack: 12,
        defense: 6,
        speed: 8,
        exp: 25,
        gold: 15,
        skills: ['scratch', 'throwStone'],
        loot: [
            { itemId: 'goblin_ear', chance: 0.3, amount: 1 },
            { itemId: 'gold_coin', chance: 0.2, amount: 5 }
        ],
        sprite: 'goblin'
    },
    goblinArcher: {
        id: 'goblinArcher',
        name: '哥布林弓手',
        level: 5,
        hp: 45,
        attack: 15,
        defense: 4,
        speed: 10,
        exp: 30,
        gold: 18,
        skills: ['arrowShot'],
        loot: [
            { itemId: 'arrow', chance: 0.5, amount: 3 },
            { itemId: 'gold_coin', chance: 0.3, amount: 10 }
        ],
        sprite: 'goblin'
    },
    
    // 东方城怪物 (6-10级)
    forestWolf: {
        id: 'forestWolf',
        name: '森林狼',
        level: 6,
        hp: 80,
        attack: 18,
        defense: 8,
        speed: 14,
        exp: 40,
        gold: 25,
        skills: ['bite', 'howl'],
        loot: [
            { itemId: 'wolf_fur', chance: 0.4, amount: 1 },
            { itemId: 'wolf_tooth', chance: 0.2, amount: 1 }
        ],
        sprite: 'wolf'
    },
    bandit: {
        id: 'bandit',
        name: '山贼',
        level: 7,
        hp: 90,
        attack: 20,
        defense: 10,
        speed: 10,
        exp: 45,
        gold: 35,
        skills: ['swing', 'intimidate'],
        loot: [
            { itemId: 'bandit_mask', chance: 0.25, amount: 1 },
            { itemId: 'gold_coin', chance: 0.5, amount: 20 }
        ],
        sprite: 'human'
    },
    giantSpider: {
        id: 'giantSpider',
        name: '巨型蜘蛛',
        level: 8,
        hp: 100,
        attack: 22,
        defense: 12,
        speed: 12,
        exp: 50,
        gold: 30,
        skills: ['webShot', 'poisonBite'],
        loot: [
            { itemId: 'spider_silk', chance: 0.4, amount: 2 },
            { itemId: 'spider_venom', chance: 0.2, amount: 1 }
        ],
        sprite: 'spider'
    },
    ninja: {
        id: 'ninja',
        name: '流浪忍者',
        level: 9,
        hp: 85,
        attack: 28,
        defense: 8,
        speed: 20,
        exp: 60,
        gold: 45,
        skills: ['shuriken', 'smokeBomb'],
        loot: [
            { itemId: 'shuriken', chance: 0.3, amount: 2 },
            { itemId: 'ninja_cloth', chance: 0.15, amount: 1 }
        ],
        sprite: 'ninja'
    },
    mountainTiger: {
        id: 'mountainTiger',
        name: '山虎',
        level: 10,
        hp: 120,
        attack: 30,
        defense: 15,
        speed: 18,
        exp: 70,
        gold: 50,
        skills: ['pounce', 'roar'],
        loot: [
            { itemId: 'tiger_pelt', chance: 0.35, amount: 1 },
            { itemId: 'tiger_fang', chance: 0.2, amount: 2 }
        ],
        sprite: 'tiger'
    },
    
    // 西方城怪物 (11-15级)
    skeleton: {
        id: 'skeleton',
        name: '骷髅兵',
        level: 11,
        hp: 130,
        attack: 28,
        defense: 15,
        speed: 12,
        exp: 75,
        gold: 40,
        skills: ['boneSlash', 'boneThrow'],
        loot: [
            { itemId: 'bone', chance: 0.5, amount: 2 },
            { itemId: 'skeleton_key', chance: 0.1, amount: 1 }
        ],
        sprite: 'skeleton'
    },
    skeletonMage: {
        id: 'skeletonMage',
        name: '骷髅法师',
        level: 12,
        hp: 100,
        attack: 35,
        defense: 10,
        speed: 14,
        exp: 85,
        gold: 55,
        skills: ['boneMagic', 'summonSkeleton'],
        loot: [
            { itemId: 'bone', chance: 0.4, amount: 2 },
            { itemId: 'magic_shard', chance: 0.25, amount: 1 }
        ],
        sprite: 'skeleton'
    },
    orc: {
        id: 'orc',
        name: '兽人战士',
        level: 13,
        hp: 160,
        attack: 35,
        defense: 22,
        speed: 10,
        exp: 90,
        gold: 60,
        skills: ['orcSlash', 'battlecry'],
        loot: [
            { itemId: 'orc_tusk', chance: 0.4, amount: 2 },
            { itemId: 'orc_leather', chance: 0.3, amount: 1 }
        ],
        sprite: 'orc'
    },
    darkElf: {
        id: 'darkElf',
        name: '暗精灵',
        level: 14,
        hp: 110,
        attack: 40,
        defense: 12,
        speed: 22,
        exp: 100,
        gold: 70,
        skills: ['darkArrow', 'shadowStep'],
        loot: [
            { itemId: 'elf_arrow', chance: 0.5, amount: 3 },
            { itemId: 'shadow_dust', chance: 0.2, amount: 1 }
        ],
        sprite: 'elf'
    },
    troll: {
        id: 'troll',
        name: '巨魔',
        level: 15,
        hp: 200,
        attack: 42,
        defense: 25,
        speed: 8,
        exp: 120,
        gold: 80,
        skills: ['clubSmash', 'regenerate'],
        loot: [
            { itemId: 'troll_club', chance: 0.3, amount: 1 },
            { itemId: 'troll_heart', chance: 0.15, amount: 1 }
        ],
        sprite: 'troll'
    },
    
    // 龙之谷怪物 (16-20级)
    dragonWhelp: {
        id: 'dragonWhelp',
        name: '幼龙',
        level: 16,
        hp: 180,
        attack: 45,
        defense: 30,
        speed: 15,
        exp: 140,
        gold: 100,
        skills: ['fireBreath', 'claw'],
        loot: [
            { itemId: 'dragon_scale', chance: 0.4, amount: 2 },
            { itemId: 'dragon_blood', chance: 0.15, amount: 1 }
        ],
        sprite: 'dragon'
    },
    wyvern: {
        id: 'wyvern',
        name: '飞龙',
        level: 17,
        hp: 160,
        attack: 50,
        defense: 25,
        speed: 25,
        exp: 150,
        gold: 110,
        skills: ['poisonSting', 'flyAttack'],
        loot: [
            { itemId: 'wyvern_wing', chance: 0.35, amount: 1 },
            { itemId: 'venom_sac', chance: 0.2, amount: 1 }
        ],
        sprite: 'dragon'
    },
    dragonKnight: {
        id: 'dragonKnight',
        name: '龙骑士',
        level: 18,
        hp: 200,
        attack: 55,
        defense: 35,
        speed: 18,
        exp: 170,
        gold: 130,
        skills: ['dragonSlash', 'dragonShield'],
        loot: [
            { itemId: 'dragon_armor', chance: 0.2, amount: 1 },
            { itemId: 'knight_badge', chance: 0.3, amount: 1 }
        ],
        sprite: 'knight'
    },
    elderDragon: {
        id: 'elderDragon',
        name: '古龙',
        level: 19,
        hp: 250,
        attack: 60,
        defense: 40,
        speed: 20,
        exp: 200,
        gold: 150,
        skills: ['elderFire', 'tailSweep', 'roar'],
        loot: [
            { itemId: 'elder_scale', chance: 0.4, amount: 2 },
            { itemId: 'dragon_heart', chance: 0.1, amount: 1 }
        ],
        sprite: 'dragon'
    },
    dragonLord: {
        id: 'dragonLord',
        name: '龙帝',
        level: 20,
        hp: 300,
        attack: 70,
        defense: 45,
        speed: 22,
        exp: 300,
        gold: 200,
        skills: ['dragonFlame', 'meteorStrike', 'dragonRage'],
        loot: [
            { itemId: 'dragon_crown', chance: 0.1, amount: 1 },
            { itemId: 'dragon_crystal', chance: 0.25, amount: 1 }
        ],
        sprite: 'dragon_lord'
    },
    
    // 死亡沙漠怪物 (21-25级)
    desertScorpion: {
        id: 'desertScorpion',
        name: '沙漠蝎子',
        level: 21,
        hp: 220,
        attack: 55,
        defense: 30,
        speed: 20,
        exp: 180,
        gold: 120,
        skills: ['sting', 'sandStorm'],
        loot: [
            { itemId: 'scorpion_stinger', chance: 0.35, amount: 2 },
            { itemId: 'desert_sand', chance: 0.4, amount: 3 }
        ],
        sprite: 'scorpion'
    },
    mummy: {
        id: 'mummy',
        name: '木乃伊',
        level: 22,
        hp: 240,
        attack: 60,
        defense: 35,
        speed: 12,
        exp: 200,
        gold: 140,
        skills: ['bandageWrap', 'curse'],
        loot: [
            { itemId: 'ancient_bandage', chance: 0.4, amount: 2 },
            { itemId: 'curse_scroll', chance: 0.15, amount: 1 }
        ],
        sprite: 'mummy'
    },
    sandWorm: {
        id: 'sandWorm',
        name: '沙虫',
        level: 23,
        hp: 300,
        attack: 70,
        defense: 40,
        speed: 15,
        exp: 220,
        gold: 160,
        skills: ['burrow', 'sandBlast'],
        loot: [
            { itemId: 'worm_tooth', chance: 0.4, amount: 2 },
            { itemId: 'desert_pearl', chance: 0.15, amount: 1 }
        ],
        sprite: 'worm'
    },
    pharaoh: {
        id: 'pharaoh',
        name: '法老王',
        level: 24,
        hp: 280,
        attack: 75,
        defense: 45,
        speed: 18,
        exp: 250,
        gold: 200,
        skills: ['pharaohCurse', 'sandStorm', 'mummySummon'],
        loot: [
            { itemId: 'pharaoh_staff', chance: 0.2, amount: 1 },
            { itemId: 'golden_scarab', chance: 0.25, amount: 1 }
        ],
        sprite: 'pharaoh'
    },
    ancientDragon: {
        id: 'ancientDragon',
        name: '远古巨龙',
        level: 25,
        hp: 400,
        attack: 85,
        defense: 55,
        speed: 20,
        exp: 350,
        gold: 300,
        skills: ['ancientFlame', 'timeWarp', 'dragonSummon'],
        loot: [
            { itemId: 'ancient_dragon_scale', chance: 0.5, amount: 3 },
            { itemId: 'dragon_soul', chance: 0.15, amount: 1 }
        ],
        sprite: 'ancient_dragon'
    },
    
    // BOSS怪物
    boss_slime_king: {
        id: 'boss_slime_king',
        name: '史莱姆之王',
        level: 5,
        hp: 300,
        attack: 25,
        defense: 15,
        speed: 10,
        exp: 150,
        gold: 100,
        skills: ['slimeSummon', 'acidSplash', 'kingRoar'],
        loot: [
            { itemId: 'slime_crown', chance: 0.5, amount: 1 },
            { itemId: 'rare_equipment', chance: 0.3, amount: 1 }
        ],
        isBoss: true,
        sprite: 'slime_king'
    },
    boss_forest_guardian: {
        id: 'boss_forest_guardian',
        name: '森林守护者',
        level: 10,
        hp: 500,
        attack: 45,
        defense: 30,
        speed: 20,
        exp: 300,
        gold: 200,
        skills: ['natureWrath', 'rootTrap', 'beastCall'],
        loot: [
            { itemId: 'guardian_claw', chance: 0.5, amount: 2 },
            { itemId: 'epic_equipment', chance: 0.3, amount: 1 }
        ],
        isBoss: true,
        sprite: 'guardian'
    },
    boss_dragon: {
        id: 'boss_dragon',
        name: ' dragons',
        level: 20,
        hp: 1000,
        attack: 80,
        defense: 50,
        speed: 25,
        exp: 500,
        gold: 500,
        skills: ['inferno', 'tailSweep', 'dragonFear', 'dragonRage'],
        loot: [
            { itemId: 'dragon_heart', chance: 0.6, amount: 1 },
            { itemId: 'legendary_equipment', chance: 0.25, amount: 1 }
        ],
        isBoss: true,
        sprite: 'boss_dragon'
    },
    boss_pharaoh_king: {
        id: 'boss_pharaoh_king',
        name: '法老王',
        level: 25,
        hp: 1200,
        attack: 100,
        defense: 60,
        speed: 22,
        exp: 600,
        gold: 600,
        skills: ['pharaohJudgment', 'sandStorm', 'undeadArmy', 'curseOfPharaoh'],
        loot: [
            { itemId: 'pharaoh_crown', chance: 0.5, amount: 1 },
            { itemId: 'legendary_equipment', chance: 0.3, amount: 1 }
        ],
        isBoss: true,
        sprite: 'boss_pharaoh'
    }
};

// 根据等级范围获取怪物列表
function getEnemiesByLevelRange(minLevel, maxLevel) {
    const enemies = [];
    for (const key in ENEMIES) {
        const enemy = ENEMIES[key];
        if (!enemy.isBoss && enemy.level >= minLevel && enemy.level <= maxLevel) {
            enemies.push(enemy);
        }
    }
    return enemies;
}

// 随机获取怪物
function getRandomEnemy(playerLevel) {
    const levelRange = Math.ceil(playerLevel / 5) * 5;
    const minLevel = Math.max(1, playerLevel - 2);
    const maxLevel = levelRange;
    const enemies = getEnemiesByLevelRange(minLevel, maxLevel);
    return enemies[Math.floor(Math.random() * enemies.length)];
}

// 获取BOSS
function getBossByArea(area) {
    const bossMap = {
        'newbie_village': 'boss_slime_king',
        'east_city': 'boss_forest_guardian',
        'dragon_valley': 'boss_dragon',
        'death_desert': 'boss_pharaoh_king'
    };
    return bossMap[area] ? ENEMIES[bossMap[area]] : null;
}

if (typeof module !== 'undefined' && module.exports) {
    module.exports = { ENEMIES, getEnemiesByLevelRange, getRandomEnemy, getBossByArea };
}
