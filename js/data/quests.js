// 任务数据
const QUESTS = {
    // 新手任务
    first_quest: {
        id: 'first_quest',
        name: '初出茅庐',
        description: '击败5只史莱姆，证明你的实力',
        type: 'main',
        level: 1,
        objectives: [
            { type: 'kill', target: 'slime', count: 5, current: 0 }
        ],
        rewards: {
            exp: 100,
            gold: 50,
            items: [{ id: 'hp_potion_small', amount: 3 }]
        },
        nextQuest: 'collect_quest'
    },
    collect_quest: {
        id: 'collect_quest',
        name: '收集材料',
        description: '收集10个史莱姆凝胶交给村长',
        type: 'main',
        level: 2,
        objectives: [
            { type: 'collect', target: 'slime_gel', count: 10, current: 0 }
        ],
        rewards: {
            exp: 150,
            gold: 80,
            items: [{ id: 'mp_potion_small', amount: 2 }]
        },
        nextQuest: 'boss_quest_1'
    },
    boss_quest_1: {
        id: 'boss_quest_1',
        name: '挑战史莱姆之王',
        description: '击败新手村的BOSS——史莱姆之王',
        type: 'main',
        level: 5,
        objectives: [
            { type: 'boss', target: 'boss_slime_king', count: 1, current: 0 }
        ],
        rewards: {
            exp: 500,
            gold: 300,
            items: [{ id: 'greenSlime', amount: 1, generated: true }]
        },
        nextQuest: 'leave_village'
    },
    leave_village: {
        id: 'leave_village',
        name: '离开新手村',
        description: '等级达到6级，前往东方城',
        type: 'main',
        level: 6,
        objectives: [
            { type: 'level', count: 6, current: 0 }
        ],
        rewards: {
            exp: 200,
            gold: 100
        },
        nextQuest: null
    },
    
    // 东方城任务
    guild_quest: {
        id: 'guild_quest',
        name: '加入公会',
        description: '等级达到10级，正式加入武林公会',
        type: 'main',
        level: 10,
        objectives: [
            { type: 'level', count: 10, current: 0 }
        ],
        rewards: {
            exp: 800,
            gold: 500
        },
        nextQuest: 'boss_quest_2'
    },
    boss_quest_2: {
        id: 'boss_quest_2',
        name: '森林守护者',
        description: '击败东方城森林的守护者',
        type: 'main',
        level: 10,
        objectives: [
            { type: 'boss', target: 'boss_forest_guardian', count: 1, current: 0 }
        ],
        rewards: {
            exp: 1000,
            gold: 800,
            items: [{ id: 'guardian_claw', amount: 2 }]
        },
        nextQuest: 'go_west'
    },
    go_west: {
        id: 'go_west',
        name: '西行之路',
        description: '等级达到11级，前往西方城',
        type: 'main',
        level: 11,
        objectives: [
            { type: 'level', count: 11, current: 0 }
        ],
        rewards: {
            exp: 400,
            gold: 300
        },
        nextQuest: 'magic_quest'
    },
    
    // 西方城任务
    magic_quest: {
        id: 'magic_quest',
        name: '魔法学院',
        description: '等级达到15级，从魔法学院毕业',
        type: 'main',
        level: 15,
        objectives: [
            { type: 'level', count: 15, current: 0 }
        ],
        rewards: {
            exp: 1500,
            gold: 1000
        },
        nextQuest: 'boss_quest_3'
    },
    boss_quest_3: {
        id: 'boss_quest_3',
        name: '龙之试炼',
        description: '击败龙之谷的巨龙',
        type: 'main',
        level: 15,
        objectives: [
            { type: 'boss', target: 'boss_dragon', count: 1, current: 0 }
        ],
        rewards: {
            exp: 2000,
            gold: 1500,
            items: [{ id: 'dragon_scale', amount: 5 }]
        },
        nextQuest: 'dragon_valley'
    },
    dragon_valley: {
        id: 'dragon_valley',
        name: '深入龙之谷',
        description: '等级达到16级，进入龙之谷深处',
        type: 'main',
        level: 16,
        objectives: [
            { type: 'level', count: 16, current: 0 }
        ],
        rewards: {
            exp: 600,
            gold: 500
        },
        nextQuest: 'dragon_quest'
    },
    dragon_quest: {
        id: 'dragon_quest',
        name: '龙帝传说',
        description: '击败龙之谷最强大的存在——龙帝',
        type: 'main',
        level: 20,
        objectives: [
            { type: 'boss', target: 'boss_dragon', count: 1, current: 0 }
        ],
        rewards: {
            exp: 5000,
            gold: 3000,
            items: [{ id: 'dragon_heart', amount: 1 }]
        },
        nextQuest: 'desert_quest'
    },
    
    // 死亡沙漠任务
    desert_quest: {
        id: 'desert_quest',
        name: '沙漠探险',
        description: '等级达到21级，探索死亡沙漠',
        type: 'main',
        level: 21,
        objectives: [
            { type: 'level', count: 21, current: 0 }
        ],
        rewards: {
            exp: 1000,
            gold: 800
        },
        nextQuest: 'boss_quest_4'
    },
    boss_quest_4: {
        id: 'boss_quest_4',
        name: '法老的诅咒',
        description: '击败死亡沙漠的法老王',
        type: 'main',
        level: 25,
        objectives: [
            { type: 'boss', target: 'boss_pharaoh_king', count: 1, current: 0 }
        ],
        rewards: {
            exp: 8000,
            gold: 5000,
            items: [{ id: 'pharaoh_crown', amount: 1 }]
        },
        nextQuest: null // 通关
    },
    
    // 日常任务
    daily_slime: {
        id: 'daily_slime',
        name: '日常：清理史莱姆',
        description: '击败10只史莱姆',
        type: 'daily',
        level: 1,
        objectives: [
            { type: 'kill', target: 'slime', count: 10, current: 0 }
        ],
        rewards: {
            exp: 100,
            gold: 50
        },
        resetTime: 'daily'
    },
    daily_goblin: {
        id: 'daily_goblin',
        name: '日常：讨伐哥布林',
        description: '击败8只哥布林',
        type: 'daily',
        level: 3,
        objectives: [
            { type: 'kill', target: 'goblin', count: 8, current: 0 }
        ],
        rewards: {
            exp: 200,
            gold: 100
        },
        resetTime: 'daily'
    },
    daily_collection: {
        id: 'daily_collection',
        name: '日常：收集材料',
        description: '收集20个任意材料',
        type: 'daily',
        level: 5,
        objectives: [
            { type: 'collect_any', count: 20, current: 0 }
        ],
        rewards: {
            exp: 300,
            gold: 150
        },
        resetTime: 'daily'
    },
    daily_dungeon: {
        id: 'daily_dungeon',
        name: '日常：地牢探险',
        description: '击败3个BOSS',
        type: 'daily',
        level: 10,
        objectives: [
            { type: 'boss_any', count: 3, current: 0 }
        ],
        rewards: {
            exp: 500,
            gold: 300
        },
        resetTime: 'daily'
    }
};

