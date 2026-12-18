/**
 * 摸魚三缺一 · 原創配樂與音效（全部由 Web Audio 即時合成）
 * 兩首原創 BGM：夜上海 · 雀躍（城市爵士）／月下玉盤（國風氛圍）
 * 無外部音檔，首次手勢後解鎖播放；所有音量與開關都會保存。
 */
const PLAY_PREFS_KEY = 'maj_audio_prefs_v1';
const midiToFreq = (m) => 440 * 2 ** ((m - 69) / 12);
const clamp01 = (v) => Math.min(1, Math.max(0, Number(v) || 0));

// ------------------------------------------------------------------
// 和聲與旋律
// ------------------------------------------------------------------
const CH = {
  Dmaj9: { bass: 38, pad: [57, 61, 64, 66] },
  Bm9: { bass: 35, pad: [57, 59, 62, 66] },
  Em9: { bass: 40, pad: [55, 59, 62, 66] },
  A13: { bass: 33, pad: [55, 59, 61, 66] },
  'F#m9': { bass: 30, pad: [56, 61, 64, 69] },
  A7sus: { bass: 33, pad: [55, 62, 64, 69] },
  Gmaj9: { bass: 31, pad: [54, 59, 62, 66] },
};

const SH_PROG = [
  'Dmaj9', 'Bm9', 'Em9', 'A13', 'F#m9', 'Bm9', 'Em9', 'A7sus',
  'Dmaj9', 'Bm9', 'Gmaj9', 'A13', 'F#m9', 'Bm9', 'Em9', 'A7sus',
];

// [step, midi, durationSteps, velocity]
const SH_MELODY = [
  [[0, 69, 2, 0.78], [2, 71, 1, 0.7], [3, 74, 3, 0.8], [6, 78, 1, 0.66], [8, 76, 2, 0.76], [10, 74, 2, 0.7], [12, 69, 3, 0.68]],
  [[0, 71, 2, 0.76], [2, 74, 1, 0.68], [3, 76, 3, 0.76], [6, 78, 2, 0.72], [8, 81, 2, 0.78], [10, 78, 1, 0.66], [11, 76, 3, 0.7], [14, 74, 1, 0.6]],
  [[0, 76, 2, 0.76], [2, 74, 1, 0.66], [3, 71, 3, 0.72], [6, 69, 1, 0.62], [7, 71, 1, 0.66], [8, 74, 2, 0.74], [10, 76, 2, 0.7], [12, 78, 2, 0.74], [14, 76, 1, 0.66], [15, 74, 1, 0.6]],
  [[0, 73, 2, 0.76], [2, 71, 1, 0.68], [3, 69, 3, 0.7], [6, 66, 2, 0.64], [8, 64, 2, 0.66], [10, 66, 1, 0.66], [11, 69, 1, 0.68], [12, 71, 2, 0.7], [14, 69, 2, 0.64]],
  [[0, 66, 2, 0.72], [2, 69, 1, 0.66], [3, 73, 3, 0.74], [6, 76, 1, 0.68], [7, 78, 1, 0.74], [8, 76, 2, 0.72], [10, 73, 1, 0.64], [11, 69, 3, 0.68], [14, 71, 1, 0.64]],
  [[0, 74, 3, 0.76], [3, 76, 1, 0.68], [4, 78, 2, 0.74], [6, 76, 1, 0.66], [7, 74, 1, 0.68], [8, 71, 2, 0.72], [10, 69, 2, 0.64], [12, 71, 1, 0.66], [13, 74, 1, 0.68], [14, 76, 2, 0.72]],
  [[0, 78, 2, 0.78], [2, 76, 1, 0.7], [3, 74, 3, 0.72], [6, 71, 2, 0.66], [8, 74, 2, 0.7], [10, 76, 1, 0.68], [11, 78, 2, 0.74], [13, 81, 2, 0.78], [15, 78, 1, 0.64]],
  [[0, 76, 3, 0.76], [3, 74, 1, 0.66], [4, 71, 2, 0.7], [6, 69, 1, 0.64], [7, 71, 1, 0.66], [8, 73, 2, 0.74], [10, 76, 2, 0.72], [12, 78, 1, 0.7], [13, 76, 3, 0.74]],
  [[0, 74, 2, 0.8], [2, 76, 1, 0.68], [3, 78, 2, 0.76], [5, 81, 1, 0.72], [6, 78, 1, 0.66], [7, 76, 1, 0.68], [8, 74, 3, 0.76], [11, 69, 1, 0.62], [12, 71, 1, 0.66], [13, 74, 3, 0.72]],
  [[0, 78, 2, 0.78], [2, 76, 1, 0.68], [3, 74, 2, 0.72], [5, 71, 1, 0.66], [6, 74, 1, 0.66], [7, 76, 1, 0.68], [8, 78, 2, 0.76], [10, 81, 2, 0.76], [12, 78, 3, 0.72], [15, 76, 1, 0.6]],
  [[0, 74, 2, 0.76], [2, 71, 1, 0.66], [3, 74, 2, 0.72], [5, 76, 1, 0.66], [6, 78, 2, 0.74], [8, 81, 2, 0.76], [10, 78, 1, 0.68], [11, 76, 3, 0.72], [14, 74, 2, 0.66]],
  [[0, 76, 2, 0.76], [2, 73, 1, 0.68], [3, 69, 2, 0.66], [5, 71, 1, 0.66], [6, 73, 2, 0.74], [8, 74, 1, 0.68], [9, 76, 1, 0.7], [10, 78, 2, 0.76], [12, 76, 2, 0.72], [14, 73, 2, 0.64]],
  [[0, 69, 2, 0.68], [2, 73, 1, 0.66], [3, 76, 3, 0.74], [6, 78, 2, 0.76], [8, 76, 1, 0.68], [9, 73, 1, 0.66], [10, 69, 2, 0.66], [12, 71, 1, 0.64], [13, 73, 1, 0.66], [14, 76, 2, 0.7]],
  [[0, 74, 2, 0.74], [2, 76, 1, 0.68], [3, 78, 3, 0.76], [6, 81, 2, 0.78], [8, 78, 1, 0.7], [9, 76, 1, 0.68], [10, 74, 2, 0.72], [12, 71, 2, 0.66], [14, 74, 2, 0.66]],
  [[0, 76, 2, 0.74], [2, 78, 1, 0.68], [3, 76, 1, 0.66], [4, 74, 3, 0.72], [7, 71, 1, 0.64], [8, 74, 1, 0.66], [9, 76, 1, 0.68], [10, 78, 2, 0.74], [12, 76, 2, 0.72], [14, 74, 2, 0.66]],
  [[0, 71, 2, 0.7], [2, 74, 1, 0.66], [3, 76, 3, 0.74], [6, 78, 1, 0.7], [7, 76, 1, 0.68], [8, 73, 2, 0.72], [10, 69, 2, 0.64], [12, 71, 1, 0.64], [13, 73, 1, 0.66], [14, 76, 2, 0.7]],
];

