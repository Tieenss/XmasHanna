// Cozy Web Audio synthesizer — zero external audio files needed
window.XmasAudio = (function () {
  let ctx = null;
  let muted = false;

  function ensureCtx() {
    if (muted) return null;
    if (!ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return null;
      ctx = new AudioCtx();
    }
    if (ctx.state === 'suspended') {
      ctx.resume().catch(() => {});
    }
    return ctx;
  }

  function tone(freq, duration = 0.16, type = 'sine', gainVal = 0.12, delay = 0) {
    const c = ensureCtx();
    if (!c) return;
    const now = c.currentTime + delay;
    const osc = c.createOscillator();
    const gain = c.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.exponentialRampToValueAtTime(gainVal, now + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
    osc.connect(gain);
    gain.connect(c.destination);
    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  return {
    isMuted: () => muted,
    toggleMute: () => {
      muted = !muted;
      return muted;
    },
    click() {
      tone(520, 0.09, 'triangle', 0.1);
    },
    pickup() {
      tone(660, 0.11, 'sine', 0.12, 0);
      tone(880, 0.16, 'sine', 0.12, 0.07);
    },
    bump() {
      tone(180, 0.14, 'sawtooth', 0.08, 0);
      tone(130, 0.18, 'sawtooth', 0.07, 0.06);
    },
    land() {
      tone(523, 0.12, 'triangle', 0.12, 0);
      tone(659, 0.12, 'triangle', 0.12, 0.08);
      tone(784, 0.22, 'triangle', 0.12, 0.16);
    },
    pet() {
      tone(587 + Math.random() * 140, 0.1, 'sine', 0.09, 0);
    },
    meow() {
      const c = ensureCtx();
      if (!c) return;
      const now = c.currentTime;
      const osc = c.createOscillator();
      const gain = c.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(620, now);
      osc.frequency.exponentialRampToValueAtTime(920, now + 0.12);
      osc.frequency.exponentialRampToValueAtTime(520, now + 0.28);
      gain.gain.setValueAtTime(0.001, now);
      gain.gain.linearRampToValueAtTime(0.12, now + 0.04);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.3);
      osc.connect(gain);
      gain.connect(c.destination);
      osc.start(now);
      osc.stop(now + 0.32);
    },
    sparkle() {
      [784, 988, 1175, 1568].forEach((f, i) => tone(f, 0.18, 'sine', 0.09, i * 0.05));
    },
    ornament(idx) {
      const scale = [523.25, 587.33, 659.25, 783.99, 880, 1046.5];
      tone(scale[idx % scale.length], 0.28, 'sine', 0.13, 0);
      tone(scale[idx % scale.length] * 1.5, 0.2, 'triangle', 0.05, 0.03);
    },
    giftShake() {
      tone(320, 0.08, 'triangle', 0.1, 0);
      tone(420, 0.09, 'triangle', 0.1, 0.06);
    },
    celebrate() {
      const notes = [523, 659, 784, 1047, 784, 1047];
      const times = [0, 0.1, 0.2, 0.3, 0.45, 0.56];
      notes.forEach((f, i) => tone(f, 0.28, 'triangle', 0.12, times[i]));
    }
  };
})();
