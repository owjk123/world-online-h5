// 触摸控制系统
class TouchController {
    constructor(game) {
        this.game = game;
        this.canvas = game.canvas;
        this.isTouchDevice = this.detectTouchDevice();
        
        // 移动状态
        this.moveDirection = { x: 0, y: 0 };
        this.moveInterval = null;
        this.moveSpeed = 150; // 毫秒每步
        
        // 滑动检测
        this.touchStartX = 0;
        this.touchStartY = 0;
        this.minSwipeDistance = 20;
        
        // 虚拟按键状态
        this.virtualButtons = {
            up: false,
            down: false,
            left: false,
            right: false,
            interact: false,
            menu: false
        };
        
        if (this.isTouchDevice) {
            this.init();
        }
    }
    
    detectTouchDevice() {
        return ('ontouchstart' in window) || 
               (navigator.maxTouchPoints > 0) || 
               (navigator.msMaxTouchPoints > 0);
    }
    
    init() {
        this.createVirtualControls();
        this.bindEvents();
        console.log('触摸控制器已初始化');
    }
    
    createVirtualControls() {
        // 创建控制器容器
        const controller = document.createElement('div');
        controller.id = 'touchController';
        controller.innerHTML = `
            <div class="dpad-container">
                <button class="dpad-btn dpad-up" data-direction="up">▲</button>
                <button class="dpad-btn dpad-left" data-direction="left">◄</button>
                <button class="dpad-btn dpad-center"></button>
                <button class="dpad-btn dpad-right" data-direction="right">►</button>
                <button class="dpad-btn dpad-down" data-direction="down">▼</button>
            </div>
            <div class="action-buttons">
                <button class="action-btn interact-btn" data-action="interact">交互</button>
                <button class="action-btn menu-btn" data-action="menu">菜单</button>
            </div>
        `;
        
        // 插入到游戏容器之后
        const gameContainer = document.getElementById('gameContainer');
        if (gameContainer) {
            gameContainer.appendChild(controller);
        }
        
        // 添加样式
        this.injectStyles();
    }
    