const MOON_PROG = ['Gmaj9', 'Em9', 'Cmaj9', 'Dadd9', 'Bm7', 'Em7', 'Cmaj9', 'Dsus2'];
const MOON_CH = {
  Gmaj9: { bass: 31, pad: [54, 59, 62, 66], tones: [66, 71, 74, 78] },
  Em9: { bass: 40, pad: [55, 59, 62, 66], tones: [67, 71, 74, 78] },
  Cmaj9: { bass: 36, pad: [52, 55, 59, 62], tones: [64, 67, 71, 74] },
  Dadd9: { bass: 38, pad: [54, 57, 62, 66], tones: [66, 69, 74, 76] },
  Bm7: { bass: 35, pad: [54, 57, 59, 62], tones: [66, 69, 71, 74] },
  Em7: { bass: 40, pad: [55, 59, 62, 67], tones: [67, 71, 74, 79] },
  Dsus2: { bass: 38, pad: [57, 62, 64, 69], tones: [69, 74, 76, 81] },
};
const MOON_MELODY = [
  [[0, 74, 4, 0.64], [4, 76, 2, 0.54], [6, 79, 4, 0.58], [10, 78, 2, 0.5], [12, 74, 4, 0.52]],
  [[0, 76, 4, 0.6], [4, 74, 2, 0.5], [6, 71, 4, 0.54], [10, 69, 2, 0.5], [12, 71, 4, 0.52]],
  [[0, 79, 4, 0.62], [4, 76, 2, 0.52], [6, 74, 2, 0.5], [8, 72, 4, 0.5], [12, 76, 4, 0.54]],
  [[0, 78, 4, 0.58], [4, 76, 2, 0.5], [6, 74, 4, 0.54], [10, 69, 2, 0.48], [12, 74, 4, 0.52]],
  [[0, 71, 4, 0.56], [4, 74, 2, 0.5], [6, 78, 4, 0.58], [10, 76, 2, 0.5], [12, 74, 4, 0.52]],
  [[0, 76, 4, 0.56], [4, 79, 2, 0.52], [6, 78, 4, 0.56], [10, 76, 2, 0.5], [12, 71, 4, 0.52]],
  [[0, 76, 4, 0.58], [4, 79, 2, 0.52], [6, 84, 4, 0.56], [10, 83, 2, 0.5], [12, 79, 4, 0.54]],
  [[0, 81, 4, 0.56], [4, 78, 2, 0.5], [6, 74, 4, 0.52], [10, 76, 2, 0.5], [12, 74, 4, 0.5]],
];

function addEvents(events, inst, list) {
  for (const ev of list) events.push({ inst, ...ev });
}

