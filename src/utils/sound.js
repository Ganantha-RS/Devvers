// Synthesized Web Audio API Sound Effects (zero external audio files needed)

class SoundManager {
  constructor() {
    this.ctx = null;
    this.muted = false;
  }

  init() {
    if (!this.ctx && typeof window !== 'undefined') {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
  }

  setMuted(val) {
    this.muted = val;
  }

  playTone(freq, duration = 0.1, type = 'sine', volume = 0.12, delay = 0) {
    if (this.muted) return;
    this.init();
    if (!this.ctx) return;

    const now = this.ctx.currentTime + delay;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);

    gain.gain.setValueAtTime(0.001, now);
    gain.gain.exponentialRampToValueAtTime(volume, now + 0.012);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(gain);
    gain.connect(this.ctx.destination);

    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  click() {
    this.playTone(580, 0.06, 'triangle', 0.1);
  }

  keyTap() {
    this.playTone(420 + Math.random() * 140, 0.035, 'square', 0.04);
  }

  interact() {
    this.playTone(440, 0.07, 'sine', 0.1, 0);
    this.playTone(660, 0.09, 'sine', 0.1, 0.05);
  }

  taskSuccess() {
    const notes = [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((n, idx) => {
      this.playTone(n, 0.18, 'triangle', 0.12, idx * 0.07);
    });
  }

  taskFail() {
    this.playTone(260, 0.16, 'sawtooth', 0.09, 0);
    this.playTone(185, 0.28, 'sawtooth', 0.09, 0.13);
  }

  levelUp() {
    const notes = [523.25, 659.25, 783.99, 1046.5, 1318.5];
    notes.forEach((n, idx) => {
      this.playTone(n, 0.24, 'triangle', 0.14, idx * 0.08);
    });
  }

  coffee() {
    this.playTone(340, 0.08, 'sine', 0.1, 0);
    this.playTone(460, 0.08, 'sine', 0.1, 0.09);
    this.playTone(620, 0.14, 'triangle', 0.12, 0.18);
  }

  alarm() {
    this.playTone(880, 0.12, 'sawtooth', 0.08, 0);
    this.playTone(660, 0.12, 'sawtooth', 0.08, 0.14);
  }

  gameOver() {
    const notes = [392, 349.23, 311.13, 261.63];
    notes.forEach((n, idx) => {
      this.playTone(n, 0.3, 'sawtooth', 0.09, idx * 0.16);
    });
  }
}

export const sound = new SoundManager();
