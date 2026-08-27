/**
 * Meadowbrook Valley - Web Audio API Sound Synthesizer
 * 100% standalone procedural 8-bit / 16-bit sound generator.
 */
class SoundEngine {
  constructor() {
    this.ctx = null;
    this.muted = false;
    this.volume = 0.25;
  }

  init() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  playTone(freq, type, duration, startGain = 0.3, endGain = 0.001) {
    if (this.muted) return;
    this.init();
    if (!this.ctx) return;
    try {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, this.ctx.currentTime);
      gain.gain.setValueAtTime(startGain * this.volume, this.ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(endGain, this.ctx.currentTime + duration);
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start();
      osc.stop(this.ctx.currentTime + duration);
    } catch (e) {
      // Audio autoplay policy catch
    }
  }

  click() { this.playTone(480, 'sine', 0.04, 0.2); }
  toolSwing() { this.playTone(180, 'triangle', 0.1, 0.3); }

  water() {
    if (this.muted) return;
    this.init();
    if (!this.ctx) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(550, now);
    osc.frequency.exponentialRampToValueAtTime(180, now + 0.16);
    gain.gain.setValueAtTime(0.25 * this.volume, now);
    gain.gain.exponentialRampToValueAtTime(0.01, now + 0.16);
    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start();
    osc.stop(now + 0.16);
  }

  plantSeed() { this.playTone(320, 'sine', 0.07, 0.25); }

  harvest() {
    if (this.muted) return;
    this.init();
    if (!this.ctx) return;
    [523.25, 659.25, 783.99, 1046.50].forEach((freq, i) => {
      setTimeout(() => this.playTone(freq, 'sine', 0.14, 0.3), i * 50);
    });
  }

  coin() {
    if (this.muted) return;
    this.init();
    if (!this.ctx) return;
    this.playTone(987.77, 'sine', 0.08, 0.3);
    setTimeout(() => this.playTone(1318.51, 'sine', 0.18, 0.35), 60);
  }

  miningHit() {
    this.playTone(130, 'square', 0.08, 0.3);
    setTimeout(() => this.playTone(280, 'triangle', 0.06, 0.2), 25);
  }

  swordSlash() {
    if (this.muted) return;
    this.init();
    if (!this.ctx) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(450, now);
    osc.frequency.exponentialRampToValueAtTime(70, now + 0.14);
    gain.gain.setValueAtTime(0.25 * this.volume, now);
    gain.gain.exponentialRampToValueAtTime(0.01, now + 0.14);
    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start();
    osc.stop(now + 0.14);
  }

  monsterHit() { this.playTone(85, 'sawtooth', 0.15, 0.35); }
  playerHurt() { this.playTone(110, 'sawtooth', 0.2, 0.45); }

  fishBite() {
    if (this.muted) return;
    this.init();
    if (!this.ctx) return;
    for (let i = 0; i < 3; i++) {
      setTimeout(() => this.playTone(880, 'square', 0.05, 0.25), i * 70);
    }
  }

  fishCatch() {
    if (this.muted) return;
    this.init();
    if (!this.ctx) return;
    [440, 554.37, 659.25, 880, 1108.73].forEach((f, i) => {
      setTimeout(() => this.playTone(f, 'triangle', 0.16, 0.3), i * 50);
    });
  }

  levelUp() {
    if (this.muted) return;
    this.init();
    if (!this.ctx) return;
    [523.25, 659.25, 783.99, 1046.50, 1318.51].forEach((f, i) => {
      setTimeout(() => this.playTone(f, 'sine', 0.25, 0.35), i * 80);
    });
  }

  bundleComplete() {
    if (this.muted) return;
    this.init();
    if (!this.ctx) return;
    [659.25, 783.99, 987.77, 1318.51, 1567.98].forEach((f, i) => {
      setTimeout(() => this.playTone(f, 'sine', 0.35, 0.4), i * 90);
    });
  }

  dialogueBeep() { this.playTone(440 + Math.random() * 60, 'sine', 0.03, 0.08); }

  sleepJingle() {
    if (this.muted) return;
    this.init();
    if (!this.ctx) return;
    [587.33, 523.25, 440, 392, 329.63, 261.63].forEach((f, i) => {
      setTimeout(() => this.playTone(f, 'sine', 0.25, 0.2), i * 100);
    });
  }
}

window.soundEngine = new SoundEngine();