// 获取当前可接任务
function getAvailableQuests(player) {
    const available = [];
    const acceptedQuests = player.quests?.accepted || [];
    
    for (const questId in QUESTS) {
        const quest = QUESTS[questId];
        if (quest.type === 'main') {
            // 检查前置任务是否完成
            if (quest.nextQuest === null) {
                // 最终任务
                continue;
            }
            const nextQuest = QUESTS[quest.nextQuest];
            if (nextQuest && player.level >= nextQuest.level) {
                // 检查是否已接取或完成
                if (!acceptedQuests.includes(questId) && !player.quests?.completed?.includes(questId)) {
                    available.push(quest);
                }
            }
        }
    }
    return available;
}

// 获取日常任务
function getDailyQuests() {
    return Object.values(QUESTS).filter(q => q.type === 'daily');
}

// 更新任务进度
function updateQuestProgress(player, type, target, count = 1) {
    const updatedQuests = [];
    const acceptedQuests = player.quests?.accepted || [];
    
    for (const questId of acceptedQuests) {
        const quest = QUESTS[questId];
        if (!quest) continue;
        
        let updated = false;
        for (const objective of quest.objectives) {
            if (objective.type === type && (objective.target === target || objective.target === 'any')) {
                if (objective.current < objective.count) {
                    objective.current = Math.min(objective.count, objective.current + count);
                    updated = true;
                }
            }
        }
        if (updated) {
            updatedQuests.push(questId);
        }
    }
    
    return updatedQuests;
}

// 检查任务是否完成
function checkQuestComplete(player, questId) {
    const quest = QUESTS[questId];
    if (!quest) return false;
    
    for (const objective of quest.objectives) {
        if (objective.current < objective.count) {
            return false;
        }
    }
    return true;
}

if (typeof module !== 'undefined' && module.exports) {
    module.exports = { QUESTS, getAvailableQuests, getDailyQuests, updateQuestProgress, checkQuestComplete };
}
