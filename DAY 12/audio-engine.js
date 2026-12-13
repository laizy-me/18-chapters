(() => {
  'use strict';

  if (window.NoirAudioEngine) return;

  const PREFS_KEY = 'bday18_day12_audio_prefs_v1';

  // Centralized Audio Resource Manifest (Public-domain / local / procedural fallbacks)
  const AUDIO_MANIFEST = {
    rainAmbience: {
      id: 'rainAmbience',
      channel: 'ambience',
      loop: true,
      defaultVolume: 0.55,
      onlineUrls: [],
      localPaths: ['./audio/rain_ambience.mp3'],
      procedural: true
    },
    thunderClap: {
      id: 'thunderClap',
      channel: 'ambience',
      loop: false,
      defaultVolume: 0.4,
      onlineUrls: [],
      localPaths: ['./audio/thunder.mp3'],
      procedural: true
    },
    noirFM: {
      id: 'noirFM',
      channel: 'music',
      loop: true,
      defaultVolume: 0.78,
      onlineUrls: [],
      localPaths: ['./msc_12.mp3', './music.mp3'],
      procedural: false
    },
    confidentialTransmission: {
      id: 'confidentialTransmission',
      channel: 'voice',
      loop: false,
      defaultVolume: 0.85,
      onlineUrls: [],
      localPaths: ['./secret_transmission.mp3', './audio/secret_transmission.mp3'],
      procedural: false
    },
    heartbeat: {
      id: 'heartbeat',
      channel: 'heartbeat',
      loop: false,
      defaultVolume: 0.75,
      onlineUrls: [],
      localPaths: ['./audio/heartbeat.mp3'],
      procedural: true
    }
  };

  function canUseStorage() {
    try {
      const k = '__d12_audio_probe__';
      localStorage.setItem(k, '1');
      localStorage.removeItem(k);
      return true;
    } catch (_) {
      return false;
    }
  }

  const storageReady = canUseStorage();

  function loadPrefs() {
    const def = {
      masterVol: 0.85,
      musicVol: 0.78,
      radioVol: 0.78,
      rainVol: 0.55,
      effectsVol: 0.75,
      thunderEnabled: true,
      muted: false, ambienceEnabled: true
    };
    if (!storageReady) return def;
    try {
      const raw = localStorage.getItem(PREFS_KEY);
      if (!raw) return def;
      const p = JSON.parse(raw) || {};
      return {
        masterVol: clamp01(p.masterVol, def.masterVol),
        musicVol: clamp01(p.musicVol, def.musicVol),
        radioVol: clamp01(p.radioVol, def.radioVol),
        rainVol: clamp01(p.rainVol, def.rainVol),
        effectsVol: clamp01(p.effectsVol, def.effectsVol),
        thunderEnabled: typeof p.thunderEnabled === 'boolean' ? p.thunderEnabled : def.thunderEnabled,
        muted: Boolean(p.muted), ambienceEnabled: p.ambienceEnabled !== false
      };
    } catch (_) {
      return def;
    }
  }

  function clamp01(val, fallback) {
    const n = Number(val);
    return Number.isFinite(n) ? Math.max(0, Math.min(1, n)) : fallback;
  }

  const prefs = loadPrefs();

  function savePrefs() {
    if (!storageReady) return;
    try {
      localStorage.setItem(PREFS_KEY, JSON.stringify(prefs));
    } catch (_) {}
  }

  let ctx = null;
  let initialized = false;
  let masterGain = null;
  let rainBusGain = null;
  let rainFilter = null;
  let rainRunning = false;
  let currentRoute = '#office';
  let duckedForVoice = false;
  let thunderTimer = null;
  let listeners = [];

  function notify() {
    const snapshot = getState();
    listeners.forEach((fn) => {
      try { fn(snapshot); } catch (_) {}
    });
  }

  function getState() {
    return Object.assign({}, prefs, {
      initialized,
      route: currentRoute
    });
  }

  function effectiveRainGain() {
    if (!initialized || !prefs.ambienceEnabled || document.hidden || prefs.muted || prefs.rainVol <= 0.005) return 0;
    let roomMult = 0.85;
    let freq = 2200;
    if (currentRoute === '#office' || currentRoute === '#case-file') {
      roomMult = 1.0;
      freq = 2800;
    } else if (currentRoute === '#archive') {
      roomMult = 0.42;
      freq = 820;
    } else if (currentRoute === '#vault') {
      roomMult = 0.24;
      freq = 560;
    } else if (currentRoute === '#radio') {
      roomMult = 0.35;
      freq = 1400;
    }
    const voiceDuck = duckedForVoice ? 0.28 : 1.0;
    return prefs.rainVol * roomMult * voiceDuck * 0.22;
  }

  function syncAudioLevels() {
    if (masterGain && ctx) {
      const target = prefs.muted ? 0 : prefs.masterVol;
      try {
        masterGain.gain.setTargetAtTime(target, ctx.currentTime, 0.05);
      } catch (_) {}
    }
    if (rainFilter && ctx) {
      let freq = 2200;
      if (currentRoute === '#archive') freq = 820;
      else if (currentRoute === '#vault') freq = 560;
      else if (currentRoute === '#office' || currentRoute === '#case-file') freq = 2800;
      try {
        rainFilter.frequency.setTargetAtTime(freq, ctx.currentTime, 0.2);
      } catch (_) {}
    }
    if (rainBusGain && ctx) {
      try {
        rainBusGain.gain.setTargetAtTime(effectiveRainGain(), ctx.currentTime, 0.16);
      } catch (_) {}
    }
  }

  function scheduleThunder() {
    clearTimeout(thunderTimer);
    if (!initialized || prefs.muted || !prefs.thunderEnabled) return;
    const waitMs = 24000 + Math.floor(Math.random() * 18000);
    thunderTimer = setTimeout(() => {
      if (initialized && !prefs.muted && prefs.thunderEnabled && !document.hidden) {
        playThunderRumble();
      }
      scheduleThunder();
    }, waitMs);
  }

  function startRainfallLoop() {
    if (!ctx || !masterGain || rainRunning) return;
    try {
      const sampleRate = ctx.sampleRate;
      const length = sampleRate * 3;
      const buffer = ctx.createBuffer(1, length, sampleRate);
      const data = buffer.getChannelData(0);

      // Continuous soft rain + gentle wind + delicate glass droplet taps
      let pink1 = 0, pink2 = 0, pink3 = 0;
      for (let i = 0; i < length; i++) {
        const white = Math.random() * 2 - 1;
        pink1 = 0.99765 * pink1 + white * 0.099046;
        pink2 = 0.96300 * pink2 + white * 0.2965164;
        pink3 = 0.57000 * pink3 + white * 1.0526913;
        const windMod = 0.72 + 0.28 * Math.sin((i / length) * Math.PI * 2);
        const droplet = Math.random() < 0.0008 ? (Math.random() * 2 - 1) * 0.55 : 0;
        data[i] = ((pink1 + pink2 + pink3 + white * 0.18) * 0.045 * windMod) + droplet;
      }

      const src = ctx.createBufferSource();
      src.buffer = buffer;
      src.loop = true;

      rainFilter = ctx.createBiquadFilter();
      rainFilter.type = 'bandpass';
      rainFilter.frequency.value = 2400;
      rainFilter.Q.value = 0.55;

      rainBusGain = ctx.createGain();
      rainBusGain.gain.value = 0.0001;

      src.connect(rainFilter);
      rainFilter.connect(rainBusGain);
      rainBusGain.connect(masterGain);
      src.start();
      rainRunning = true;
      syncAudioLevels();
      scheduleThunder();
    } catch (_) {}
  }

  function ensureContext() {
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      if (!ctx) {
        ctx = new AC();
        masterGain = ctx.createGain();
        masterGain.gain.value = prefs.muted ? 0 : prefs.masterVol;
        masterGain.connect(ctx.destination);
      }
      if (ctx.state === 'suspended') {
        ctx.resume().catch(() => {});
      }
      return ctx;
    } catch (_) {
      return null;
    }
  }

  function initializeOnInteraction() {
    const c = ensureContext();
    if (!c) return false;
    if (!initialized) {
      initialized = true;
      startRainfallLoop();
      notify();
    } else {
      syncAudioLevels();
    }
    return true;
  }

  function fxScale() {
    if (!initialized || !prefs.ambienceEnabled || prefs.muted || prefs.effectsVol <= 0.005) return 0;
    return prefs.effectsVol;
  }

  function playTone(freq, dur, vol, type, delay) {
    const scale = fxScale();
    if (scale <= 0) return;
    const c = ensureContext();
    if (!c) return;
    try {
      const t = c.currentTime + (delay || 0);
      const osc = c.createOscillator();
      const gain = c.createGain();
      osc.type = type || 'sine';
      osc.frequency.setValueAtTime(freq, t);
      gain.gain.setValueAtTime(0.0001, t);
      gain.gain.linearRampToValueAtTime(Math.min(0.28, (vol || 0.04) * scale * 1.4), t + 0.012);
      gain.gain.exponentialRampToValueAtTime(0.0001, t + dur);
      osc.connect(gain);
      gain.connect(masterGain);
      osc.start(t);
      osc.stop(t + dur + 0.04);
    } catch (_) {}
  }

  function playFilteredNoise(dur, freq, q, vol, delay) {
    const scale = fxScale();
    if (scale <= 0) return;
    const c = ensureContext();
    if (!c) return;
    try {
      const t = c.currentTime + (delay || 0);
      const len = Math.max(64, Math.floor(c.sampleRate * dur));
      const buf = c.createBuffer(1, len, c.sampleRate);
      const ch = buf.getChannelData(0);
      for (let i = 0; i < len; i++) {
        ch[i] = (Math.random() * 2 - 1) * Math.exp(-i / (len * 0.55));
      }
      const src = c.createBufferSource();
      src.buffer = buf;
      const flt = c.createBiquadFilter();
      flt.type = 'bandpass';
      flt.frequency.value = freq || 1100;
      flt.Q.value = q || 1.2;
      const g = c.createGain();
      g.gain.setValueAtTime(Math.min(0.26, (vol || 0.04) * scale * 1.4), t);
      src.connect(flt);
      flt.connect(g);
      g.connect(masterGain);
      src.start(t);
    } catch (_) {}
  }

  function playThunderRumble() {
    if (!initialized || prefs.muted || !prefs.thunderEnabled || prefs.rainVol <= 0.01) return;
    const c = ensureContext();
    if (!c) return;
    try {
      const dur = 1.6;
      const len = Math.floor(c.sampleRate * dur);
      const buf = c.createBuffer(1, len, c.sampleRate);
      const ch = buf.getChannelData(0);
      for (let i = 0; i < len; i++) {
        const env = Math.sin((i / len) * Math.PI);
        ch[i] = (Math.random() * 2 - 1) * env;
      }
      const src = c.createBufferSource();
      src.buffer = buf;
      const lp = c.createBiquadFilter();
      lp.type = 'lowpass';
      lp.frequency.value = 135;
      const g = c.createGain();
      g.gain.value = Math.min(0.18, prefs.rainVol * 0.22);
      src.connect(lp);
      lp.connect(g);
      g.connect(masterGain);
      src.start();
    } catch (_) {}
  }

  const sfx = {
    uiTap: () => playTone(560, 0.045, 0.025, 'triangle', 0),
    phoneDial: () => {
      playTone(620, 0.05, 0.03, 'square', 0);
      playTone(740, 0.05, 0.03, 'square', 0.07);
    },
    phoneRing: () => {
      playTone(880, 0.13, 0.045, 'sine', 0);
      playTone(880, 0.13, 0.045, 'sine', 0.18);
    },
    typewriter: () => {
      playFilteredNoise(0.032, 2200, 1.8, 0.05, 0);
      playTone(610, 0.025, 0.02, 'triangle', 0);
    },
    paperRustle: () => playFilteredNoise(0.15, 980, 0.9, 0.045, 0),
    drawerOpen: () => {
      playFilteredNoise(0.18, 460, 1.1, 0.045, 0);
      playTone(210, 0.11, 0.03, 'triangle', 0.03);
    },
    safeUnlock: () => {
      [440, 554.37, 659.25, 880].forEach((f, idx) => playTone(f, 0.45, 0.045, 'triangle', idx * 0.08));
    },
    uvLamp: () => {
      playTone(430, 0.04, 0.035, 'square', 0);
      playTone(790, 0.05, 0.03, 'sine', 0.03);
    },
    magnifierClue: () => {
      playTone(740, 0.14, 0.04, 'sine', 0);
      playTone(1108.73, 0.24, 0.04, 'sine', 0.08);
    },
    webConnect: () => playTone(680, 0.08, 0.035, 'sine', 0),
    radioTune: () => {
      playTone(680, 0.035, 0.028, 'square', 0);
      playFilteredNoise(0.05, 1600, 1.4, 0.022, 0.01);
    },
    mascotBounce: () => {
      playTone(340, 0.09, 0.035, 'sine', 0);
      playTone(520, 0.11, 0.035, 'sine', 0.06);
    },
    answerCorrect: () => {
      [523.25, 659.25, 783.99, 1046.5].forEach((f, idx) => playTone(f, 0.35, 0.04, 'triangle', idx * 0.065));
    },
    answerIncorrect: () => {
      playTone(290, 0.14, 0.035, 'triangle', 0);
      playTone(235, 0.18, 0.035, 'triangle', 0.11);
    },
    treasureCollect: () => {
      [587.33, 739.99, 880, 1174.66].forEach((f, idx) => playTone(f, 0.5, 0.045, 'triangle', idx * 0.075));
    },
    diaryDiscover: () => {
      playTone(659.25, 0.28, 0.04, 'sine', 0);
      playTone(987.77, 0.42, 0.04, 'sine', 0.09);
    },
    mailboxOpen: () => {
      playTone(390, 0.11, 0.04, 'triangle', 0);
      playTone(585, 0.15, 0.04, 'sine', 0.09);
    },
    secretSignature: () => {
      playTone(523.25, 0.14, 0.035, 'sine', 0);
      playTone(783.99, 0.22, 0.035, 'sine', 0.07);
    },
    caseComplete: () => {
      [523.25, 659.25, 783.99, 1046.5, 1318.5].forEach((f, idx) => playTone(f, 0.55, 0.05, 'triangle', idx * 0.075));
    },
    heartbeatLubDub: () => {
      playTone(76, 0.15, 0.22, 'sine', 0);
      playTone(90, 0.17, 0.18, 'sine', 0.18);
    }
  };

  function setPreference(patch) {
    if (!patch || typeof patch !== 'object') return;
    if (typeof patch.masterVol !== 'undefined') prefs.masterVol = clamp01(patch.masterVol, prefs.masterVol);
    if (typeof patch.musicVol !== 'undefined') prefs.musicVol = clamp01(patch.musicVol, prefs.musicVol);
    if (typeof patch.radioVol !== 'undefined') prefs.radioVol = clamp01(patch.radioVol, prefs.radioVol);
    if (typeof patch.rainVol !== 'undefined') prefs.rainVol = clamp01(patch.rainVol, prefs.rainVol);
    if (typeof patch.effectsVol !== 'undefined') prefs.effectsVol = clamp01(patch.effectsVol, prefs.effectsVol);
    if (typeof patch.thunderEnabled === 'boolean') prefs.thunderEnabled = patch.thunderEnabled;
    if (typeof patch.ambienceEnabled === 'boolean') prefs.ambienceEnabled = patch.ambienceEnabled;
    if (typeof patch.muted === 'boolean') prefs.muted = patch.muted;
    savePrefs();
    syncAudioLevels();
    scheduleThunder();
    notify();
  }

  function setRoute(routeHash) {
    currentRoute = String(routeHash || '#office');
    syncAudioLevels();
  }

  function setVoiceDucking(active) {
    duckedForVoice = Boolean(active);
    syncAudioLevels();
  }

  function subscribe(fn) {
    if (typeof fn === 'function') listeners.push(fn);
  }

  function dispose() {
    clearTimeout(thunderTimer);
    thunderTimer = null;
    if (ctx && typeof ctx.close === 'function') {
      ctx.close().catch(() => {});
      ctx = null;
      rainRunning = false;
      initialized = false;
    }
  }

  document.addEventListener('visibilitychange', syncAudioLevels);
  window.addEventListener('beforeunload', dispose);

  window.NoirAudioEngine = {
    manifest: AUDIO_MANIFEST,
    initializeOnInteraction,
    getAudioGraph: () => ({ context: ensureContext(), output: masterGain }),
    setPreference,
    setRoute,
    setVoiceDucking,
    getState,
    subscribe,
    sfx,
    dispose
  };
})();