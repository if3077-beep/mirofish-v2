/**
 * MiroFish Predictor - 音效系统
 * 使用 Web Audio API 生成丰富的音效
 */

class AudioSystem {
    constructor() {
        this.audioContext = null;
        this.masterGain = null;
        this.isEnabled = true;
        this.volume = 0.7;
        this.sounds = {};

        this.init();
    }

    init() {
        // 创建音频上下文（需要用户交互后才能启动）
        this.setupUserInteraction();
    }

    setupUserInteraction() {
        const startAudio = () => {
            if (!this.audioContext) {
                this.audioContext = new (window.AudioContext || window.webkitAudioContext)();
                this.masterGain = this.audioContext.createGain();
                this.masterGain.connect(this.audioContext.destination);
                this.masterGain.gain.value = this.volume;

                // 预生成所有音效
                this.pregenerateSounds();

                console.log('🔊 音频系统已初始化');
            }
            document.removeEventListener('click', startAudio);
            document.removeEventListener('touchstart', startAudio);
        };

        document.addEventListener('click', startAudio);
        document.addEventListener('touchstart', startAudio);
    }

    pregenerateSounds() {
        // 点击音效
        this.sounds.click = this.createClickSound();
        // 成功音效
        this.sounds.success = this.createSuccessSound();
        // 过渡音效
        this.sounds.transition = this.createTransitionSound();
        // 警告音效
        this.sounds.warning = this.createWarningSound();
        // 错误音效
        this.sounds.error = this.createErrorSound();
        // 打字音效
        this.sounds.type = this.createTypeSound();
        // 悬停音效
        this.sounds.hover = this.createHoverSound();
        // 展开音效
        this.sounds.expand = this.createExpandSound();
        // 收缩音效
        this.sounds.collapse = this.createCollapseSound();
        // 进度音效
        this.sounds.progress = this.createProgressSound();
        // 完成音效
        this.sounds.complete = this.createCompleteSound();
        // 脉冲音效
        this.sounds.pulse = this.createPulseSound();
        // 扫描音效
        this.sounds.scan = this.createScanSound();
        // 连接音效
        this.sounds.connect = this.createConnectSound();
        // 数据音效
        this.sounds.data = this.createDataSound();
    }

    createClickSound() {
        return () => {
            if (!this.isEnabled || !this.audioContext) return;

            const oscillator = this.audioContext.createOscillator();
            const gainNode = this.audioContext.createGain();

            oscillator.connect(gainNode);
            gainNode.connect(this.masterGain);

            oscillator.type = 'sine';
            oscillator.frequency.setValueAtTime(800, this.audioContext.currentTime);
            oscillator.frequency.exponentialRampToValueAtTime(600, this.audioContext.currentTime + 0.1);

            gainNode.gain.setValueAtTime(0.3, this.audioContext.currentTime);
            gainNode.gain.exponentialRampToValueAtTime(0.01, this.audioContext.currentTime + 0.1);

            oscillator.start(this.audioContext.currentTime);
            oscillator.stop(this.audioContext.currentTime + 0.1);
        };
    }

    createSuccessSound() {
        return () => {
            if (!this.isEnabled || !this.audioContext) return;

            const now = this.audioContext.currentTime;

            // 第一个音符
            const osc1 = this.audioContext.createOscillator();
            const gain1 = this.audioContext.createGain();
            osc1.connect(gain1);
            gain1.connect(this.masterGain);
            osc1.type = 'sine';
            osc1.frequency.setValueAtTime(523.25, now); // C5
            gain1.gain.setValueAtTime(0.3, now);
            gain1.gain.exponentialRampToValueAtTime(0.01, now + 0.15);
            osc1.start(now);
            osc1.stop(now + 0.15);

            // 第二个音符
            const osc2 = this.audioContext.createOscillator();
            const gain2 = this.audioContext.createGain();
            osc2.connect(gain2);
            gain2.connect(this.masterGain);
            osc2.type = 'sine';
            osc2.frequency.setValueAtTime(659.25, now + 0.1); // E5
            gain2.gain.setValueAtTime(0.3, now + 0.1);
            gain2.gain.exponentialRampToValueAtTime(0.01, now + 0.25);
            osc2.start(now + 0.1);
            osc2.stop(now + 0.25);

            // 第三个音符
            const osc3 = this.audioContext.createOscillator();
            const gain3 = this.audioContext.createGain();
            osc3.connect(gain3);
            gain3.connect(this.masterGain);
            osc3.type = 'sine';
            osc3.frequency.setValueAtTime(783.99, now + 0.2); // G5
            gain3.gain.setValueAtTime(0.3, now + 0.2);
            gain3.gain.exponentialRampToValueAtTime(0.01, now + 0.4);
            osc3.start(now + 0.2);
            osc3.stop(now + 0.4);
        };
    }

