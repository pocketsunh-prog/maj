/**
 * 真人感神經語音對白：預先產生的 MP3 存在 APK 內，離線也能播放。
 * 配音是 AI 語音合成（非真人錄音）；每一句都同步顯示字幕氣泡。
 */
import voiceData from './voiceData.json';

export const VOICE_CHARACTERS = voiceData;

export class VoiceBox {
  constructor({ onSay = () => {}, onStart = () => {}, onEnd = () => {} } = {}) {
    this.enabled = true;
    this.volume = 0.92;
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
   * @param {object} [opts] { silent?:boolean, chance?:number, preferIndex?:number }
   * @returns {{char:string,label:string,text:string,file:string}|null}
   */
  say(char, group, opts = {}) {
    const available = voiceData?.[char]?.lines?.[group];
    if (!available?.length) return null;
    if (opts.chance != null && Math.random() > opts.chance) return null;
    let index = opts.preferIndex != null ? opts.preferIndex : Math.floor(Math.random() * available.length);
    if (available.length > 1 && available[index].file === this.lastFile) index = (index + 1) % available.length;
    const line = available[index];
    const payload = { char, label: voiceData[char].label, text: line.text, file: line.file, group };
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
export function voiceLine(char, group, index = 0) {
  const lines = voiceData?.[char]?.lines?.[group];
  if (!lines?.length) return null;
  return lines[index % lines.length];
}