    injectStyles() {
        const style = document.createElement('style');
        style.textContent = `
            #touchController {
                display: none;
                position: fixed;
                bottom: 0;
                left: 0;
                right: 0;
                height: 180px;
                background: linear-gradient(to top, rgba(0,0,0,0.8), transparent);
                padding: 10px 20px;
                z-index: 99;
                touch-action: none;
                user-select: none;
                -webkit-user-select: none;
            }
            
            /* 触摸设备显示控制器 */
            @media (pointer: coarse), (hover: none) {
                #touchController {
                    display: flex !important;
                    justify-content: space-between;
                    align-items: flex-end;
                }
                
                #footer {
                    display: none !important;
                }
                
                #helpTip {
                    display: none !important;
                }
            }
            
            /* 横屏模式 */
            @media (orientation: landscape) and (max-height: 500px) {
                #touchController {
                    height: 120px;
                    flex-direction: row;
                    justify-content: space-between;
                }
            }
            
            .dpad-container {
                position: relative;
                width: 140px;
                height: 140px;
            }
            
            .dpad-btn {
                position: absolute;
                width: 44px;
                height: 44px;
                background: rgba(40, 40, 60, 0.8);
                border: 3px solid #4a4a6a;
                border-radius: 8px;
                color: #ffffff;
                font-size: 16px;
                display: flex;
                align-items: center;
                justify-content: center;
                cursor: pointer;
                touch-action: none;
                user-select: none;
                -webkit-user-select: none;
                -webkit-tap-highlight-color: transparent;
                transition: transform 0.1s, background 0.1s;
                box-shadow: 0 4px 8px rgba(0,0,0,0.4), inset 0 1px 0 rgba(255,255,255,0.1);
            }
            
            .dpad-btn:active, .dpad-btn.active {
                background: rgba(52, 152, 219, 0.8);
                transform: scale(0.95);
                border-color: #3498db;
            }
            
            .dpad-up {
                top: 0;
                left: 50%;
                transform: translateX(-50%);
            }
            .dpad-up:active, .dpad-up.active {
                transform: translateX(-50%) scale(0.95);
            }
            
            .dpad-down {
                bottom: 0;
                left: 50%;
                transform: translateX(-50%);
            }
            .dpad-down:active, .dpad-down.active {
                transform: translateX(-50%) scale(0.95);
            }
            
            .dpad-left {
                left: 0;
                top: 50%;
                transform: translateY(-50%);
            }
            .dpad-left:active, .dpad-left.active {
                transform: translateY(-50%) scale(0.95);
            }
            
            .dpad-right {
                right: 0;
                top: 50%;
                transform: translateY(-50%);
            }
            .dpad-right:active, .dpad-right.active {
                transform: translateY(-50%) scale(0.95);
            }
            
            .dpad-center {
                left: 50%;
                top: 50%;
                transform: translate(-50%, -50%);
                width: 36px;
                height: 36px;
                background: rgba(20, 20, 30, 0.8);
                cursor: default;
            }
            
            .action-buttons {
                display: flex;
                flex-direction: column;
                gap: 10px;
                margin-bottom: 10px;
            }
            
            .action-btn {
                width: 70px;
                height: 50px;
                background: rgba(40, 40, 60, 0.8);
                border: 3px solid #4a4a6a;
                border-radius: 10px;
                color: #ffffff;
                font-size: 14px;
                font-family: 'Courier New', monospace;
                cursor: pointer;
                touch-action: none;
                user-select: none;
                -webkit-user-select: none;
                -webkit-tap-highlight-color: transparent;
                transition: transform 0.1s, background 0.1s;
                box-shadow: 0 4px 8px rgba(0,0,0,0.4), inset 0 1px 0 rgba(255,255,255,0.1);
            }
            
            .action-btn:active, .action-btn.active {
                transform: scale(0.95);
            }
            
            .interact-btn {
                border-color: #27ae60;
            }
            .interact-btn:active, .interact-btn.active {
                background: rgba(39, 174, 96, 0.6);
                border-color: #27ae60;
            }
            
            .menu-btn {
                border-color: #e67e22;
            }
            .menu-btn:active, .menu-btn.active {
                background: rgba(230, 126, 34, 0.6);
                border-color: #e67e22;
            }
            
            /* 横屏模式调整 */
            @media (orientation: landscape) and (max-height: 500px) {
                .dpad-container {
                    width: 120px;
                    height: 100px;
                }
                
                .dpad-btn {
                    width: 36px;
                    height: 36px;
                    font-size: 14px;
                }
                
                .action-btn {
                    width: 60px;
                    height: 40px;
                    font-size: 12px;
                }
            }
        `;
        document.head.appendChild(style);
    }
    