    createTransitionSound() {
        return () => {
            if (!this.isEnabled || !this.audioContext) return;

            const oscillator = this.audioContext.createOscillator();
            const gainNode = this.audioContext.createGain();

            oscillator.connect(gainNode);
            gainNode.connect(this.masterGain);

            oscillator.type = 'sine';
            oscillator.frequency.setValueAtTime(400, this.audioContext.currentTime);
            oscillator.frequency.exponentialRampToValueAtTime(800, this.audioContext.currentTime + 0.3);

            gainNode.gain.setValueAtTime(0.2, this.audioContext.currentTime);
            gainNode.gain.exponentialRampToValueAtTime(0.01, this.audioContext.currentTime + 0.3);

            oscillator.start(this.audioContext.currentTime);
            oscillator.stop(this.audioContext.currentTime + 0.3);
        };
    }

    createWarningSound() {
        return () => {
            if (!this.isEnabled || !this.audioContext) return;

            const now = this.audioContext.currentTime;

            // 警告音 - 两个快速的音符
            for (let i = 0; i < 2; i++) {
                const oscillator = this.audioContext.createOscillator();
                const gainNode = this.audioContext.createGain();

                oscillator.connect(gainNode);
                gainNode.connect(this.masterGain);

                oscillator.type = 'square';
                oscillator.frequency.setValueAtTime(440, now + i * 0.15);

                gainNode.gain.setValueAtTime(0.2, now + i * 0.15);
                gainNode.gain.exponentialRampToValueAtTime(0.01, now + i * 0.15 + 0.1);

                oscillator.start(now + i * 0.15);
                oscillator.stop(now + i * 0.15 + 0.1);
            }
        };
    }

    createErrorSound() {
        return () => {
            if (!this.isEnabled || !this.audioContext) return;

            const now = this.audioContext.currentTime;

            const oscillator = this.audioContext.createOscillator();
            const gainNode = this.audioContext.createGain();

            oscillator.connect(gainNode);
            gainNode.connect(this.masterGain);

            oscillator.type = 'sawtooth';
            oscillator.frequency.setValueAtTime(300, now);
            oscillator.frequency.exponentialRampToValueAtTime(100, now + 0.3);

            gainNode.gain.setValueAtTime(0.3, now);
            gainNode.gain.exponentialRampToValueAtTime(0.01, now + 0.3);

            oscillator.start(now);
            oscillator.stop(now + 0.3);
        };
    }

    createTypeSound() {
        return () => {
            if (!this.isEnabled || !this.audioContext) return;

            const oscillator = this.audioContext.createOscillator();
            const gainNode = this.audioContext.createGain();

            oscillator.connect(gainNode);
            gainNode.connect(this.masterGain);

            oscillator.type = 'sine';
            oscillator.frequency.setValueAtTime(600 + Math.random() * 200, this.audioContext.currentTime);

            gainNode.gain.setValueAtTime(0.1, this.audioContext.currentTime);
            gainNode.gain.exponentialRampToValueAtTime(0.01, this.audioContext.currentTime + 0.05);

            oscillator.start(this.audioContext.currentTime);
            oscillator.stop(this.audioContext.currentTime + 0.05);
        };
    }

