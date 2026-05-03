// 战斗系统
class Battle {
    constructor(player, enemies) {
        this.player = player;
        this.enemies = enemies.map(e => this.createBattleEnemy(e));
        this.turn = 0;
        this.phase = 'player_turn'; // player_turn, enemy_turn, victory, defeat
        this.log = [];
        this.actionLog = [];
        this.selectedSkill = null;
        this.selectedTarget = 0;
        this.isAnimating = false;
        this.animationFrame = 0;
        this.animations = [];
        this.battleSpeed = 1;
    }
    
    createBattleEnemy(enemyData) {
        return {
            ...enemyData,
            hp: enemyData.hp,
            maxHp: enemyData.hp,
            attack: enemyData.attack,
            defense: enemyData.defense,
            speed: enemyData.speed,
            isStunned: false,
            buffs: []
        };
    }
    
    // 获取所有参战者（按速度排序）
    getAllCombatants() {
        const combatants = [];
        
        // 玩家
        combatants.push({
            type: 'player',
            entity: this.player,
            speed: this.player.speed,
            isPlayer: true
        });
        
        // 宠物
        if (this.player.activePet) {
            combatants.push({
                type: 'pet',
                entity: this.player.activePet,
                speed: this.player.activePet.speed,
                isPlayer: true
            });
        }
        
        // 敌人
        this.enemies.forEach((enemy, index) => {
            if (enemy.hp > 0) {
                combatants.push({
                    type: 'enemy',
                    entity: enemy,
                    speed: enemy.speed,
                    index: index,
                    isPlayer: false
                });
            }
        });
        
        // 按速度排序
        combatants.sort((a, b) => b.speed - a.speed);
        
        return combatants;
    }
    
    // 玩家普通攻击
    playerAttack() {
        if (this.phase !== 'player_turn' || this.isAnimating) return;
        
        const target = this.enemies[this.selectedTarget];
        if (!target || target.hp <= 0) return;
        
        this.isAnimating = true;
        this.addAnimation({
            type: 'player_attack',
            target: this.selectedTarget,
            duration: 30
        });
        
        setTimeout(() => {
            const damage = this.calculatePlayerDamage(target);
            target.hp = Math.max(0, target.hp - damage);
            
            this.actionLog.push({
                type: 'player_attack',
                damage: damage,
                target: target.name,
                crit: damage.isCrit || false
            });
            
            this.isAnimating = false;
            this.checkBattleEnd();
        }, 300 / this.battleSpeed);
    }
    
    // 玩家使用技能
    useSkill(skillId) {
        if (this.phase !== 'player_turn' || this.isAnimating) return;
        
        const skill = SKILLS[skillId];
        if (!skill) return;
        
        // 检查MP
        if (this.player.mp < skill.mpCost) {
            this.actionLog.push({
                type: 'system',
                message: '魔法值不足！'
            });
            return;
        }
        
        this.player.mp -= skill.mpCost;
        this.selectedSkill = skill;
        
        this.isAnimating = true;
        this.addAnimation({
            type: 'skill',
            skillId: skillId,
            duration: 40
        });
        
        setTimeout(() => {
            this.executeSkillEffects(skill);
            this.selectedSkill = null;
            this.isAnimating = false;
            this.checkBattleEnd();
        }, 400 / this.battleSpeed);
    }
    
    // 执行技能效果
    executeSkillEffects(skill) {
        skill.effects.forEach(effect => {
            switch (effect.type) {
                case 'damage':
                    this.executeDamageEffect(effect);
                    break;
                case 'heal':
                    this.executeHealEffect(effect);
                    break;
                case 'buff':
                    this.executeBuffEffect(effect);
                    break;
                case 'debuff':
                    this.executeDebuffEffect(effect);
                    break;
            }
        });
        
        // 处理连击
        const damageEffect = skill.effects.find(e => e.type === 'damage');
        if (damageEffect && damageEffect.times > 1) {
            for (let i = 1; i < damageEffect.times; i++) {
                setTimeout(() => {
                    this.executeDamageEffect(damageEffect, true);
                }, 200 * i / this.battleSpeed);
            }
        }
    }
    
