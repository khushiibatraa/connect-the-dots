class CelestialSound {
  constructor() {
    this.ctx = null;
    this.enabled = true;
  }

  _ensureCtx() {
    if (!this.enabled) return null;
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  setEnabled(val) {
    this.enabled = Boolean(val);
  }

  playTone(freq, duration = 0.25, type = 'sine', volume = 0.06, delay = 0) {
    const ctx = this._ensureCtx();
    if (!ctx) return;

    const now = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(volume, now + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  playSelect() {
    this.playTone(587.33, 0.18, 'sine', 0.045);
    this.playTone(880, 0.22, 'triangle', 0.03, 0.05);
  }

  playStarPulse() {
    this.playTone(523.25, 0.3, 'sine', 0.05);
    this.playTone(659.25, 0.35, 'sine', 0.045, 0.08);
    this.playTone(783.99, 0.45, 'triangle', 0.04, 0.16);
  }

  playCorrect() {
    this.playTone(523.25, 0.28, 'sine', 0.06);
    this.playTone(659.25, 0.32, 'sine', 0.055, 0.09);
    this.playTone(783.99, 0.4, 'sine', 0.055, 0.18);
    this.playTone(1046.5, 0.55, 'triangle', 0.045, 0.28);
  }

  playIncorrect() {
    this.playTone(261.63, 0.28, 'sine', 0.04);
    this.playTone(220, 0.35, 'sine', 0.035, 0.1);
  }

  playReveal() {
    const notes = [392.0, 493.88, 587.33, 783.99, 987.77];
    notes.forEach((n, idx) => {
      this.playTone(n, 0.9, 'sine', 0.05, idx * 0.11);
    });
  }
}

export const sound = new CelestialSound();