    bindEvents() {
        // 方向键事件
        const dpadButtons = document.querySelectorAll('.dpad-btn[data-direction]');
        dpadButtons.forEach(btn => {
            const direction = btn.dataset.direction;
            
            // 触摸开始
            btn.addEventListener('touchstart', (e) => {
                e.preventDefault();
                this.startMove(direction);
                btn.classList.add('active');
            }, { passive: false });
            
            // 触摸结束
            btn.addEventListener('touchend', (e) => {
                e.preventDefault();
                this.stopMove(direction);
                btn.classList.remove('active');
            }, { passive: false });
            
            // 触摸取消
            btn.addEventListener('touchcancel', (e) => {
                this.stopMove(direction);
                btn.classList.remove('active');
            });
            
            // 鼠标支持（用于测试）
            btn.addEventListener('mousedown', (e) => {
                e.preventDefault();
                this.startMove(direction);
                btn.classList.add('active');
            });
            
            btn.addEventListener('mouseup', (e) => {
                this.stopMove(direction);
                btn.classList.remove('active');
            });
            
            btn.addEventListener('mouseleave', (e) => {
                if (this.virtualButtons[direction]) {
                    this.stopMove(direction);
                    btn.classList.remove('active');
                }
            });
        });
        
        // 动作按钮事件
        const actionButtons = document.querySelectorAll('.action-btn[data-action]');
        actionButtons.forEach(btn => {
            const action = btn.dataset.action;
            
            btn.addEventListener('touchstart', (e) => {
                e.preventDefault();
                this.triggerAction(action);
                btn.classList.add('active');
            }, { passive: false });
            
            btn.addEventListener('touchend', (e) => {
                e.preventDefault();
                btn.classList.remove('active');
            }, { passive: false });
            
            btn.addEventListener('touchcancel', (e) => {
                btn.classList.remove('active');
            });
            
            // 鼠标支持
            btn.addEventListener('mousedown', (e) => {
                e.preventDefault();
                this.triggerAction(action);
                btn.classList.add('active');
            });
            
            btn.addEventListener('mouseup', (e) => {
                btn.classList.remove('active');
            });
        });
        
        // Canvas 触摸事件 - 点击移动
        this.canvas.addEventListener('touchstart', (e) => {
            e.preventDefault();
            if (e.touches.length === 1) {
                this.touchStartX = e.touches[0].clientX;
                this.touchStartY = e.touches[0].clientY;
            }
        }, { passive: false });
        
        this.canvas.addEventListener('touchend', (e) => {
            e.preventDefault();
            if (e.changedTouches.length === 1) {
                const touchEndX = e.changedTouches[0].clientX;
                const touchEndY = e.changedTouches[0].clientY;
                
                const deltaX = touchEndX - this.touchStartX;
                const deltaY = touchEndY - this.touchStartY;
                
                const distance = Math.sqrt(deltaX * deltaX + deltaY * deltaY);
                
                // 如果是点击（距离很小），则移动到点击位置
                if (distance < this.minSwipeDistance) {
                    this.handleCanvasTap(e.changedTouches[0]);
                } else {
                    // 滑动操作
                    this.handleCanvasSwipe(deltaX, deltaY);
                }
            }
        }, { passive: false });
        
        // 防止页面滚动
        document.addEventListener('touchmove', (e) => {
            if (e.target.closest('#touchController') || e.target === this.canvas) {
                e.preventDefault();
            }
        }, { passive: false });
        
        // 防止双击缩放
        let lastTouchEnd = 0;
        document.addEventListener('touchend', (e) => {
            const now = Date.now();
            if (now - lastTouchEnd <= 300) {
                e.preventDefault();
            }
            lastTouchEnd = now;
        }, { passive: false });
    }
    
    startMove(direction) {
        this.virtualButtons[direction] = true;
        
        // 立即执行一次移动
        this.executeMove(direction);
        
        // 设置连续移动
        if (this.moveInterval) {
            clearInterval(this.moveInterval);
        }
        
        this.moveInterval = setInterval(() => {
            if (this.virtualButtons[direction]) {
                this.executeMove(direction);
            }
        }, this.moveSpeed);
    }
    
    stopMove(direction) {
        this.virtualButtons[direction] = false;
        
        // 检查是否还有其他方向键被按住
        if (!this.virtualButtons.up && !this.virtualButtons.down && 
            !this.virtualButtons.left && !this.virtualButtons.right) {
            if (this.moveInterval) {
                clearInterval(this.moveInterval);
                this.moveInterval = null;
            }
        } else {
            // 切换到其他方向
            if (this.virtualButtons.up) this.executeMove('up');
            else if (this.virtualButtons.down) this.executeMove('down');
            else if (this.virtualButtons.left) this.executeMove('left');
            else if (this.virtualButtons.right) this.executeMove('right');
        }
    }
    
