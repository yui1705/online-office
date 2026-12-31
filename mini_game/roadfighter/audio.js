class ArcadeAudio {
    constructor() {
        this.ctx = null;
        this.master = null;
        this.engineOsc = null;
        this.engineGain = null;
        this.bgmTimer = null;
        this.noteIndex = 0;
        this.enabled = false;
    }

    init() {
        if (this.ctx) {
            if (this.ctx.state === "suspended") this.ctx.resume();
            return;
        }

        const AudioContext = window.AudioContext || window.webkitAudioContext;
        if (!AudioContext) return;

        this.ctx = new AudioContext();
        this.master = this.ctx.createGain();
        this.master.gain.value = 0.28;
        this.master.connect(this.ctx.destination);
        this.enabled = true;
        this.startEngine();
    }

    startEngine() {
        if (!this.ctx || this.engineOsc) return;
        this.engineOsc = this.ctx.createOscillator();
        this.engineGain = this.ctx.createGain();
        this.engineOsc.type = "sawtooth";
        this.engineOsc.frequency.value = 55;
        this.engineGain.gain.value = 0.018;
        this.engineOsc.connect(this.engineGain);
        this.engineGain.connect(this.master);
        this.engineOsc.start();
    }

    setEngine(speedRatio, offRoad = 0) {
        if (!this.ctx || !this.engineOsc) return;
        const now = this.ctx.currentTime;
        const ratio = Math.max(0, Math.min(1, speedRatio));
        this.engineOsc.frequency.setTargetAtTime(55 + ratio * 150 + offRoad * 25, now, 0.04);
        this.engineGain.gain.setTargetAtTime(0.018 + ratio * 0.055 + offRoad * 0.02, now, 0.06);
    }

    beep(freq, duration = 0.1, type = "square", volume = 0.12) {
        if (!this.ctx || !this.enabled) return;
        const now = this.ctx.currentTime;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = type;
        osc.frequency.value = freq;
        gain.gain.setValueAtTime(volume, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + duration);
        osc.connect(gain);
        gain.connect(this.master);
        osc.start(now);
        osc.stop(now + duration);
    }

    noise(duration = 0.18, volume = 0.2) {
        if (!this.ctx || !this.enabled) return;
        const buffer = this.ctx.createBuffer(1, this.ctx.sampleRate * duration, this.ctx.sampleRate);
        const data = buffer.getChannelData(0);
        for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;

        const src = this.ctx.createBufferSource();
        const gain = this.ctx.createGain();
        const filter = this.ctx.createBiquadFilter();
        filter.type = "lowpass";
        filter.frequency.value = 900;
        gain.gain.value = volume;
        gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + duration);
        src.buffer = buffer;
        src.connect(filter);
        filter.connect(gain);
        gain.connect(this.master);
        src.start();
    }

    startBgm() {
        if (!this.ctx || this.bgmTimer) return;
        const notes = [220, 277, 330, 277, 247, 294, 370, 294];
        this.bgmTimer = setInterval(() => {
            const freq = notes[this.noteIndex % notes.length];
            this.beep(freq, 0.07, "square", 0.035);
            this.noteIndex++;
        }, 170);
    }

    stopBgm() {
        if (this.bgmTimer) clearInterval(this.bgmTimer);
        this.bgmTimer = null;
    }

    fuel() {
        this.beep(740, 0.07, "square", 0.14);
        setTimeout(() => this.beep(980, 0.08, "square", 0.12), 80);
    }

    screech() {
        this.noise(0.12, 0.12);
        this.beep(190, 0.12, "sawtooth", 0.08);
    }

    crash() {
        this.noise(0.42, 0.34);
        this.beep(90, 0.28, "sawtooth", 0.18);
    }

    clear() {
        [520, 660, 780, 1040].forEach((freq, i) => {
            setTimeout(() => this.beep(freq, 0.11, "square", 0.13), i * 110);
        });
    }

    gameOver() {
        [300, 240, 190, 120].forEach((freq, i) => {
            setTimeout(() => this.beep(freq, 0.18, "triangle", 0.13), i * 160);
        });
    }
}

window.arcadeAudio = new ArcadeAudio();
