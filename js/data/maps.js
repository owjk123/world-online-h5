// 地图数据
const MAPS = {
    // 新手村
    newbie_village: {
        id: 'newbie_village',
        name: '新手村',
        description: '一切开始的地方，新手冒险者的摇篮',
        background: '#7dcea0',
        gridSize: 32,
        width: 20,
        height: 15,
        tiles: [
            'grass', 'grass', 'grass', 'path', 'path', 'path', 'grass', 'grass', 'grass', 'grass', 'grass', 'grass', 'grass', 'grass', 'grass', 'grass', 'grass', 'grass', 'grass', 'grass',
            'grass', 'tree', 'grass', 'path', 'grass', 'path', 'grass', 'tree', 'grass', 'grass', 'grass', 'grass', 'tree', 'grass', 'grass', 'grass', 'grass', 'tree', 'grass', 'grass',
            'grass', 'grass', 'grass', 'path', 'grass', 'path', 'grass', 'grass', 'grass', 'grass', 'grass', 'grass', 'grass', 'grass', 'grass', 'grass', 'grass', 'grass', 'grass', 'grass',
            'path', 'path', 'path', 'path', 'path', 'path', 'path', 'path', 'grass', 'grass', 'grass', 'grass', 'grass', 'grass', 'grass', 'grass', 'grass', 'grass', 'grass', 'grass',
            'grass', 'grass', 'grass', 'path', 'house', 'house', 'house', 'path', 'grass', 'grass', 'grass', 'tree', 'grass', 'grass', 'grass', 'grass', 'grass', 'grass', 'grass', 'grass',
            'grass', 'grass', 'grass', 'path', 'house', 'house', 'house', 'path', 'grass', 'grass', 'grass', 'tree', 'grass', 'grass', 'grass', 'grass', 'grass', 'grass', 'grass', 'grass',
            'grass', 'grass', 'grass', 'path', 'house', 'house', 'house', 'path', 'grass', 'grass', 'grass', 'grass', 'grass', 'grass', 'grass', 'grass', 'grass', 'grass', 'grass', 'grass',
            'path', 'path', 'path', 'path', 'path', 'path', 'path', 'path', 'path', 'path', 'grass', 'grass', 'grass', 'grass', 'grass', 'grass', 'grass', 'grass', 'grass', 'grass',
            'grass', 'grass', 'grass', 'grass', 'path', 'path', 'path', 'path', 'grass', 'grass', 'grass', 'grass', 'grass', 'tree', 'grass', 'grass', 'grass', 'grass', 'grass', 'grass',
            'grass', 'tree', 'grass', 'grass', 'path', 'grass', 'grass', 'path', 'grass', 'grass', 'grass', 'grass', 'grass', 'grass', 'grass', 'grass', 'grass', 'tree', 'grass', 'grass',
            'grass', 'grass', 'grass', 'grass', 'path', 'grass', 'grass', 'path', 'grass', 'grass', 'grass', 'grass', 'grass', 'grass', 'grass', 'grass', 'grass', 'grass', 'grass', 'grass',
            'grass', 'grass', 'grass', 'grass', 'path', 'path', 'path', 'path', 'grass', 'grass', 'tree', 'grass', 'grass', 'grass', 'grass', 'grass', 'grass', 'grass', 'grass', 'grass',
            'grass', 'grass', 'tree', 'grass', 'grass', 'grass', 'grass', 'grass', 'grass', 'grass', 'grass', 'grass', 'grass', 'grass', 'grass', 'tree', 'grass', 'grass', 'grass', 'grass',
            'grass', 'grass', 'grass', 'grass', 'grass', 'grass', 'grass', 'grass', 'grass', 'grass', 'grass', 'grass', 'grass', 'grass', 'grass', 'grass', 'grass', 'grass', 'grass', 'grass',
            'grass', 'grass', 'grass', 'grass', 'grass', 'grass', 'grass', 'grass', 'grass', 'grass', 'grass', 'grass', 'grass', 'grass', 'grass', 'grass', 'grass', 'grass', 'grass', 'grass'
        ],
        npcs: [
            {
                id: 'village_elder',
                name: '村长',
                x: 6,
                y: 5,
                sprite: 'elder',
                dialog: [
                    '欢迎来到新手村，年轻的冒险者！',
                    '在这里你可以学习战斗技巧，收集装备。',
                    '往东走可以到达东方城，那里有很多挑战等待着你。',
                    '等级达到5级后，你可以挑战新手村的BOSS——史莱姆之王。'
                ],
                shop: null,
                quest: 'first_quest'
            },
            {
                id: 'weapon_merchant',
                name: '武器商人',
                x: 4,
                y: 5,
                sprite: 'merchant',
                dialog: ['来看看我的武器吧！'],
                shop: 'weapon_shop',
                quest: null
            },
            {
                id: 'potion_merchant',
                name: '药品商人',
                x: 8,
                y: 5,
                sprite: 'merchant',
                dialog: ['需要药水吗？我这里有很多！'],
                shop: 'potion_shop',
                quest: null
            }
        ],
        enemies: ['slime', 'greenSlime', 'wildBoar'],
        encounterRate: 0.15,
        teleporters: [
            { x: 19, y: 7, targetMap: 'east_city', targetX: 0, targetY: 7 }
        ],
        levelRange: [1, 5]
    },
    
    // 东方城
    east_city: {
        id: 'east_city',
        name: '东方城',
        description: '东方的繁华都市，武林人士的聚集地',
        background: '#f39c12',
        gridSize: 32,
        width: 20,
        height: 15,
        tiles: [
            'stone', 'stone', 'stone', 'stone', 'path', 'path', 'path', 'stone', 'stone', 'stone', 'stone', 'stone', 'stone', 'stone', 'stone', 'stone', 'stone', 'stone', 'stone', 'stone',
            'stone', 'building', 'building', 'stone', 'path', 'grass', 'path', 'stone', 'building', 'building', 'building', 'building', 'building', 'building', 'stone', 'stone', 'tree', 'stone', 'stone', 'stone',
            'stone', 'building', 'building', 'stone', 'path', 'grass', 'path', 'stone', 'building', 'building', 'building', 'building', 'building', 'building', 'stone', 'stone', 'tree', 'stone', 'stone', 'stone',
            'path', 'path', 'path', 'path', 'path', 'path', 'path', 'path', 'path', 'path', 'path', 'path', 'path', 'path', 'path', 'path', 'path', 'path', 'path', 'path',
            'stone', 'grass', 'grass', 'stone', 'path', 'grass', 'path', 'stone', 'grass', 'grass', 'grass', 'grass', 'grass', 'grass', 'stone', 'grass', 'grass', 'stone', 'tree', 'stone',
            'stone', 'grass', 'grass', 'stone', 'path', 'grass', 'path', 'stone', 'grass', 'grass', 'grass', 'grass', 'grass', 'grass', 'stone', 'grass', 'grass', 'stone', 'tree', 'stone',
            'stone', 'grass', 'grass', 'stone', 'path', 'grass', 'path', 'stone', 'grass', 'grass', 'grass', 'grass', 'grass', 'grass', 'stone', 'grass', 'grass', 'stone', 'tree', 'stone',
            'path', 'path', 'path', 'path', 'path', 'path', 'path', 'path', 'path', 'path', 'path', 'path', 'path', 'path', 'path', 'path', 'path', 'path', 'path', 'path',
            'stone', 'tree', 'grass', 'stone', 'path', 'grass', 'path', 'stone', 'grass', 'grass', 'grass', 'tree', 'grass', 'grass', 'stone', 'grass', 'grass', 'stone', 'tree', 'stone',
            'stone', 'tree', 'grass', 'stone', 'path', 'grass', 'path', 'stone', 'grass', 'grass', 'grass', 'tree', 'grass', 'grass', 'stone', 'grass', 'grass', 'stone', 'tree', 'stone',
            'stone', 'tree', 'grass', 'stone', 'path', 'grass', 'path', 'stone', 'grass', 'grass', 'grass', 'tree', 'grass', 'grass', 'stone', 'grass', 'grass', 'stone', 'tree', 'stone',
            'path', 'path', 'path', 'path', 'path', 'path', 'path', 'path', 'path', 'path', 'path', 'path', 'path', 'path', 'path', 'path', 'path', 'path', 'path', 'path',
            'stone', 'stone', 'stone', 'tree', 'stone', 'stone', 'stone', 'stone', 'stone', 'tree', 'stone', 'stone', 'stone', 'tree', 'stone', 'stone', 'stone', 'stone', 'stone', 'stone',
            'stone', 'building', 'building', 'building', 'stone', 'grass', 'grass', 'stone', 'building', 'building', 'building', 'stone', 'grass', 'grass', 'stone', 'building', 'building', 'building', 'stone', 'stone',
            'stone', 'stone', 'stone', 'stone', 'stone', 'stone', 'stone', 'stone', 'stone', 'stone', 'stone', 'stone', 'stone', 'stone', 'stone', 'stone', 'stone', 'stone', 'stone', 'stone'
        ],
        npcs: [
            {
                id: 'guild_master',
                name: '武林盟主',
                x: 9,
                y: 6,
                sprite: 'master',
                dialog: [
                    '东方城是武林人士的聚集地！',
                    '在这里你可以遇到各种武林高手。',
                    '往西可以到达西方城，那里是魔法师的世界。',
                    '等级达到10级后，你可以挑战森林守护者。'
                ],
                shop: null,
                quest: 'guild_quest'
            },
            {
                id: 'east_weapon_master',
                name: '东方铁匠',
                x: 5,
                y: 4,
                sprite: 'blacksmith',
                dialog: ['打造神兵利器，是我毕生的追求！'],
                shop: 'east_weapon_shop',
                quest: null
            },
            {
                id: 'herbalist',
                name: '草药师',
                x: 14,
                y: 4,
                sprite: 'herbalist',
                dialog: ['我这里有各种珍稀药材！'],
                shop: 'herbal_shop',
                quest: null
            }
        ],
        enemies: ['forestWolf', 'bandit', 'giantSpider', 'ninja', 'mountainTiger'],
        encounterRate: 0.18,
        teleporters: [
            { x: 0, y: 7, targetMap: 'newbie_village', targetX: 19, targetY: 7 },
            { x: 19, y: 7, targetMap: 'west_city', targetX: 0, targetY: 7 }
        ],
        levelRange: [6, 10]
    },
    
    // 西方城
    west_city: {
        id: 'west_city',
        name: '西方城',
        description: '西方王国的重要城市，魔法师的圣地',
        background: '#9b59b6',
        gridSize: 32,
        width: 20,
        height: 15,
        tiles: [
            'stone', 'stone', 'stone', 'stone', 'stone', 'stone', 'stone', 'stone', 'stone', 'stone', 'stone', 'stone', 'stone', 'stone', 'stone', 'stone', 'stone', 'stone', 'stone', 'stone',
            'stone', 'tower', 'tower', 'tower', 'stone', 'grass', 'grass', 'stone', 'tower', 'tower', 'tower', 'tower', 'tower', 'stone', 'grass', 'grass', 'grass', 'stone', 'stone', 'stone',
            'stone', 'tower', 'tower', 'tower', 'stone', 'grass', 'grass', 'stone', 'tower', 'tower', 'tower', 'tower', 'tower', 'stone', 'grass', 'grass', 'grass', 'stone', 'stone', 'stone',
            'path', 'path', 'path', 'path', 'path', 'path', 'path', 'path', 'path', 'path', 'path', 'path', 'path', 'path', 'path', 'path', 'path', 'path', 'path', 'path',
            'stone', 'grass', 'grass', 'grass', 'stone', 'grass', 'grass', 'stone', 'grass', 'grass', 'grass', 'grass', 'grass', 'stone', 'grass', 'grass', 'grass', 'stone', 'grass', 'stone',
            'stone', 'grass', 'grass', 'grass', 'stone', 'grass', 'grass', 'stone', 'grass', 'grass', 'grass', 'grass', 'grass', 'stone', 'grass', 'grass', 'grass', 'stone', 'grass', 'stone',
            'stone', 'grass', 'grass', 'grass', 'stone', 'grass', 'grass', 'stone', 'grass', 'grass', 'grass', 'grass', 'grass', 'stone', 'grass', 'grass', 'grass', 'stone', 'grass', 'stone',
            'path', 'path', 'path', 'path', 'path', 'path', 'path', 'path', 'path', 'path', 'path', 'path', 'path', 'path', 'path', 'path', 'path', 'path', 'path', 'path',
            'stone', 'grass', 'grass', 'stone', 'path', 'grass', 'grass', 'path', 'grass', 'grass', 'grass', 'grass', 'grass', 'path', 'grass', 'grass', 'stone', 'grass', 'grass', 'stone',
            'stone', 'grass', 'grass', 'stone', 'path', 'grass', 'grass', 'path', 'grass', 'grass', 'grass', 'grass', 'grass', 'path', 'grass', 'grass', 'stone', 'grass', 'grass', 'stone',
            'stone', 'grass', 'grass', 'stone', 'path', 'grass', 'grass', 'path', 'grass', 'grass', 'grass', 'grass', 'grass', 'path', 'grass', 'grass', 'stone', 'grass', 'grass', 'stone',
            'path', 'path', 'path', 'path', 'path', 'path', 'path', 'path', 'path', 'path', 'path', 'path', 'path', 'path', 'path', 'path', 'path', 'path', 'path', 'path',
            'stone', 'stone', 'stone', 'stone', 'stone', 'grass', 'grass', 'stone', 'stone', 'stone', 'stone', 'grass', 'grass', 'stone', 'stone', 'stone', 'stone', 'stone', 'stone', 'stone',
            'tower', 'tower', 'tower', 'tower', 'tower', 'grass', 'grass', 'tower', 'tower', 'tower', 'tower', 'grass', 'grass', 'tower', 'tower', 'tower', 'tower', 'tower', 'tower', 'tower',
            'tower', 'tower', 'tower', 'tower', 'tower', 'stone', 'stone', 'tower', 'tower', 'tower', 'tower', 'stone', 'stone', 'tower', 'tower', 'tower', 'tower', 'tower', 'tower', 'tower'
        ],
        npcs: [
            {
                id: 'archmage',
                name: '大法师',
                x: 9,
                y: 6,
                sprite: 'archmage',
                dialog: [
                    '欢迎来到西方城，魔法师的圣地！',
                    '这里有最强大的魔法学院。',
                    '往东可以到达东方城，那里是武侠的世界。',
                    '北方是龙之谷，是龙的故乡，也是最危险的区域。'
                ],
                shop: null,
                quest: 'magic_quest'
            },
            {
                id: 'west_weapon_master',
                name: '西方铁匠',
                x: 5,
                y: 4,
                sprite: 'blacksmith',
                dialog: ['魔法武器是我的专长！'],
                shop: 'west_weapon_shop',
                quest: null
            },
            {
                id: 'magic_shop_owner',
                name: '魔道具商',
                x: 14,
                y: 2,
                sprite: 'mage',
                dialog: ['来看看我的魔法道具吧！'],
                shop: 'magic_shop',
                quest: null
            }
        ],
        enemies: ['skeleton', 'skeletonMage', 'orc', 'darkElf', 'troll'],
        encounterRate: 0.2,
        teleporters: [
            { x: 0, y: 7, targetMap: 'east_city', targetX: 19, targetY: 7 },
            { x: 9, y: 0, targetMap: 'dragon_valley', targetX: 9, targetY: 14 }
        ],
        levelRange: [11, 15]
    },
    
    // 龙之谷
    dragon_valley: {
        id: 'dragon_valley',
        name: '龙之谷',
        description: '龙的故乡，充满危险与宝藏',
        background: '#c0392b',
        gridSize: 32,
        width: 20,
        height: 15,
        tiles: [
            'lava', 'lava', 'rock', 'rock', 'rock', 'lava', 'lava', 'rock', 'rock', 'rock', 'rock', 'rock', 'lava', 'lava', 'rock', 'rock', 'rock', 'lava', 'lava', 'lava',
            'rock', 'rock', 'rock', 'rock', 'rock', 'rock', 'rock', 'rock', 'rock', 'rock', 'rock', 'rock', 'rock', 'rock', 'rock', 'rock', 'rock', 'rock', 'lava', 'lava',
            'lava', 'rock', 'rock', 'grass', 'grass', 'rock', 'rock', 'grass', 'grass', 'rock', 'rock', 'grass', 'grass', 'rock', 'rock', 'grass', 'grass', 'rock', 'rock', 'lava',
            'rock', 'grass', 'grass', 'grass', 'grass', 'grass', 'grass', 'grass', 'grass', 'grass', 'grass', 'grass', 'grass', 'grass', 'grass', 'grass', 'grass', 'grass', 'rock', 'rock',
            'rock', 'grass', 'grass', 'grass', 'path', 'path', 'path', 'path', 'path', 'path', 'path', 'path', 'path', 'path', 'path', 'grass', 'grass', 'grass', 'grass', 'rock',
            'rock', 'grass', 'grass', 'path', 'path', 'grass', 'grass', 'grass', 'grass', 'grass', 'grass', 'grass', 'grass', 'grass', 'path', 'path', 'grass', 'grass', 'grass', 'rock',
            'lava', 'rock', 'grass', 'path', 'grass', 'grass', 'grass', 'grass', 'grass', 'grass', 'grass', 'grass', 'grass', 'grass', 'grass', 'path', 'grass', 'grass', 'rock', 'lava',
            'lava', 'rock', 'grass', 'path', 'grass', 'grass', 'grass', 'grass', 'grass', 'grass', 'grass', 'grass', 'grass', 'grass', 'grass', 'path', 'grass', 'grass', 'rock', 'lava',
            'rock', 'grass', 'grass', 'path', 'path', 'grass', 'grass', 'grass', 'grass', 'grass', 'grass', 'grass', 'grass', 'grass', 'path', 'path', 'grass', 'grass', 'grass', 'rock',
            'rock', 'grass', 'grass', 'grass', 'path', 'grass', 'grass', 'grass', 'grass', 'grass', 'grass', 'grass', 'grass', 'grass', 'path', 'grass', 'grass', 'grass', 'grass', 'rock',
            'rock', 'grass', 'grass', 'grass', 'path', 'path', 'path', 'path', 'path', 'path', 'path', 'path', 'path', 'path', 'path', 'grass', 'grass', 'grass', 'grass', 'rock',
            'lava', 'rock', 'grass', 'grass', 'grass', 'grass', 'grass', 'grass', 'grass', 'grass', 'grass', 'grass', 'grass', 'grass', 'grass', 'grass', 'grass', 'grass', 'rock', 'lava',
            'lava', 'lava', 'rock', 'rock', 'grass', 'grass', 'rock', 'rock', 'rock', 'grass', 'grass', 'rock', 'rock', 'rock', 'grass', 'grass', 'rock', 'rock', 'lava', 'lava',
            'lava', 'lava', 'lava', 'rock', 'rock', 'rock', 'rock', 'rock', 'rock', 'rock', 'rock', 'rock', 'rock', 'rock', 'rock', 'rock', 'rock', 'lava', 'lava', 'lava',
            'lava', 'lava', 'lava', 'lava', 'rock', 'rock', 'rock', 'rock', 'rock', 'rock', 'rock', 'rock', 'rock', 'rock', 'rock', 'rock', 'rock', 'lava', 'lava', 'lava'
        ],
        npcs: [
            {
                id: 'dragon_sage',
                name: '龙之贤者',
                x: 10,
                y: 6,
                sprite: 'dragon_sage',
                dialog: [
                    '龙之谷是龙的故乡，这里充满危险！',
                    '只有真正的强者才能在这里生存。',
                    '谷中住着真正的龙帝，传说击败它可以获得龙的力量。',
                    '小心那些龙族的后裔，它们的火焰不容小觑。'
                ],
                shop: null,
                quest: 'dragon_quest'
            }
        ],
        enemies: ['dragonWhelp', 'wyvern', 'dragonKnight', 'elderDragon', 'dragonLord'],
        encounterRate: 0.25,
        teleporters: [
            { x: 9, y: 14, targetMap: 'west_city', targetX: 9, targetY: 1 },
            { x: 19, y: 7, targetMap: 'death_desert', targetX: 0, targetY: 7 }
        ],
        levelRange: [16, 20]
    },
    
    // 死亡沙漠
    death_desert: {
        id: 'death_desert',
        name: '死亡沙漠',
        description: '神秘的沙漠深处，埋藏着古老的秘密',
        background: '#d35400',
        gridSize: 32,
        width: 20,
        height: 15,
        tiles: [
            'sand', 'sand', 'sand', 'sand', 'dune', 'dune', 'sand', 'sand', 'sand', 'sand', 'sand', 'sand', 'dune', 'dune', 'sand', 'sand', 'sand', 'sand', 'sand', 'sand',
            'sand', 'sand', 'dune', 'sand', 'sand', 'sand', 'sand', 'sand', 'dune', 'sand', 'sand', 'sand', 'sand', 'sand', 'sand', 'sand', 'dune', 'sand', 'sand', 'sand',
            'sand', 'dune', 'sand', 'sand', 'sand', 'sand', 'dune', 'sand', 'sand', 'sand', 'sand', 'sand', 'dune', 'sand', 'sand', 'sand', 'sand', 'sand', 'sand', 'sand',
            'dune', 'sand', 'sand', 'sand', 'sand', 'sand', 'sand', 'sand', 'sand', 'sand', 'sand', 'sand', 'sand', 'sand', 'sand', 'sand', 'sand', 'sand', 'dune', 'sand',
            'sand', 'sand', 'sand', 'sand', 'sand', 'path', 'path', 'path', 'path', 'path', 'path', 'path', 'path', 'path', 'path', 'sand', 'sand', 'sand', 'sand', 'sand',
            'sand', 'sand', 'sand', 'sand', 'path', 'path', 'sand', 'sand', 'sand', 'sand', 'sand', 'sand', 'sand', 'sand', 'path', 'path', 'sand', 'sand', 'sand', 'sand',
            'sand', 'dune', 'sand', 'sand', 'path', 'sand', 'sand', 'sand', 'sand', 'sand', 'sand', 'sand', 'sand', 'sand', 'sand', 'path', 'sand', 'sand', 'dune', 'sand',
            'sand', 'sand', 'sand', 'sand', 'path', 'path', 'path', 'path', 'path', 'path', 'path', 'path', 'path', 'path', 'path', 'path', 'sand', 'sand', 'sand', 'sand',
            'dune', 'sand', 'sand', 'sand', 'path', 'sand', 'sand', 'sand', 'sand', 'sand', 'sand', 'sand', 'sand', 'sand', 'sand', 'path', 'sand', 'sand', 'sand', 'dune',
            'sand', 'sand', 'sand', 'sand', 'path', 'path', 'sand', 'sand', 'sand', 'sand', 'sand', 'sand', 'sand', 'sand', 'path', 'path', 'sand', 'sand', 'sand', 'sand',
            'sand', 'sand', 'dune', 'sand', 'sand', 'path', 'path', 'path', 'path', 'path', 'path', 'path', 'path', 'path', 'path', 'sand', 'sand', 'dune', 'sand', 'sand',
            'sand', 'sand', 'sand', 'sand', 'sand', 'sand', 'sand', 'sand', 'sand', 'sand', 'sand', 'sand', 'sand', 'sand', 'sand', 'sand', 'sand', 'sand', 'sand', 'sand',
            'sand', 'sand', 'sand', 'dune', 'sand', 'sand', 'sand', 'sand', 'dune', 'sand', 'sand', 'sand', 'dune', 'sand', 'sand', 'sand', 'sand', 'sand', 'sand', 'sand',
            'sand', 'sand', 'sand', 'sand', 'sand', 'sand', 'dune', 'sand', 'sand', 'sand', 'sand', 'dune', 'sand', 'sand', 'sand', 'sand', 'sand', 'sand', 'sand', 'sand',
            'sand', 'sand', 'sand', 'sand', 'sand', 'sand', 'sand', 'sand', 'sand', 'sand', 'sand', 'sand', 'sand', 'sand', 'sand', 'sand', 'sand', 'sand', 'sand', 'sand'
        ],
        npcs: [
            {
                id: 'desert_sage',
                name: '沙漠先知',
                x: 10,
                y: 6,
                sprite: 'mummy',
                dialog: [
                    '死亡沙漠埋藏着古老的秘密...',
                    '这里曾是法老王的领土，他们留下的诅咒至今未散。',
                    '法老王的陵墓就在这片沙漠的深处...',
                    '只有真正的勇者才能通过法老的考验。'
                ],
                shop: null,
                quest: 'pharaoh_quest'
            }
        ],
        enemies: ['desertScorpion', 'mummy', 'sandWorm', 'pharaoh', 'ancientDragon'],
        encounterRate: 0.28,
        teleporters: [
            { x: 0, y: 7, targetMap: 'dragon_valley', targetX: 19, targetY: 7 }
        ],
        levelRange: [21, 25]
    }
};

// 地图图块类型
const TILE_TYPES = {
    grass: { walkable: true, color: '#7dcea0' },
    path: { walkable: true, color: '#d4a574' },
    stone: { walkable: true, color: '#95a5a6' },
    tree: { walkable: false, color: '#27ae60' },
    house: { walkable: false, color: '#8b4513' },
    building: { walkable: false, color: '#7f8c8d' },
    tower: { walkable: false, color: '#8e44ad' },
    rock: { walkable: false, color: '#7f8c8d' },
    lava: { walkable: false, color: '#e74c3c' },
    sand: { walkable: true, color: '#f4d03f' },
    dune: { walkable: false, color: '#d4a017' },
    water: { walkable: false, color: '#3498db' }
};

if (typeof module !== 'undefined' && module.exports) {
    module.exports = { MAPS, TILE_TYPES };
}
