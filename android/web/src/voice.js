/**
 * 摸魚三缺一・Q雀麻將館 — 真人感神經語音對白
 * 預設語言：廣東話（zh-HK 神經語音，聲道較有戲）；可切換國語（舊版配音）。
 * 所有 MP3 已預先合成並存在 APK／網站內，離線都能播放；每句同步顯示字幕。
 * 配音是 AI 語音合成（不是真人錄音）。
 */
import voiceData from './voiceData.json';

export const VOICE_LANGS = ['cantonese', 'mandarin'];
export const VOICE_LANG_LABELS = { cantonese: '廣東話', mandarin: '國語' };
export const VOICE_CHARACTERS = voiceData[voiceData.defaultLang || 'cantonese'] || voiceData.cantonese;

export class VoiceBox {
  constructor({ onSay = () => {}, onStart = () => {}, onEnd = () => {} } = {}) {
    this.enabled = true;
    this.volume = 0.92;
    this.lang = voiceData.defaultLang || 'cantonese';
    this.onSay = onSay;
    this.onStart = onStart;
    this.onEnd = onEnd;
    this.audio = null;
    this.current = null;
    this.lastFile = '';
    this.token = 0;
  }

  setEnabled(on) {
    this.enabled = !!on;
    if (!this.enabled) this.stop();
  }

  setVolume(v) {
    this.volume = Math.min(1, Math.max(0, Number(v) || 0));
    if (this.audio) this.audio.volume = this.volume;
  }

  /** 切換配音語言：cantonese（預設）或 mandarin。 */
  setLanguage(lang) {
    const next = voiceData[lang] ? lang : (voiceData.defaultLang || 'cantonese');
    if (next === this.lang) return this.lang;
    this.stop();
    this.lang = next;
    this.lastFile = '';
    return this.lang;
  }

  getLanguage() {
    return this.lang;
  }

  getDictionary() {
    return voiceData[this.lang] || voiceData[voiceData.defaultLang || 'cantonese'] || {};
  }

  stop() {
    this.token++;
    if (this.audio) {
      try {
        this.audio.pause();
        this.audio.src = '';
      } catch { /* ignore */ }
      this.audio = null;
    }
    this.current = null;
    this.onEnd();
  }

  /**
   * @param {string} char manni|dabao|zhou|honghong
   * @param {string} group greet|taunt|discard|peng|gang|hu|lose|draw|easy
   * @param {object} [opts] { silent?:boolean, chance?:number, preferIndex?:number, lang?:'cantonese'|'mandarin' }
   * @returns {{char:string,label:string,text:string,file:string,lang:string}|null}
   */
  say(char, group, opts = {}) {
    const lang = opts.lang && voiceData[opts.lang] ? opts.lang : this.lang;
    const dict = voiceData[lang] || this.getDictionary();
    const available = dict?.[char]?.lines?.[group];
    if (!available?.length) return null;
    if (opts.chance != null && Math.random() > opts.chance) return null;
    let index = opts.preferIndex != null ? opts.preferIndex : Math.floor(Math.random() * available.length);
    if (available.length > 1 && available[index].file === this.lastFile) index = (index + 1) % available.length;
    const line = available[index];
    const payload = { char, label: dict[char].label, text: line.text, file: line.file, group, lang };
    this.lastFile = line.file;
    this.onSay(payload);
    if (this.enabled && !opts.silent) this._play(payload);
    return payload;
  }

  _play(payload) {
    const token = ++this.token;
    if (this.audio) {
      try {
        this.audio.pause();
        this.audio.src = '';
      } catch { /* ignore */ }
      this.audio = null;
    }
    this.onEnd();
    try {
      const a = new Audio(payload.file);
      a.volume = this.volume;
      a.preload = 'auto';
      this.audio = a;
      this.current = payload;
      let ended = false;
      const finish = () => {
        if (ended || token !== this.token) return;
        ended = true;
        if (this.audio === a) this.audio = null;
        if (token === this.token) this.current = null;
        this.onEnd(payload);
      };
      a.addEventListener('ended', finish);
      a.addEventListener('error', finish);
      this.onStart(payload);
      a.play().catch(() => finish());
    } catch {
      this.onEnd(payload);
    }
  }
}

/** 給主程式用的角色台詞查詢（不播放語音時也用來顯示文字）。 */
export function voiceLine(char, group, index = 0, lang = 'cantonese') {
  const dict = voiceData[lang] || voiceData.cantonese;
  const lines = dict?.[char]?.lines?.[group];
  if (!lines?.length) return null;
  return lines[index % lines.length];
}