    // 执行伤害效果
    executeDamageEffect(effect, isMultiHit = false) {
        const targets = effect.target === 'all_enemy' ? 
            this.enemies.filter(e => e.hp > 0) :
            [this.enemies[this.selectedTarget]].filter(e => e);
        
        targets.forEach(target => {
            if (!target || target.hp <= 0) return;
            
            const isCrit = Utils.rollCrit(this.player.crit);
            const critBonus = isCrit ? 1.5 : 1;
            
            let damage;
            if (effect.valueType === 'attack') {
                damage = Utils.calculateDamage(this.player.attack, target.defense, critBonus);
            } else {
                damage = Utils.calculateDamage(this.player.maxMp * 0.5, target.defense, critBonus);
            }
            
            damage = Math.max(1, Math.floor(damage * effect.value));
            target.hp = Math.max(0, target.hp - damage);
            
            this.actionLog.push({
                type: 'skill_damage',
                skillName: SKILLS[this.selectedSkill?.id]?.name || '技能',
                damage: damage,
                target: target.name,
                crit: isCrit
            });
            
            // 添加伤害数字动画
            this.addAnimation({
                type: 'damage_number',
                value: damage,
                target: this.enemies.indexOf(target),
                isCrit: isCrit,
                duration: 60
            });
        });
    }
    
    // 执行治疗效果
    executeHealEffect(effect) {
        let healAmount;
        if (effect.valueType === 'maxHp') {
            healAmount = Math.floor(this.player.maxHp * effect.value);
        } else {
            healAmount = Math.floor(effect.value);
        }
        
        this.player.hp = Math.min(this.player.maxHp, this.player.hp + healAmount);
        
        this.actionLog.push({
            type: 'heal',
            amount: healAmount,
            target: this.player.name
        });
        
        this.addAnimation({
            type: 'heal_effect',
            target: 'player',
            duration: 30
        });
    }
    
    // 执行增益效果
    executeBuffEffect(effect) {
        const buff = {
            stat: effect.stat,
            value: effect.value,
            duration: effect.duration
        };
        
        if (effect.target === 'self') {
            this.player.buffs = this.player.buffs || [];
            this.player.buffs.push(buff);
        }
        
        this.actionLog.push({
            type: 'buff',
            stat: effect.stat,
            value: effect.value,
            duration: effect.duration,
            target: effect.target === 'self' ? this.player.name : '敌人'
        });
    }
    
    // 执行debuff效果
    executeDebuffEffect(effect) {
        if (effect.target === 'enemy') {
            const target = this.enemies[this.selectedTarget];
            if (target && Math.random() < (effect.chance || 1)) {
                target.debuffs = target.debuffs || [];
                target.debuffs.push({
                    stat: effect.stat,
                    value: effect.value,
                    duration: effect.duration
                });
                
                this.actionLog.push({
                    type: 'debuff',
                    stat: effect.stat,
                    value: effect.value,
                    duration: effect.duration,
                    target: target.name
                });
            }
        }
    }
    
    // 计算玩家伤害
    calculatePlayerDamage(target) {
        const isCrit = Utils.rollCrit(this.player.crit);
        const critBonus = isCrit ? 1.5 : 1;
        const damage = Utils.calculateDamage(this.player.attack, target.defense, critBonus);
        
        // 添加伤害数字动画
        this.addAnimation({
            type: 'damage_number',
            value: damage,
            target: this.selectedTarget,
            isCrit: isCrit,
            duration: 60
        });
        
        return damage;
    }
    
    // 敌人回合
    enemyTurn() {
        this.phase = 'enemy_turn';
        
        const aliveEnemies = this.enemies.filter(e => e.hp > 0);
        if (aliveEnemies.length === 0) {
            this.phase = 'victory';
            return;
        }
        
        let turnIndex = 0;
        const executeEnemyTurn = () => {
            if (turnIndex >= aliveEnemies.length) {
                this.endEnemyTurn();
                return;
            }
            
            const enemy = aliveEnemies[turnIndex];
            if (enemy.hp > 0 && !enemy.isStunned) {
                this.executeEnemyAction(enemy, () => {
                    turnIndex++;
                    setTimeout(executeEnemyTurn, 300 / this.battleSpeed);
                });
            } else {
                turnIndex++;
                setTimeout(executeEnemyTurn, 100 / this.battleSpeed);
            }
        };
        
        executeEnemyTurn();
    }
    