function buildTracks() {
  // -------- Track 1: 夜上海 · 雀躍 --------
  {
    const bpm = 92;
    const steps = 16 * 16;
    const events = [];
    for (let bar = 0; bar < 16; bar++) {
      const base = bar * 16;
      const chord = CH[SH_PROG[bar]];
      for (const m of chord.pad) addEvents(events, 'pad', [{ step: base, midi: m, dur: 16, vel: 0.052 }]);
      addEvents(events, 'bass', [
        { step: base, midi: chord.bass, dur: 5, vel: 0.56 },
        { step: base + 6, midi: chord.bass, dur: 2, vel: 0.33 },
        { step: base + 8, midi: bar % 4 === 3 ? chord.bass + 7 : chord.bass, dur: 4, vel: 0.45 },
        { step: base + 12, midi: bar % 2 === 1 ? chord.bass + 7 : chord.bass, dur: 3, vel: 0.35 },
      ]);
      for (const [step, midi, dur, vel] of SH_MELODY[bar]) {
        addEvents(events, 'pluck', [{ step: base + step, midi, dur, vel }]);
      }
      for (let s = 0; s < 16; s++) {
        const accent = s % 4 === 2 ? 0.125 : s % 2 === 0 ? 0.055 : 0.025;
        addEvents(events, 'shaker', [{ step: base + s, vel: accent }]);
      }
      addEvents(events, 'kick', [
        { step: base, vel: 0.28 },
        { step: base + 8, vel: 0.22 },
      ]);
      addEvents(events, 'rim', [
        { step: base + 4, vel: 0.14 },
        { step: base + 12, vel: 0.125 },
      ]);
      if (bar % 4 === 0) {
        addEvents(events, 'bell', [
          { step: base, midi: chord.pad[3] + 12, dur: 12, vel: 0.095 },
          { step: base + 8, midi: chord.pad[2] + 12, dur: 8, vel: 0.07 },
        ]);
      }
      if (bar === 15) {
        addEvents(events, 'rim', [{ step: base + 14, vel: 0.1 }, { step: base + 15, vel: 0.12 }]);
      }
    }
    this._shanghai = { key: 'shanghai', name: '夜上海 · 雀躍', caption: '城市爵士 · 92 BPM', bpm, steps, events };
  }
  // -------- Track 2: 月下玉盤 --------
  {
    const bpm = 72;
    const steps = 8 * 16;
    const events = [];
    const arpPattern = [0, 1, 2, 3, 2, 1, 2, 1];
    for (let bar = 0; bar < 8; bar++) {
      const base = bar * 16;
      const chord = MOON_CH[MOON_PROG[bar]];
      for (const m of chord.pad) addEvents(events, 'pad', [{ step: base, midi: m, dur: 16, vel: 0.06 }]);
      addEvents(events, 'bass', [
        { step: base, midi: chord.bass, dur: 8, vel: 0.45 },
        { step: base + 8, midi: bar % 2 === 1 ? chord.bass + 7 : chord.bass, dur: 7, vel: 0.3 },
      ]);
      arpPattern.forEach((idx, i) => {
        addEvents(events, 'pluck', [
          {
            step: base + i * 2,
            midi: chord.tones[idx],
            dur: 3,
            vel: [0.4, 0.28, 0.34, 0.27, 0.36, 0.28, 0.33, 0.25][i],
          },
        ]);
      });
      for (const [step, midi, dur, vel] of MOON_MELODY[bar]) {
        addEvents(events, 'pluck', [{ step: base + step, midi, dur, vel }]);
      }
      addEvents(events, 'kick', [
        { step: base, vel: 0.15 },
        { step: base + 8, vel: 0.11 },
      ]);
      addEvents(events, 'rim', [
        { step: base + 4, vel: 0.06 },
        { step: base + 12, vel: 0.055 },
      ]);
      for (const s of [2, 6, 10, 14]) addEvents(events, 'shaker', [{ step: base + s, vel: 0.038 }]);
      if (bar % 2 === 0) {
        const bellNotes = [86, 83, 84, 86][bar / 2] ?? 86;
        addEvents(events, 'bell', [{ step: base + 8, midi: bellNotes, dur: 12, vel: 0.075 }]);
      }
    }
    this._moon = { key: 'moon', name: '月下玉盤', caption: '國風氛圍 · 72 BPM', bpm, steps, events };
  }
}

function makeTrack(track) {
  const byStep = Array.from({ length: track.steps }, () => []);
  for (const ev of track.events) {
    if (ev.step >= 0 && ev.step < track.steps) byStep[ev.step].push(ev);
  }
  return { ...track, byStep };
}

export class AudioEngine {
  constructor() {
    this.ctx = null;
    this.musicOn = true;
    this.sfxOn = true;
    this.musicVolume = 0.46;
    this.sfxVolume = 0.72;
    this.trackId = 'shanghai';
    this.timer = null;
    this.currentStep = 0;
    this.nextTime = 0;
    this.tracks = {};
    this.available = false;
    this._listeners = new Set();
    this._unlockBound = false;
    this._loadPrefs();
    buildTracks.call(this);
    this.tracks.shanghai = makeTrack(this._shanghai);
    this.tracks.moon = makeTrack(this._moon);
    this._bindUnlock();
  }

