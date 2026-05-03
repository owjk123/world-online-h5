// 像素风渲染引擎
const Renderer = {
    canvas: null,
    ctx: null,
    width: 0,
    height: 0,
    scale: 2,
    pixelSize: 2,
    
    // 初始化
    init(canvas, width, height, scale = 2) {
        this.canvas = canvas;
        this.ctx = canvas.getContext('2d');
        this.width = width;
        this.height = height;
        this.scale = scale;
        this.pixelSize = scale;
        
        canvas.width = width * scale;
        canvas.height = height * scale;
        canvas.style.width = width + 'px';
        canvas.style.height = height + 'px';
        
        this.ctx.imageSmoothingEnabled = false;
        this.ctx.scale(scale, scale);
    },
    
    // 清除画布
    clear(color = '#1a1a2e') {
        this.ctx.fillStyle = color;
        this.ctx.fillRect(0, 0, this.width, this.height);
    },
    
    // 绘制像素
    drawPixel(x, y, color) {
        this.ctx.fillStyle = color;
        this.ctx.fillRect(Math.floor(x), Math.floor(y), this.pixelSize, this.pixelSize);
    },
    
    // 绘制矩形
    drawRect(x, y, w, h, color, filled = true) {
        this.ctx.fillStyle = color;
        if (filled) {
            this.ctx.fillRect(Math.floor(x), Math.floor(y), w, h);
        } else {
            this.ctx.strokeStyle = color;
            this.ctx.strokeRect(Math.floor(x), Math.floor(y), w, h);
        }
    },
    
    // 绘制文字
    drawText(text, x, y, color = '#ffffff', fontSize = 8, align = 'left') {
        this.ctx.fillStyle = color;
        this.ctx.font = `${fontSize * this.scale}px monospace`;
        this.ctx.textAlign = align;
        this.ctx.textBaseline = 'top';
        this.ctx.fillText(text, Math.floor(x), Math.floor(y));
    },
    
    // 绘制居中文字
    drawTextCenter(text, x, y, color = '#ffffff', fontSize = 8) {
        this.ctx.fillStyle = color;
        this.ctx.font = `bold ${fontSize * this.scale}px monospace`;
        this.ctx.textAlign = 'center';
        this.ctx.textBaseline = 'middle';
        this.ctx.fillText(text, Math.floor(x), Math.floor(y));
    },
    
    // 绘制像素角色
    drawPixelCharacter(x, y, classId, direction = 'down', frame = 0) {
        const colors = {
            warrior: { primary: '#e74c3c', secondary: '#c0392b', skin: '#f5cba7', hair: '#6e2f1a' },
            mage: { primary: '#9b59b6', secondary: '#8e44ad', skin: '#f5cba7', hair: '#5d4e6d' },
            xia: { primary: '#27ae60', secondary: '#1e8449', skin: '#f5cba7', hair: '#2c3e50' },
            cultivator: { primary: '#3498db', secondary: '#2980b9', skin: '#f5cba7', hair: '#34495e' }
        };
        
        const c = colors[classId] || colors.warrior;
        const p = this.pixelSize;
        
        // 简化角色：8x12像素
        const sprite = this.getCharacterSprite(classId, direction, frame);
        sprite.forEach((row, py) => {
            row.forEach((pixel, px) => {
                if (pixel !== 0) {
                    let color = c.primary;
                    if (pixel === 2) color = c.secondary;
                    if (pixel === 3) color = c.skin;
                    if (pixel === 4) color = c.hair;
                    this.ctx.fillStyle = color;
                    this.ctx.fillRect(Math.floor(x + px * p), Math.floor(y + py * p), p, p);
                }
            });
        });
    },
    
    // 获取角色像素数据
    getCharacterSprite(classId, direction, frame) {
        // 基础角色模板 (8x12)
        const base = [
            [0,0,0,3,3,0,0,0],
            [0,0,3,3,3,3,0,0],
            [0,3,3,3,3,3,3,0],
            [0,0,4,4,4,4,0,0],
            [0,3,3,3,3,3,3,0],
            [0,3,3,1,1,3,3,0],
            [0,3,3,3,3,3,3,0],
            [0,0,3,3,3,3,0,0],
            [0,0,1,1,1,1,0,0],
            [0,0,1,1,1,1,0,0],
            [0,0,1,1,1,1,0,0],
            [0,0,1,1,1,1,0,0]
        ];
        
        // 动画帧（简单呼吸效果）
        if (frame % 2 === 1) {
            base[5][3] = 2;
            base[5][4] = 2;
        }
        
        return base;
    },
    
    // 绘制像素怪物
    drawPixelEnemy(x, y, enemyId, frame = 0) {
        const p = this.pixelSize;
        const sprite = this.getEnemySprite(enemyId, frame);
        
        sprite.forEach((row, py) => {
            row.forEach((pixel, px) => {
                if (pixel !== 0) {
                    let color;
                    switch(pixel) {
                        case 1: color = '#e74c3c'; break; // 主体
                        case 2: color = '#c0392b'; break; // 深色
                        case 3: color = '#f39c12'; break; // 高光
                        case 4: color = '#ffffff'; break; // 眼睛
                        default: color = '#2ecc71';
                    }
                    this.ctx.fillStyle = color;
                    this.ctx.fillRect(Math.floor(x + px * p), Math.floor(y + py * p), p, p);
                }
            });
        });
    },
    
    // 获取怪物像素数据
    getEnemySprite(enemyId, frame) {
        const sprites = {
            slime: [
                [0,0,0,1,1,0,0,0],
                [0,0,1,1,1,1,0,0],
                [0,1,1,2,2,1,1,0],
                [1,1,1,1,1,1,1,1],
                [1,1,1,1,1,1,1,1],
                [1,1,2,1,1,2,1,1],
                [0,1,1,1,1,1,1,0],
                [0,0,1,1,1,1,0,0]
            ],
            goblin: [
                [0,0,4,0,0,4,0,0],
                [0,3,3,3,3,3,3,0],
                [0,2,2,2,2,2,2,0],
                [0,0,1,1,1,1,0,0],
                [0,1,1,1,1,1,1,0],
                [0,1,2,1,1,2,1,0],
                [0,1,1,1,1,1,1,0],
                [0,0,1,1,1,1,0,0],
                [0,0,1,0,0,1,0,0],
                [0,0,1,0,0,1,0,0],
                [0,0,1,0,0,1,0,0]
            ],
            dragon: [
                [0,1,0,0,0,0,1,0],
                [0,0,1,1,1,1,0,0],
                [0,1,1,3,3,1,1,0],
                [1,1,1,1,1,1,1,1],
                [1,2,1,1,1,1,2,1],
                [1,1,1,1,1,1,1,1],
                [0,1,1,1,1,1,1,0],
                [0,0,1,0,0,1,0,0],
                [0,0,1,0,0,1,0,0]
            ],
            skeleton: [
                [0,0,0,4,4,0,0,0],
                [0,0,4,4,4,4,0,0],
                [0,0,1,1,1,1,0,0],
                [0,0,1,1,1,1,0,0],
                [0,0,1,1,1,1,0,0],
                [0,1,1,0,0,1,1,0],
                [0,1,1,0,0,1,1,0],
                [0,0,1,0,0,1,0,0],
                [0,0,1,0,0,1,0,0],
                [0,0,1,0,0,1,0,0]
            ],
            wolf: [
                [0,1,1,0,0,1,1,0],
                [0,1,1,1,1,1,1,0],
                [1,1,2,1,1,2,1,1],
                [1,1,1,1,1,1,1,1],
                [1,1,1,1,1,1,1,1],
                [0,1,1,1,1,1,1,0],
                [0,0,1,1,1,1,0,0],
                [0,0,1,1,1,1,0,0]
            ]
        };
        
        return sprites[enemyId] || sprites.slime;
    },
    
    // 绘制NPC
    drawNPC(x, y, npcId, frame = 0) {
        const colors = {
            elder: { primary: '#8e44ad', secondary: '#7d3c98', skin: '#f5cba7' },
            merchant: { primary: '#f39c12', secondary: '#d68910', skin: '#f5cba7' },
            blacksmith: { primary: '#5d6d7e', secondary: '#4a5568', skin: '#f5cba7' },
            master: { primary: '#c0392b', secondary: '#922b21', skin: '#f5cba7' }
        };
        
        const c = colors[npcId] || colors.merchant;
        const p = this.pixelSize;
        
        // NPC模板
        const sprite = [
            [0,0,0,3,3,0,0,0],
            [0,0,3,3,3,3,0,0],
            [0,3,3,3,3,3,3,0],
            [0,0,3,3,3,3,0,0],
            [0,3,3,3,3,3,3,0],
            [0,3,3,1,1,3,3,0],
            [0,3,3,3,3,3,3,0],
            [0,0,3,3,3,3,0,0],
            [0,0,1,1,1,1,0,0],
            [0,0,1,1,1,1,0,0],
            [0,0,1,1,1,1,0,0],
            [0,0,1,1,1,1,0,0]
        ];
        
        sprite.forEach((row, py) => {
            row.forEach((pixel, px) => {
                if (pixel !== 0) {
                    let color = c.primary;
                    if (pixel === 2) color = c.secondary;
                    if (pixel === 3) color = c.skin;
                    this.ctx.fillStyle = color;
                    this.ctx.fillRect(Math.floor(x + px * p), Math.floor(y + py * p), p, p);
                }
            });
        });
    },
    
    // 绘制血条
    drawHealthBar(x, y, width, current, max, color = '#e74c3c', bgColor = '#2c2c2c') {
        const height = 4;
        const ratio = Math.max(0, current / max);
        
        // 背景
        this.drawRect(x, y, width, height, bgColor);
        // 血条
        this.drawRect(x, y, width * ratio, height, color);
        // 边框
        this.drawRect(x, y, width, height, '#000000', false);
    },
    
    // 绘制魔法条
    drawManaBar(x, y, width, current, max) {
        this.drawHealthBar(x, y, width, current, max, '#3498db');
    },
    
    // 绘制经验条
    drawExpBar(x, y, width, current, max) {
        this.drawHealthBar(x, y, width, current, max, '#f1c40f');
    },
    
    // 绘制对话框
    drawDialogBox(x, y, width, height, title = '') {
        // 背景
        this.drawRect(x, y, width, height, '#1a1a2e', true);
        this.drawRect(x, y, width, height, '#4a4a6a', false);
        this.drawRect(x - 1, y - 1, width + 2, height + 2, '#2a2a4a', false);
        
        // 标题
        if (title) {
            this.drawText(title, x + 4, y + 4, '#f1c40f', 8);
        }
    },
    
    // 绘制按钮
    drawButton(x, y, width, height, text, selected = false) {
        const color = selected ? '#3498db' : '#2c3e50';
        const borderColor = selected ? '#5dade2' : '#4a4a6a';
        
        this.drawRect(x, y, width, height, color);
        this.drawRect(x, y, width, 2, borderColor);
        this.drawRect(x, y, 2, height, borderColor);
        this.drawRect(x + width - 2, y, 2, height, '#1a1a2e');
        this.drawRect(x, y + height - 2, width, 2, '#1a1a2e');
        
        this.drawTextCenter(text, x + width / 2, y + height / 2 - 4, '#ffffff', 8);
    },
    
    // 绘制粒子效果
    particles: [],
    addParticle(x, y, color, life = 30) {
        this.particles.push({
            x, y,
            vx: (Math.random() - 0.5) * 4,
            vy: (Math.random() - 0.5) * 4,
            color,
            life,
            maxLife: life,
            size: this.pixelSize
        });
    },
    
    updateParticles() {
        this.particles = this.particles.filter(p => {
            p.x += p.vx;
            p.y += p.vy;
            p.vy += 0.1; // 重力
            p.life--;
            return p.life > 0;
        });
    },
    
    drawParticles() {
        this.particles.forEach(p => {
            const alpha = p.life / p.maxLife;
            this.ctx.globalAlpha = alpha;
            this.drawRect(p.x, p.y, p.size, p.size, p.color);
        });
        this.ctx.globalAlpha = 1;
    },
    
    // 绘制攻击动画
    drawAttackEffect(x, y, type, frame) {
        const p = this.pixelSize;
        const colors = {
            physical: '#f39c12',
            fire: '#e74c3c',
            ice: '#3498db',
            lightning: '#f1c40f',
            magic: '#9b59b6',
            heal: '#2ecc71'
        };
        
        const color = colors[type] || colors.physical;
        
        if (frame < 5) {
            // 扩张效果
            const size = frame * 4 * p;
            this.ctx.globalAlpha = 1 - frame / 5;
            this.drawRect(x - size / 2, y - size / 2, size, size / 2, color);
            this.ctx.globalAlpha = 1;
        }
    },
    
    // 绘制伤害数字
    drawDamageNumber(x, y, damage, crit = false) {
        const text = crit ? `${damage}!` : `${damage}`;
        const color = crit ? '#f1c40f' : '#e74c3c';
        const size = crit ? 10 : 8;
        
        this.drawTextCenter(text, x, y, color, size);
    },
    
    // 绘制装备图标
    drawEquipmentIcon(x, y, type, quality) {
        const colors = {
            white: '#ffffff',
            green: '#2ecc71',
            blue: '#3498db',
            purple: '#9b59b6',
            orange: '#e67e22'
        };
        
        const color = colors[quality] || colors.white;
        const p = this.pixelSize;
        
        // 简化装备图标
        let shape;
        switch(type) {
            case 'weapon':
                shape = [[0,1,0,0],[0,1,0,0],[0,1,0,0],[0,1,0,0],[0,1,0,0]];
                break;
            case 'helmet':
                shape = [[0,1,1,0],[1,1,1,1],[1,1,1,1]];
                break;
            case 'chest':
                shape = [[0,1,1,0],[1,1,1,1],[1,1,1,1],[1,0,0,1]];
                break;
            default:
                shape = [[1,1,1],[1,1,1],[1,1,1]];
        }
        
        shape.forEach((row, py) => {
            row.forEach((pixel, px) => {
                if (pixel) {
                    this.ctx.fillStyle = color;
                    this.ctx.fillRect(x + px * p, y + py * p, p * 2, p * 2);
                }
            });
        });
    }
};

if (typeof module !== 'undefined' && module.exports) {
    module.exports = Renderer;
}