    executeMove(direction) {
        if (!this.game || !this.game.ui) return;
        
        // 在对话或战斗状态不移动
        if (this.game.ui.isDialogActive || this.game.battle) return;
        
        switch(direction) {
            case 'up':
                this.game.movePlayer(0, -1);
                break;
            case 'down':
                this.game.movePlayer(0, 1);
                break;
            case 'left':
                this.game.movePlayer(-1, 0);
                break;
            case 'right':
                this.game.movePlayer(1, 0);
                break;
        }
    }
    
    triggerAction(action) {
        if (!this.game || !this.game.ui) return;
        
        switch(action) {
            case 'interact':
                this.game.interact();
                break;
            case 'menu':
                this.game.ui.currentScreen = 'menu';
                this.game.ui.subScreen = 'inventory';
                break;
        }
    }
    
    handleCanvasTap(touch) {
        if (!this.game || !this.game.ui) return;
        
        const rect = this.canvas.getBoundingClientRect();
        const x = touch.clientX - rect.left;
        const y = touch.clientY - rect.top;
        
        // 计算画布上的相对坐标
        const scaleX = this.canvas.width / rect.width;
        const scaleY = this.canvas.height / rect.height;
        const canvasX = x * scaleX;
        const canvasY = y * scaleY;
        
        // 在对话状态，点击继续对话
        if (this.game.ui.isDialogActive) {
            this.game.ui.advanceDialog();
            return;
        }
        
        // 在战斗状态，忽略Canvas点击（使用UI按钮）
        if (this.game.battle) {
            return;
        }
        
        // 游戏状态：尝试移动到点击位置
        if (this.game.player && this.game.currentMap) {
            const tileSize = 16 * 2; // 32px (根据Renderer初始化)
            const playerTileX = this.game.player.x;
            const playerTileY = this.game.player.y;
            
            // 计算点击的瓦片坐标
            const clickTileX = Math.floor(canvasX / tileSize);
            const clickTileY = Math.floor(canvasY / tileSize);
            
            // 计算方向
            const dx = clickTileX - playerTileX;
            const dy = clickTileY - playerTileY;
            
            // 向点击方向移动一步
            if (Math.abs(dx) >= Math.abs(dy)) {
                if (dx !== 0) {
                    this.game.movePlayer(dx > 0 ? 1 : -1, 0);
                }
            } else {
                if (dy !== 0) {
                    this.game.movePlayer(0, dy > 0 ? 1 : -1);
                }
            }
        }
    }
    
    handleCanvasSwipe(deltaX, deltaY) {
        if (!this.game || !this.game.ui) return;
        
        // 在对话或战斗状态不响应滑动
        if (this.game.ui.isDialogActive || this.game.battle) return;
        
        const threshold = 30;
        
        if (Math.abs(deltaX) > Math.abs(deltaY)) {
            // 水平滑动
            if (deltaX > threshold) {
                this.game.movePlayer(1, 0);
            } else if (deltaX < -threshold) {
                this.game.movePlayer(-1, 0);
            }
        } else {
            // 垂直滑动
            if (deltaY > threshold) {
                this.game.movePlayer(0, 1);
            } else if (deltaY < -threshold) {
                this.game.movePlayer(0, -1);
            }
        }
    }
    
    // 隐藏/显示控制器
    show() {
        const controller = document.getElementById('touchController');
        if (controller) {
            controller.style.display = 'flex';
        }
    }
    
    hide() {
        const controller = document.getElementById('touchController');
        if (controller) {
            controller.style.display = 'none';
        }
    }
    
    // 销毁
    destroy() {
        if (this.moveInterval) {
            clearInterval(this.moveInterval);
        }
        
        const controller = document.getElementById('touchController');
        if (controller) {
            controller.remove();
        }
    }
}

// 初始化触摸控制器
window.addEventListener('DOMContentLoaded', () => {
    // 等待游戏初始化
    const checkGame = setInterval(() => {
        if (window.game && window.game.ui) {
            clearInterval(checkGame);
            window.touchController = new TouchController(window.game);
        }
    }, 100);
    
    // 超时保护
    setTimeout(() => clearInterval(checkGame), 5000);
});