  onChange(fn) {
    this._listeners.add(fn);
    return () => this._listeners.delete(fn);
  }

  _emit() {
    for (const fn of this._listeners) {
      try {
        fn(this.getState());
      } catch {
        /* ignore */
      }
    }
  }

  getState() {
    return {
      available: this.available,
      ready: !!this.ctx,
      running: this.ctx?.state === 'running',
      musicOn: this.musicOn,
      sfxOn: this.sfxOn,
      musicVolume: this.musicVolume,
      sfxVolume: this.sfxVolume,
      trackId: this.trackId,
      trackName: this.tracks[this.trackId]?.name || '',
    };
  }

  _loadPrefs() {
    try {
      const raw = localStorage.getItem(PLAY_PREFS_KEY);
      if (!raw) return;
      const p = JSON.parse(raw);
      if (p && typeof p === 'object') {
        if (typeof p.musicOn === 'boolean') this.musicOn = p.musicOn;
        if (typeof p.sfxOn === 'boolean') this.sfxOn = p.sfxOn;
        if (typeof p.musicVolume === 'number') this.musicVolume = clamp01(p.musicVolume);
        if (typeof p.sfxVolume === 'number') this.sfxVolume = clamp01(p.sfxVolume);
        if (p.trackId === 'shanghai' || p.trackId === 'moon') this.trackId = p.trackId;
      }
    } catch {
      /* ignore */
    }
  }

  _savePrefs() {
    try {
      localStorage.setItem(
        PLAY_PREFS_KEY,
        JSON.stringify({
          musicOn: this.musicOn,
          sfxOn: this.sfxOn,
          musicVolume: this.musicVolume,
          sfxVolume: this.sfxVolume,
          trackId: this.trackId,
        }),
      );
    } catch {
      /* ignore */
    }
  }

  _bindUnlock() {
    if (this._unlockBound) return;
    this._unlockBound = true;
    const unlock = () => {
      this.unlock().catch(() => {});
    };
    document.addEventListener('pointerdown', unlock, { capture: true, passive: true });
    document.addEventListener('keydown', unlock, { capture: true });
  }

