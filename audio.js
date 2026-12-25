// Cozy Web Audio synthesizer + Music Box Christmas lullaby + soft soot scratch
window.XmasAudio = (function () {
  let ctx = null;
  let muted = false;
  let musicTimer = null;
  let musicPlaying = false;
  let noteStep = 0;
  let lastScratch = 0;

  // Gentle music-box Christmas waltz melody (Hz, 0 = rest)
  const MELODY = [
    392.0, 523.25, 523.25, 587.33, 523.25, 493.88, 440.0, 440.0,
    440.0, 587.33, 587.33, 659.25, 587.33, 523.25, 493.88, 392.0,
    392.0, 659.25, 659.25, 698.46, 659.25, 587.33, 523.25, 440.0,
    392.0, 392.0, 440.0, 587.33, 493.88, 523.25, 0, 0
  ];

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

  function musicBoxNote(freq, gainVal = 0.042, duration = 0.65) {
    const c = ensureCtx();
    if (!c || !freq) return;
    const now = c.currentTime;

    // Fundamental sine
    const osc1 = c.createOscillator();
    const g1 = c.createGain();
    osc1.type = 'sine';
    osc1.frequency.setValueAtTime(freq, now);
    g1.gain.setValueAtTime(0.0001, now);
    g1.gain.linearRampToValueAtTime(gainVal, now + 0.015);
    g1.gain.exponentialRampToValueAtTime(0.0001, now + duration);
    osc1.connect(g1);
    g1.connect(c.destination);
    osc1.start(now);
    osc1.stop(now + duration + 0.03);

    // Delicate bell overtone (2x octave)
    const osc2 = c.createOscillator();
    const g2 = c.createGain();
    osc2.type = 'sine';
    osc2.frequency.setValueAtTime(freq * 2, now);
    g2.gain.setValueAtTime(0.0001, now);
    g2.gain.linearRampToValueAtTime(gainVal * 0.25, now + 0.01);
    g2.gain.exponentialRampToValueAtTime(0.0001, now + duration * 0.45);
    osc2.connect(g2);
    g2.connect(c.destination);
    osc2.start(now);
    osc2.stop(now + duration * 0.5);
  }

  function startMusic() {
    if (muted || musicPlaying) return;
    const c = ensureCtx();
    if (!c) return;
    musicPlaying = true;
    const step = () => {
      if (muted || !musicPlaying) return;
      const f = MELODY[noteStep % MELODY.length];
      if (f > 0) musicBoxNote(f, 0.038, 0.68);
      // Soft bass pulse every 4th note
      if (noteStep % 4 === 0 && f > 0) {
        musicBoxNote(f * 0.5, 0.018, 0.9);
      }
      noteStep++;
    };
    step();
    musicTimer = setInterval(step, 460);
  }

  function stopMusic() {
    musicPlaying = false;
    if (musicTimer) {
      clearInterval(musicTimer);
      musicTimer = null;
    }
  }

  function tone(freq, duration = 0.16, type = 'sine', gainVal = 0.11, delay = 0) {
    const c = ensureCtx();
    if (!c) return;
    const now = c.currentTime + delay;
    const osc = c.createOscillator();
    const gain = c.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.exponentialRampToValueAtTime(gainVal, now + 0.018);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
    osc.connect(gain);
    gain.connect(c.destination);
    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  return {
    isMuted: () => muted,
    startMusic,
    stopMusic,
    toggleMute: () => {
      muted = !muted;
      if (muted) stopMusic();
      else startMusic();
      return muted;
    },
    click() {
      startMusic();
      tone(520, 0.08, 'triangle', 0.09);
    },
    pickup() {
      tone(659.25, 0.12, 'sine', 0.11, 0);
      tone(880, 0.18, 'sine', 0.11, 0.07);
    },
    bump() {
      // Soft warm boop instead of harsh sawtooth
      tone(220, 0.11, 'triangle', 0.09, 0);
      tone(165, 0.15, 'sine', 0.08, 0.06);
    },
    land() {
      tone(523.25, 0.12, 'triangle', 0.1, 0);
      tone(659.25, 0.12, 'triangle', 0.1, 0.08);
      tone(783.99, 0.24, 'sine', 0.11, 0.16);
    },
    pet() {
      tone(587 + Math.random() * 140, 0.11, 'sine', 0.08, 0);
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
      gain.gain.linearRampToValueAtTime(0.11, now + 0.04);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.3);
      osc.connect(gain);
      gain.connect(c.destination);
      osc.start(now);
      osc.stop(now + 0.32);
    },
    scratch() {
      const nowMs = Date.now();
      if (nowMs - lastScratch < 95) return;
      lastScratch = nowMs;
      const c = ensureCtx();
      if (!c) return;
      const len = Math.floor(c.sampleRate * 0.06);
      const buf = c.createBuffer(1, len, c.sampleRate);
      const data = buf.getChannelData(0);
      for (let i = 0; i < len; i++) {
        data[i] = (Math.random() * 2 - 1) * (1 - i / len);
      }
      const src = c.createBufferSource();
      src.buffer = buf;
      const filter = c.createBiquadFilter();
      filter.type = 'bandpass';
      filter.frequency.value = 1400;
      filter.Q.value = 1.2;
      const gain = c.createGain();
      gain.gain.value = 0.045;
      src.connect(filter);
      filter.connect(gain);
      gain.connect(c.destination);
      src.start();
    },
    sparkle() {
      [784, 988, 1175, 1568].forEach((f, i) => tone(f, 0.2, 'sine', 0.085, i * 0.05));
    },
    ornament(idx) {
      const scale = [523.25, 587.33, 659.25, 783.99, 880, 1046.5];
      tone(scale[idx % scale.length], 0.3, 'sine', 0.11, 0);
      tone(scale[idx % scale.length] * 1.5, 0.2, 'triangle', 0.04, 0.03);
    },
    giftShake() {
      tone(320, 0.08, 'triangle', 0.09, 0);
      tone(420, 0.09, 'triangle', 0.09, 0.06);
    },
    celebrate() {
      const notes = [523.25, 659.25, 783.99, 1046.5, 783.99, 1046.5];
      const times = [0, 0.1, 0.2, 0.3, 0.45, 0.56];
      notes.forEach((f, i) => tone(f, 0.3, 'sine', 0.11, times[i]));
    }
  };
})();
