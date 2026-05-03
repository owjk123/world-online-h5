// 工具函数
const Utils = {
    // 随机整数
    randomInt: (min, max) => Math.floor(Math.random() * (max - min + 1)) + min,
    
    // 随机浮点数
    randomFloat: (min, max) => Math.random() * (max - min) + min,
    
    // 随机选择数组元素
    randomChoice: (arr) => arr[Math.floor(Math.random() * arr.length)],
    
    // 计算暴击
    rollCrit: (critRate) => Math.random() * 100 < critRate,
    
    // 计算闪避
    rollDodge: (dodgeRate) => Math.random() * 100 < dodgeRate,
    
    // 计算伤害
    calculateDamage: (attack, defense, critBonus = 1, variance = 0.1) => {
        const baseDamage = attack - defense * 0.5;
        const varianceAmount = baseDamage * variance * (Math.random() * 2 - 1);
        return Math.max(1, Math.floor(baseDamage + varianceAmount) * critBonus);
    },
    
    // 计算经验值需求
    expForLevel: (level) => Math.floor(100 * Math.pow(level, 1.5)),
    
    // 格式化数字
    formatNumber: (num) => {
        if (num >= 1000000) return (num / 1000000).toFixed(1) + 'M';
        if (num >= 1000) return (num / 1000).toFixed(1) + 'K';
        return num.toString();
    },
    
    // 格式化时间
    formatTime: (seconds) => {
        const h = Math.floor(seconds / 3600);
        const m = Math.floor((seconds % 3600) / 60);
        const s = seconds % 60;
        if (h > 0) return `${h}小时${m}分钟`;
        if (m > 0) return `${m}分钟${s}秒`;
        return `${s}秒`;
    },
    
    // 深拷贝
    deepClone: (obj) => JSON.parse(JSON.stringify(obj)),
    
    // 存储到localStorage
    saveToStorage: (key, data) => {
        try {
            localStorage.setItem(key, JSON.stringify(data));
            return true;
        } catch (e) {
            console.error('Failed to save to storage:', e);
            return false;
        }
    },
    
    // 从localStorage读取
    loadFromStorage: (key, defaultValue = null) => {
        try {
            const data = localStorage.getItem(key);
            return data ? JSON.parse(data) : defaultValue;
        } catch (e) {
            console.error('Failed to load from storage:', e);
            return defaultValue;
        }
    },
    
    // 从localStorage删除
    removeFromStorage: (key) => {
        try {
            localStorage.removeItem(key);
            return true;
        } catch (e) {
            return false;
        }
    },
    
    // 生成唯一ID
    generateId: () => Date.now().toString(36) + Math.random().toString(36).substr(2, 9),
    
    // 计算距离
    distance: (x1, y1, x2, y2) => Math.sqrt(Math.pow(x2 - x1, 2) + Math.pow(y2 - y1, 2)),
    
    // 角度转弧度
    degToRad: (deg) => deg * Math.PI / 180,
    
    // 弧度转角度
    radToDeg: (rad) => rad * 180 / Math.PI,
    
    // 限制数值范围
    clamp: (value, min, max) => Math.max(min, Math.min(max, value)),
    
    // 平滑过渡
    lerp: (start, end, t) => start + (end - start) * t,
    
    // 颜色混合
    lerpColor: (color1, color2, t) => {
        const c1 = Utils.hexToRgb(color1);
        const c2 = Utils.hexToRgb(color2);
        const r = Math.round(Utils.lerp(c1.r, c2.r, t));
        const g = Math.round(Utils.lerp(c1.g, c2.g, t));
        const b = Math.round(Utils.lerp(c1.b, c2.b, t));
        return `rgb(${r},${g},${b})`;
    },
    
    // HEX转RGB
    hexToRgb: (hex) => {
        const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
        return result ? {
            r: parseInt(result[1], 16),
            g: parseInt(result[2], 16),
            b: parseInt(result[3], 16)
        } : { r: 0, g: 0, b: 0 };
    },
    
    // RGB转HEX
    rgbToHex: (r, g, b) => '#' + [r, g, b].map(x => {
        const hex = Math.round(x).toString(16);
        return hex.length === 1 ? '0' + hex : hex;
    }).join(''),
    
    // 获取今天剩余秒数
    getSecondsUntilMidnight: () => {
        const now = new Date();
        const midnight = new Date(now);
        midnight.setHours(24, 0, 0, 0);
        return Math.floor((midnight - now) / 1000);
    },
    
    // 数组打乱
    shuffle: (arr) => {
        const result = [...arr];
        for (let i = result.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [result[i], result[j]] = [result[j], result[i]];
        }
        return result;
    },
    
    // 防抖
    debounce: (fn, delay) => {
        let timeoutId;
        return (...args) => {
            clearTimeout(timeoutId);
            timeoutId = setTimeout(() => fn(...args), delay);
        };
    },
    
    // 节流
    throttle: (fn, limit) => {
        let inThrottle;
        return (...args) => {
            if (!inThrottle) {
                fn(...args);
                inThrottle = true;
                setTimeout(() => inThrottle = false, limit);
            }
        };
    },
    
    // 获取今天日期字符串
    getTodayString: () => {
        const now = new Date();
        return `${now.getFullYear()}-${now.getMonth() + 1}-${now.getDate()}`;
    }
};

// 导出
if (typeof module !== 'undefined' && module.exports) {
    module.exports = Utils;
}