  /** 建立 AudioContext（若尚未建立），並在許可時開始播放 BGM。 */
  async unlock() {
    if (!this.ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) {
        this.available = false;
        this._emit();
        return false;
      }
      try {
        this._initContext(new AC());
        this.available = true;
      } catch (err) {
        console.warn('Web Audio unavailable:', err);
        this.available = false;
        this._emit();
        return false;
      }
    }
    if (this.ctx.state === 'suspended') {
      try {
        await this.ctx.resume();
      } catch {
        /* 需要下一個手勢 */
      }
    }
    this._applyVolumes();
    if (this.musicOn) this._ensureScheduler();
    this._emit();
    return this.ctx.state === 'running';
  }

  _initContext(ctx) {
    this.ctx = ctx;
    this.master = ctx.createGain();
    this.master.gain.value = 0.9;
    this.compressor = ctx.createDynamicsCompressor();
    this.compressor.threshold.value = -18;
    this.compressor.knee.value = 16;
    this.compressor.ratio.value = 3;
    this.compressor.attack.value = 0.008;
    this.compressor.release.value = 0.24;
    this.master.connect(this.compressor);
    this.compressor.connect(ctx.destination);

    this.musicGain = ctx.createGain();
    this.musicGain.gain.value = 0;
    this.musicGain.connect(this.master);
    this.musicIn = ctx.createGain();
    this.musicIn.gain.value = 1;
    this.musicIn.connect(this.musicGain);
    this.convolver = ctx.createConvolver();
    this.convolver.buffer = this._makeImpulse(2.6, 2.8);
    this.musicWet = ctx.createGain();
    this.musicWet.gain.value = 0.36;
    this.musicIn.connect(this.convolver);
    this.convolver.connect(this.musicWet);
    this.musicWet.connect(this.musicGain);

    this.sfxGain = ctx.createGain();
    this.sfxGain.gain.value = 0;
    this.sfxGain.connect(this.master);

    // 白噪音緩衝
    const len = ctx.sampleRate;
    const buf = ctx.createBuffer(1, len, ctx.sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < len; i++) data[i] = Math.random() * 2 - 1;
    this.noiseBuffer = buf;

    document.addEventListener('visibilitychange', () => {
      if (document.hidden) this._stopScheduler();
      else if (this.ctx && this.ctx.state === 'running' && this.musicOn) this._ensureScheduler();
    });
  }

  _makeImpulse(seconds = 2.4, decay = 2.8) {
    const sr = this.ctx.sampleRate;
    const len = Math.floor(sr * seconds);
    const buffer = this.ctx.createBuffer(2, len, sr);
    for (let ch = 0; ch < 2; ch++) {
      const data = buffer.getChannelData(ch);
      let lp = 0;
      for (let i = 0; i < len; i++) {
        const t = i / len;
        const white = Math.random() * 2 - 1;
        lp = lp * 0.55 + white * 0.45;
        data[i] = lp * (1 - t) ** decay * (i < sr * 0.012 ? i / (sr * 0.012) : 1);
      }
    }
    return buffer;
  }

  _applyVolumes() {
    if (!this.ctx) return;
    const now = this.ctx.currentTime;
    const mg = this.musicOn ? this.musicVolume : 0;
    const sg = this.sfxOn ? this.sfxVolume : 0;
    this.musicGain.gain.setTargetAtTime(mg, now, 0.045);
    this.sfxGain.gain.setTargetAtTime(sg, now, 0.03);
  }

  // ------------------------------------------------------------------
  // 控制
  // ------------------------------------------------------------------
  async setMusicEnabled(on) {
    this.musicOn = !!on;
    this._savePrefs();
    if (this.musicOn) {
      if (!this.ctx) await this.unlock();
      else {
        if (this.ctx.state === 'suspended') await this.ctx.resume().catch(() => {});
        this._applyVolumes();
        this._ensureScheduler();
      }
    } else {
      this._stopScheduler();
      this._applyVolumes();
    }
    this._emit();
  }

  toggleMusic() {
    return this.setMusicEnabled(!this.musicOn);
  }

  async setSfxEnabled(on) {
    this.sfxOn = !!on;
    if (this.sfxOn && !this.ctx) await this.unlock();
    this._applyVolumes();
    this._savePrefs();
    this._emit();
  }

  toggleSfx() {
    return this.setSfxEnabled(!this.sfxOn);
  }

  setMusicVolume(v) {
    this.musicVolume = clamp01(v);
    this._applyVolumes();
    this._savePrefs();
    this._emit();
  }

  setSfxVolume(v) {
    this.sfxVolume = clamp01(v);
    this._applyVolumes();
    this._savePrefs();
    this._emit();
  }

  async setTrack(id) {
    if (!this.tracks[id] || id === this.trackId) return;
    this.trackId = id;
    this.currentStep = 0;
    this._savePrefs();
    if (this.musicOn && this.ctx) {
      if (!this.timer) this._ensureScheduler();
      else this.nextTime = this.ctx.currentTime + 0.08;
    }
    this._emit();
  }

  _ensureScheduler() {
    if (!this.ctx || this.timer || document.hidden || !this.musicOn) return;
    if (this.ctx.state !== 'running') return;
    this.nextTime = Math.max(this.nextTime, this.ctx.currentTime + 0.07);
    if (this.nextTime < this.ctx.currentTime + 0.02) this.nextTime = this.ctx.currentTime + 0.07;
    this.timer = setInterval(() => this._schedulerTick(), 28);
  }

  _stopScheduler() {
    if (this.timer) {
      clearInterval(this.timer);
      this.timer = null;
    }
  }

  _schedulerTick() {
    const ctx = this.ctx;
    const track = this.tracks[this.trackId];
    if (!ctx || !track) return;
    if (ctx.state !== 'running' || !this.musicOn) return;
    if (this.nextTime < ctx.currentTime) this.nextTime = ctx.currentTime + 0.065;
    const stepDur = 60 / track.bpm / 4;
    let guard = 0;
    while (this.nextTime < ctx.currentTime + 0.16 && guard < 32) {
      guard++;
      const step = this.currentStep % track.steps;
      const events = track.byStep[step];
      if (events) {
        for (const ev of events) {
          try {
            this._scheduleMusicEvent(ev, this.nextTime, stepDur, track);
          } catch (err) {
            /* 單一音符失敗不應中斷整首樂曲 */
          }
        }
      }
      this.nextTime += stepDur;
      this.currentStep = (step + 1) % track.steps;
    }
  }

  _scheduleMusicEvent(ev, time, stepDur, track) {
    const durSec = (ev.dur || 2) * stepDur;
    switch (ev.inst) {
      case 'pad':
        this._playPad(ev.midi, time, durSec, ev.vel);
        break;
      case 'bass':
        this._playBass(ev.midi, time, durSec, ev.vel);
        break;
      case 'pluck':
        this._playPluck(ev.midi, time, durSec, ev.vel);
        break;
      case 'bell':
        this._playBell(ev.midi, time, ev.vel, Math.max(0.9, durSec));
        break;
      case 'kick':
        this._playKick(time, ev.vel);
        break;
      case 'shaker':
        this._playShaker(time, ev.vel);
        break;
      case 'rim':
        this._playRim(time, ev.vel);
        break;
      default:
        break;
    }
  }

  // ------------------------------------------------------------------
  // 樂器
  // ------------------------------------------------------------------
  _osc(type, freq, time, stopTime, dest, detune = 0) {
    const o = this.ctx.createOscillator();
    o.type = type;
    o.frequency.setValueAtTime(freq, time);
    if (detune) o.detune.setValueAtTime(detune, time);
    o.connect(dest);
    o.start(time);
    o.stop(stopTime);
    return o;
  }

  _playPad(note, time, durSec, vel) {
    const ctx = this.ctx;
    const f = midiToFreq(note);
    const out = ctx.createGain();
    out.gain.setValueAtTime(0.0001, time);
    out.gain.linearRampToValueAtTime(vel, time + Math.min(0.65, durSec * 0.3));
    out.gain.setValueAtTime(vel, time + Math.max(0.05, durSec - 0.08));
    out.gain.exponentialRampToValueAtTime(0.0001, time + durSec + 1.05);
    out.connect(this.musicIn);
    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = 870;
    filter.Q.value = 0.35;
    filter.connect(out);
    this._osc('triangle', f, time, time + durSec + 1.08, filter, -4);
    this._osc('triangle', f, time, time + durSec + 1.08, filter, 4);
    const sineG = ctx.createGain();
    sineG.gain.value = 0.38;
    sineG.connect(filter);
    this._osc('sine', f, time, time + durSec + 1.08, sineG);
  }

  _playPluck(note, time, durSec, vel) {
    const ctx = this.ctx;
    const f = midiToFreq(note);
    const out = ctx.createGain();
    const peak = vel * 0.3;
    const life = Math.max(0.55, durSec * 1.6 + 0.28);
    out.gain.setValueAtTime(0.0001, time);
    out.gain.linearRampToValueAtTime(peak, time + 0.008);
    out.gain.exponentialRampToValueAtTime(0.0001, time + life);
    out.connect(this.musicIn);
    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(3000, time);
    filter.frequency.exponentialRampToValueAtTime(1400, time + life);
    filter.Q.value = 0.6;
    filter.connect(out);
    const o1 = this._osc('triangle', f, time, time + life + 0.04, filter);
    o1.detune.setValueAtTime(3, time);
    o1.detune.exponentialRampToValueAtTime(0, time + 0.1);
    const g2 = ctx.createGain();
    g2.gain.value = 0.16;
    g2.connect(filter);
    this._osc('sine', f * 2, time, time + life + 0.04, g2);
    const g3 = ctx.createGain();
    g3.gain.value = 0.035;
    g3.connect(filter);
    this._osc('sine', f * 3, time, time + Math.min(life, 0.6), g3);
  }

  _playBell(note, time, vel, durSec = 1.5) {
    const ctx = this.ctx;
    const f = midiToFreq(note);
    const out = ctx.createGain();
    const life = Math.max(1.2, durSec);
    out.gain.setValueAtTime(0.0001, time);
    out.gain.linearRampToValueAtTime(vel * 0.55, time + 0.006);
    out.gain.exponentialRampToValueAtTime(0.0001, time + life);
    out.connect(this.musicIn);
    this._osc('sine', f, time, time + life + 0.05, out);
    const g2 = ctx.createGain();
    g2.gain.setValueAtTime(0.0001, time);
    g2.gain.linearRampToValueAtTime(vel * 0.17, time + 0.004);
    g2.gain.exponentialRampToValueAtTime(0.0001, time + life * 0.55);
    g2.connect(this.musicIn);
    this._osc('sine', f * 2.76, time, time + life * 0.6, g2);
    const g3 = ctx.createGain();
    g3.gain.setValueAtTime(0.0001, time);
    g3.gain.linearRampToValueAtTime(vel * 0.07, time + 0.004);
    g3.gain.exponentialRampToValueAtTime(0.0001, time + life * 0.32);
    g3.connect(this.musicIn);
    this._osc('sine', f * 5.4, time, time + life * 0.38, g3);
  }

  _playBass(note, time, durSec, vel) {
    const ctx = this.ctx;
    const f = midiToFreq(note);
    const out = ctx.createGain();
    out.gain.setValueAtTime(0.0001, time);
    out.gain.linearRampToValueAtTime(vel * 0.52, time + 0.02);
    out.gain.linearRampToValueAtTime(vel * 0.34, time + Math.min(0.3, durSec * 0.8));
    out.gain.setValueAtTime(vel * 0.34, time + Math.max(0.03, durSec - 0.06));
    out.gain.exponentialRampToValueAtTime(0.0001, time + durSec + 0.16);
    out.connect(this.musicIn);
    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = 420;
    filter.Q.value = 0.6;
    filter.connect(out);
    this._osc('sine', f, time, time + durSec + 0.18, filter);
    const g2 = ctx.createGain();
    g2.gain.value = 0.22;
    g2.connect(filter);
    this._osc('triangle', f, time, time + durSec + 0.18, g2);
  }

  _playKick(time, vel) {
    const ctx = this.ctx;
    const o = ctx.createOscillator();
    o.type = 'sine';
    o.frequency.setValueAtTime(118, time);
    o.frequency.exponentialRampToValueAtTime(43, time + 0.13);
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, time);
    g.gain.linearRampToValueAtTime(vel * 0.62, time + 0.008);
    g.gain.exponentialRampToValueAtTime(0.0001, time + 0.27);
    o.connect(g);
    g.connect(this.musicIn);
    o.start(time);
    o.stop(time + 0.3);
  }

  _noiseSource(duration, time) {
    const src = this.ctx.createBufferSource();
    src.buffer = this.noiseBuffer;
    src.loop = true;
    src.start(time, Math.random() * 0.5, duration + 0.03);
    return src;
  }

  _playShaker(time, vel) {
    const ctx = this.ctx;
    const src = this._noiseSource(0.075, time);
    const hp = ctx.createBiquadFilter();
    hp.type = 'highpass';
    hp.frequency.value = 5600;
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, time);
    g.gain.linearRampToValueAtTime(vel * 0.85, time + 0.012);
    g.gain.exponentialRampToValueAtTime(0.0001, time + 0.065);
    src.connect(hp);
    hp.connect(g);
    g.connect(this.musicIn);
  }

  _playRim(time, vel) {
    const ctx = this.ctx;
    const src = this._noiseSource(0.07, time);
    const bp = ctx.createBiquadFilter();
    bp.type = 'bandpass';
    bp.frequency.value = 1700;
    bp.Q.value = 2.2;
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, time);
    g.gain.linearRampToValueAtTime(vel * 0.9, time + 0.004);
    g.gain.exponentialRampToValueAtTime(0.0001, time + 0.055);
    src.connect(bp);
    bp.connect(g);
    g.connect(this.musicIn);
    const og = ctx.createGain();
    og.gain.setValueAtTime(0.0001, time);
    og.gain.linearRampToValueAtTime(vel * 0.28, time + 0.003);
    og.gain.exponentialRampToValueAtTime(0.0001, time + 0.06);
    og.connect(this.musicIn);
    this._osc('triangle', 880, time, time + 0.07, og);
  }

  // ------------------------------------------------------------------
  // 音效
  // ------------------------------------------------------------------
  _sfxTone({ freq, to, type = 'sine', dur = 0.2, attack = 0.005, gain = 0.15, delay = 0, filterFreq = null, q = 0.8 }) {
    const ctx = this.ctx;
    const t = ctx.currentTime + delay;
    const o = ctx.createOscillator();
    o.type = type;
    o.frequency.setValueAtTime(freq, t);
    if (to) o.frequency.exponentialRampToValueAtTime(Math.max(20, to), t + dur);
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(gain, t + attack);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur + 0.02);
    if (filterFreq) {
      const f = ctx.createBiquadFilter();
      f.type = 'lowpass';
      f.frequency.value = filterFreq;
      f.Q.value = q;
      o.connect(f);
      f.connect(g);
    } else o.connect(g);
    g.connect(this.sfxGain);
    o.start(t);
    o.stop(t + dur + 0.05);
  }

  _sfxNoise({ dur = 0.07, type = 'bandpass', freq = 1800, toFreq = null, q = 0.9, gain = 0.18, attack = 0.003, delay = 0 }) {
    const ctx = this.ctx;
    const t = ctx.currentTime + delay;
    const src = this._noiseSource(dur + 0.02, t);
    const f = ctx.createBiquadFilter();
    f.type = type;
    f.frequency.setValueAtTime(freq, t);
    if (toFreq) f.frequency.exponentialRampToValueAtTime(toFreq, t + dur);
    f.Q.value = q;
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(gain, t + attack);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    src.connect(f);
    f.connect(g);
    g.connect(this.sfxGain);
  }

  _sfxClack(delay = 0, pitch = 1, gain = 0.26) {
    this._sfxNoise({ dur: 0.055, freq: 1550 * pitch, toFreq: 900 * pitch, q: 1.1, gain, delay });
    this._sfxTone({ freq: 210 * pitch, to: 105 * pitch, dur: 0.07, gain: gain * 0.75, delay });
    this._sfxNoise({ dur: 0.03, type: 'highpass', freq: 3600, gain: gain * 0.35, delay: delay + 0.008 });
  }

  _sfxPluck(freq, delay, dur = 0.45, gain = 0.12, type = 'triangle') {
    this._sfxTone({ freq, type, dur, gain, delay, attack: 0.006, filterFreq: 3600 });
    this._sfxTone({ freq: freq * 2, type: 'sine', dur: dur * 0.55, gain: gain * 0.25, delay, attack: 0.004 });
  }

  /** 播放指定音效；audio 尚未解鎖時會安靜地略過。 */
  playSfx(name, opts = {}) {
    if (!this.sfxOn || !this.ctx || this.ctx.state !== 'running') return;
    try {
      switch (name) {
        case 'click':
          this._sfxTone({ freq: 760, to: 620, type: 'sine', dur: 0.055, gain: 0.07 });
          this._sfxNoise({ dur: 0.025, type: 'highpass', freq: 3000, gain: 0.035 });
          break;
        case 'select':
          this._sfxClack(0, 1.65, 0.115);
          this._sfxTone({ freq: 1040, to: 880, dur: 0.06, gain: 0.035, type: 'sine' });
          break;
        case 'discard':
          this._sfxClack(0, 0.94 + Math.random() * 0.1, 0.29);
          break;
        case 'draw':
          this._sfxNoise({ dur: 0.07, freq: 800, toFreq: 2600, q: 0.7, gain: 0.065 });
          this._sfxTone({ freq: 1320, dur: 0.045, gain: 0.03, type: 'sine', delay: 0.02 });
          break;
        case 'deal': {
          const notes = [74, 78, 81, 86, 90];
          notes.forEach((f, i) => this._sfxPluck(440 * 2 ** ((f - 69) / 12), i * 0.055, 0.32, 0.085));
          this._sfxNoise({ dur: 0.3, type: 'highpass', freq: 2500, gain: 0.05, attack: 0.03 });
          break;
        }
        case 'peng':
          this._sfxClack(0, 0.9, 0.32);
          this._sfxClack(0.09, 1.0, 0.2);
          this._sfxPluck(293.66, 0.02, 0.34, 0.11);
          this._sfxPluck(440, 0.07, 0.36, 0.1);
          this._sfxPluck(587.33, 0.12, 0.42, 0.1);
          break;
        case 'gang':
          this._sfxTone({ freq: 108, to: 46, dur: 0.32, gain: 0.28, type: 'sine' });
          this._sfxClack(0, 0.78, 0.34);
          this._sfxClack(0.12, 0.9, 0.25);
          this._sfxNoise({ dur: 0.5, freq: 1900, toFreq: 5200, type: 'bandpass', q: 0.6, gain: 0.07, attack: 0.025 });
          this._sfxPluck(392, 0.1, 0.5, 0.11);
          break;
        case 'chow':
          this._sfxClack(0, 1.3, 0.18);
          this._sfxPluck(523.25, 0, 0.25, 0.085);
          this._sfxPluck(659.25, 0.07, 0.28, 0.085);
          this._sfxPluck(783.99, 0.14, 0.32, 0.09);
          break;
        case 'hu':
        case 'win': {
          const soft = opts && opts.soft ? 0.62 : 1;
          const seq = [523.25, 659.25, 783.99, 1046.5, 1318.5, 1567.98];
          seq.forEach((f, i) => {
            this._sfxPluck(f, i * 0.07, 0.58, 0.12 * soft);
            this._sfxTone({ freq: f * 2, type: 'sine', dur: 0.32, gain: 0.023 * soft, delay: i * 0.07 + 0.004 });
          });
          this._sfxTone({ freq: 130.81, type: 'triangle', dur: 1.3, gain: 0.12 * soft, attack: 0.02, delay: 0.02 });
          this._sfxTone({ freq: 196, type: 'sine', dur: 1.25, gain: 0.085 * soft, attack: 0.03, delay: 0.02 });
          this._sfxTone({ freq: 261.63, type: 'triangle', dur: 1.2, gain: 0.065 * soft, attack: 0.04, delay: 0.02 });
          this._sfxNoise({ dur: 1.1, type: 'highpass', freq: 4200, gain: 0.035 * soft, attack: 0.12 });
          break;
        }
        case 'drawgame':
          this._sfxTone({ freq: 392, dur: 0.5, gain: 0.09, type: 'sine' });
          this._sfxTone({ freq: 329.63, dur: 0.6, gain: 0.08, type: 'sine', delay: 0.2 });
          this._sfxNoise({ dur: 0.6, freq: 700, toFreq: 220, q: 0.5, gain: 0.06 });
          break;
        case 'turn':
          this._sfxTone({ freq: 1174.66, dur: 0.28, gain: 0.055, type: 'sine' });
          this._sfxTone({ freq: 1760, dur: 0.3, gain: 0.035, type: 'sine', delay: 0.055 });
          break;
        case 'join':
          this._sfxPluck(659.25, 0, 0.28, 0.08);
          this._sfxPluck(880, 0.09, 0.36, 0.085);
          break;
        case 'tick':
          this._sfxTone({ freq: 1300, dur: 0.032, gain: 0.04, type: 'square', filterFreq: 2600 });
          break;
        case 'error':
          this._sfxTone({ freq: 170, to: 120, dur: 0.14, gain: 0.11, type: 'sawtooth', filterFreq: 700 });
          this._sfxTone({ freq: 150, to: 105, dur: 0.16, gain: 0.09, type: 'sawtooth', filterFreq: 650, delay: 0.1 });
          break;
        default:
          break;
      }
    } catch (err) {
      /* 音效失敗不影響遊戲 */
    }
  }
}