    createHoverSound() {
        return () => {
            if (!this.isEnabled || !this.audioContext) return;

            const oscillator = this.audioContext.createOscillator();
            const gainNode = this.audioContext.createGain();

            oscillator.connect(gainNode);
            gainNode.connect(this.masterGain);

            oscillator.type = 'sine';
            oscillator.frequency.setValueAtTime(1000, this.audioContext.currentTime);

            gainNode.gain.setValueAtTime(0.05, this.audioContext.currentTime);
            gainNode.gain.exponentialRampToValueAtTime(0.01, this.audioContext.currentTime + 0.05);

            oscillator.start(this.audioContext.currentTime);
            oscillator.stop(this.audioContext.currentTime + 0.05);
        };
    }

    createExpandSound() {
        return () => {
            if (!this.isEnabled || !this.audioContext) return;

            const oscillator = this.audioContext.createOscillator();
            const gainNode = this.audioContext.createGain();

            oscillator.connect(gainNode);
            gainNode.connect(this.masterGain);

            oscillator.type = 'sine';
            oscillator.frequency.setValueAtTime(400, this.audioContext.currentTime);
            oscillator.frequency.exponentialRampToValueAtTime(800, this.audioContext.currentTime + 0.15);

            gainNode.gain.setValueAtTime(0.2, this.audioContext.currentTime);
            gainNode.gain.exponentialRampToValueAtTime(0.01, this.audioContext.currentTime + 0.15);

            oscillator.start(this.audioContext.currentTime);
            oscillator.stop(this.audioContext.currentTime + 0.15);
        };
    }

    createCollapseSound() {
        return () => {
            if (!this.isEnabled || !this.audioContext) return;

            const oscillator = this.audioContext.createOscillator();
            const gainNode = this.audioContext.createGain();

            oscillator.connect(gainNode);
            gainNode.connect(this.masterGain);

            oscillator.type = 'sine';
            oscillator.frequency.setValueAtTime(800, this.audioContext.currentTime);
            oscillator.frequency.exponentialRampToValueAtTime(400, this.audioContext.currentTime + 0.15);

            gainNode.gain.setValueAtTime(0.2, this.audioContext.currentTime);
            gainNode.gain.exponentialRampToValueAtTime(0.01, this.audioContext.currentTime + 0.15);

            oscillator.start(this.audioContext.currentTime);
            oscillator.stop(this.audioContext.currentTime + 0.15);
        };
    }

    createProgressSound() {
        return () => {
            if (!this.isEnabled || !this.audioContext) return;

            const oscillator = this.audioContext.createOscillator();
            const gainNode = this.audioContext.createGain();

            oscillator.connect(gainNode);
            gainNode.connect(this.masterGain);

            oscillator.type = 'sine';
            oscillator.frequency.setValueAtTime(500, this.audioContext.currentTime);
            oscillator.frequency.setValueAtTime(600, this.audioContext.currentTime + 0.05);
            oscillator.frequency.setValueAtTime(700, this.audioContext.currentTime + 0.1);

            gainNode.gain.setValueAtTime(0.15, this.audioContext.currentTime);
            gainNode.gain.exponentialRampToValueAtTime(0.01, this.audioContext.currentTime + 0.15);

            oscillator.start(this.audioContext.currentTime);
            oscillator.stop(this.audioContext.currentTime + 0.15);
        };
    }

    createCompleteSound() {
        return () => {
            if (!this.isEnabled || !this.audioContext) return;

            const now = this.audioContext.currentTime;

            // 完成音 - 上升的和弦
            const notes = [523.25, 659.25, 783.99, 1046.50]; // C5, E5, G5, C6

            notes.forEach((freq, i) => {
                const oscillator = this.audioContext.createOscillator();
                const gainNode = this.audioContext.createGain();

                oscillator.connect(gainNode);
                gainNode.connect(this.masterGain);

                oscillator.type = 'sine';
                oscillator.frequency.setValueAtTime(freq, now + i * 0.1);

                gainNode.gain.setValueAtTime(0.25, now + i * 0.1);
                gainNode.gain.exponentialRampToValueAtTime(0.01, now + i * 0.1 + 0.3);

                oscillator.start(now + i * 0.1);
                oscillator.stop(now + i * 0.1 + 0.3);
            });
        };
    }