    // 执行敌人动作
    executeEnemyAction(enemy, callback) {
        this.isAnimating = true;
        
        // 简单的AI：70%概率普通攻击，30%概率使用技能
        const useSkill = enemy.skills && Math.random() < 0.3;
        
        this.addAnimation({
            type: 'enemy_attack',
            enemyIndex: this.enemies.indexOf(enemy),
            duration: 25
        });
        
        setTimeout(() => {
            let damage;
            if (useSkill && enemy.skills.length > 0) {
                // 使用技能
                const skillId = enemy.skills[Math.floor(Math.random() * enemy.skills.length)];
                damage = this.calculateEnemyDamage(enemy, 1.3);
                
                this.actionLog.push({
                    type: 'enemy_skill',
                    skillName: skillId,
                    damage: damage,
                    target: this.player.name
                });
            } else {
                damage = this.calculateEnemyDamage(enemy, 1.0);
                
                this.actionLog.push({
                    type: 'enemy_attack',
                    damage: damage,
                    target: this.player.name
                });
            }
            
            // 检查闪避
            if (Utils.rollDodge(this.player.dodge)) {
                this.actionLog.push({
                    type: 'dodge',
                    target: this.player.name
                });
                damage = 0;
            }
            
            this.player.hp = Math.max(0, this.player.hp - damage);
            
            this.isAnimating = false;
            callback();
        }, 250 / this.battleSpeed);
    }
    
    // 计算敌人伤害
    calculateEnemyDamage(enemy, multiplier = 1) {
        const damage = Utils.calculateDamage(enemy.attack * multiplier, this.player.defense);
        return damage;
    }
    
    // 结束敌人回合
    endEnemyTurn() {
        // 减少BUFF持续时间
        if (this.player.buffs) {
            this.player.buffs = this.player.buffs.filter(b => {
                b.duration--;
                return b.duration > 0;
            });
        }
        
        // 敌人减少debuff
        this.enemies.forEach(enemy => {
            if (enemy.debuffs) {
                enemy.debuffs = enemy.debuffs.filter(d => {
                    d.duration--;
                    return d.duration > 0;
                });
            }
            if (enemy.isStunned) {
                enemy.isStunned = false;
            }
        });
        
        this.checkBattleEnd();
    }
    
    // 检查战斗是否结束
    checkBattleEnd() {
        const aliveEnemies = this.enemies.filter(e => e.hp > 0);
        
        if (aliveEnemies.length === 0) {
            this.phase = 'victory';
            this.calculateRewards();
        } else if (this.player.hp <= 0) {
            this.phase = 'defeat';
        } else {
            this.phase = 'player_turn';
        }
    }
    
    // 计算奖励
    calculateRewards() {
        this.rewards = {
            exp: 0,
            gold: 0,
            items: []
        };
        
        this.enemies.forEach(enemy => {
            this.rewards.exp += enemy.exp;
            this.rewards.gold += enemy.gold;
            
            // 检查掉落
            if (enemy.loot) {
                enemy.loot.forEach(loot => {
                    if (Math.random() < loot.chance) {
                        this.rewards.items.push({
                            ...ITEMS[loot.itemId],
                            amount: loot.amount
                        });
                    }
                });
            }
        });
    }
    
    // 添加动画
    addAnimation(anim) {
        this.animations.push({
            ...anim,
            startTime: Date.now(),
            frame: 0
        });
    }
    
    // 更新动画
    updateAnimations() {
        const now = Date.now();
        this.animations = this.animations.filter(anim => {
            const elapsed = now - anim.startTime;
            anim.frame = Math.floor(elapsed / 16);
            return anim.frame < anim.duration;
        });
    }
    
    // 获取敌人数量
    get enemyCount() {
        return this.enemies.filter(e => e.hp > 0).length;
    }
    
    // 获取玩家属性加成
    getPlayerBuffedStat(stat) {
        let value = this.player[stat] || 0;
        if (this.player.buffs) {
            this.player.buffs.forEach(buff => {
                if (buff.stat === stat) {
                    value *= (1 + buff.value);
                }
            });
        }
        return Math.floor(value);
    }
}

if (typeof module !== 'undefined' && module.exports) {
    module.exports = Battle;
}