    createPulseSound() {
        return () => {
            if (!this.isEnabled || !this.audioContext) return;

            const oscillator = this.audioContext.createOscillator();
            const gainNode = this.audioContext.createGain();

            oscillator.connect(gainNode);
            gainNode.connect(this.masterGain);

            oscillator.type = 'sine';
            oscillator.frequency.setValueAtTime(440, this.audioContext.currentTime);

            gainNode.gain.setValueAtTime(0.2, this.audioContext.currentTime);
            gainNode.gain.exponentialRampToValueAtTime(0.01, this.audioContext.currentTime + 0.2);

            oscillator.start(this.audioContext.currentTime);
            oscillator.stop(this.audioContext.currentTime + 0.2);
        };
    }

    createScanSound() {
        return () => {
            if (!this.isEnabled || !this.audioContext) return;

            const oscillator = this.audioContext.createOscillator();
            const gainNode = this.audioContext.createGain();

            oscillator.connect(gainNode);
            gainNode.connect(this.masterGain);

            oscillator.type = 'sine';
            oscillator.frequency.setValueAtTime(300, this.audioContext.currentTime);
            oscillator.frequency.exponentialRampToValueAtTime(1200, this.audioContext.currentTime + 0.5);
            oscillator.frequency.exponentialRampToValueAtTime(300, this.audioContext.currentTime + 1);

            gainNode.gain.setValueAtTime(0.15, this.audioContext.currentTime);
            gainNode.gain.exponentialRampToValueAtTime(0.01, this.audioContext.currentTime + 1);

            oscillator.start(this.audioContext.currentTime);
            oscillator.stop(this.audioContext.currentTime + 1);
        };
    }

    createConnectSound() {
        return () => {
            if (!this.isEnabled || !this.audioContext) return;

            const now = this.audioContext.currentTime;

            const oscillator = this.audioContext.createOscillator();
            const gainNode = this.audioContext.createGain();

            oscillator.connect(gainNode);
            gainNode.connect(this.masterGain);

            oscillator.type = 'sine';
            oscillator.frequency.setValueAtTime(600, now);
            oscillator.frequency.setValueAtTime(800, now + 0.1);
            oscillator.frequency.setValueAtTime(600, now + 0.2);

            gainNode.gain.setValueAtTime(0.2, now);
            gainNode.gain.exponentialRampToValueAtTime(0.01, now + 0.3);

            oscillator.start(now);
            oscillator.stop(now + 0.3);
        };
    }

    createDataSound() {
        return () => {
            if (!this.isEnabled || !this.audioContext) return;

            const now = this.audioContext.currentTime;

            // 数据音效 - 快速的音符序列
            for (let i = 0; i < 3; i++) {
                const oscillator = this.audioContext.createOscillator();
                const gainNode = this.audioContext.createGain();

                oscillator.connect(gainNode);
                gainNode.connect(this.masterGain);

                oscillator.type = 'sine';
                oscillator.frequency.setValueAtTime(800 + i * 200, now + i * 0.05);

                gainNode.gain.setValueAtTime(0.15, now + i * 0.05);
                gainNode.gain.exponentialRampToValueAtTime(0.01, now + i * 0.05 + 0.08);

                oscillator.start(now + i * 0.05);
                oscillator.stop(now + i * 0.05 + 0.08);
            }
        };
    }

    // 播放音效
    play(soundName) {
        if (this.sounds[soundName]) {
            this.sounds[soundName]();
        }
    }

    // 设置音量
    setVolume(value) {
        this.volume = value / 100;
        if (this.masterGain) {
            this.masterGain.gain.value = this.volume;
        }
    }

    // 切换音效开关
    toggle() {
        this.isEnabled = !this.isEnabled;
        return this.isEnabled;
    }

    // 启用音效
    enable() {
        this.isEnabled = true;
    }

    // 禁用音效
    disable() {
        this.isEnabled = false;
    }
}

// 导出音效系统实例
window.audioSystem = new AudioSystem();
