/**
 * 明星三缺一・Q雀麻將館 — 本機四人牌局控制器
 * 直接以 shared/engine.mjs 裁決，座位 0 是玩家，座位 1–3 是 Q 版明星。
 * classic：完整吃碰槓胡四人牌局（明星用 AI）。
 * easy：大牌心願簡易模式（createAcademyRound、好運摸牌、明星只陪打）。
 * 這裡不碰 DOM、不碰存檔；透過 onChange(snapshot) / onFinish(payload) 通知 UI。
 */
import {
  createRound,
  getPlayerView,
  getSelfActions,
  discardTile,
  resolveClaims,
  declareHu,
  declareAnGang,
  declareAddGang,
  GameError,
} from '../../../shared/engine.mjs';
import { chooseSelfAction, chooseClaim, chooseAutoDiscard } from '../../../shared/ai.mjs';
import { createAcademyRound, getLesson, publicLesson } from '../../../shared/academy.mjs';

export const AI_SEATS = Object.freeze([
  { char: 'dabao', name: '大寶', avatar: 'ai:dabao', title: '開心笑匠' },
  { char: 'zhou', name: '周先生', avatar: 'ai:zhou', title: '儒雅智者' },
  { char: 'honghong', name: '紅紅', avatar: 'ai:honghong', title: '鬼馬新星' },
]);

function humanName(profile) {
  const name = String(profile?.nickname || '').trim();
  return name || '小雀';
}

/**
 * 建立 local match 的初始狀態。純函式，方便 Node 測試。
 */
export function createLocalState({ mode = 'classic', lessonId = null, handNo = 1, dealer = 0, scores = [0, 0, 0, 0], rng = Math.random } = {}) {
  if (mode === 'easy') {
    const lesson = getLesson(lessonId);
    if (!lesson) throw new GameError('找不到這個大牌心願，請重新選擇。');
    return createAcademyRound({ lessonId, handNo, scores, rng });
  }
  return createRound({ dealer, handNo, scores, teamMode: false, rng });
}

export class LocalMatch {
  /**
   * @param {object} options
   * @param {'classic'|'easy'} [options.mode]
   * @param {string|null} [options.lessonId]
   * @param {object|null} [options.profile]
   * @param {Function} [options.rng]
   * @param {Function} [options.schedule]
   * @param {Function} [options.cancel]
   * @param {Function} [options.onChange]
   * @param {Function} [options.onFinish]
   */
  constructor({ mode = 'classic', lessonId = null, profile = null, rng = Math.random, schedule = (fn, ms) => setTimeout(fn, ms), cancel = (id) => clearTimeout(id), onChange = () => {}, onFinish = () => {}, aiDelay = 700, easyAiDelay = 480 } = {}) {
    this.mode = mode === 'easy' ? 'easy' : 'classic';
    this.lessonId = this.mode === 'easy' ? lessonId : null;
    this.profile = profile || { nickname: '小雀' };
    this.rng = rng || Math.random;
    this.scheduleFn = schedule;
    this.cancelFn = cancel;
    this.onChange = onChange;
    this.onFinish = onFinish;
    this.aiDelay = aiDelay;
    this.easyAiDelay = easyAiDelay;
    this.state = null;
    this.timers = new Set();
    this.generation = 0;
    this.aiChoices = null;
    this.aiThinkingSeat = null;
    this.finishedKey = null;
    this.roundSeq = 0;
    this.roomId = `local_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 7)}`;
  }

  _clearTimers() {
    this.generation++;
    for (const id of this.timers) {
      try { this.cancelFn(id); } catch { /* ignore */ }
    }
    this.timers.clear();
    this.aiChoices = null;
    this.aiThinkingSeat = null;
  }

  _later(fn, ms) {
    const gen = this.generation;
    const id = this.scheduleFn(() => {
      this.timers.delete(id);
      if (gen !== this.generation) return;
      fn();
    }, ms);
    this.timers.add(id);
    return id;
  }

  destroy() {
    this._clearTimers();
    this.onChange = () => {};
    this.onFinish = () => {};
    this.state = null;
  }

  /**
   * 開新的一局。
   * @param {object} options
   * @param {number} [options.handNo] 第幾局（遞增，用於防止重複結算）
   * @param {number} [options.dealer] 莊家座位（本地經典模式；簡易模式固定玩家）
   * @param {number[]} [options.scores] 這局開始時的累積分數
   * @param {boolean} [options.resetScores] 是否歸零，用於重新開始簡易課程
   * @param {string} [options.lessonId] 簡易模式可換一個心願
   */
  start({ handNo = 1, dealer = 0, scores = [0, 0, 0, 0], resetScores = false, lessonId = this.lessonId } = {}) {
    this._clearTimers();
    if (this.mode === 'easy') {
      if (lessonId) this.lessonId = lessonId;
      this.state = createLocalState({ mode: 'easy', lessonId: this.lessonId, handNo, dealer: 0, scores: resetScores ? [0, 0, 0, 0] : scores, rng: this.rng });
    } else {
      this.state = createLocalState({ mode: 'classic', handNo, dealer, scores: resetScores ? [0, 0, 0, 0] : scores, rng: this.rng });
    }
    this.finishedKey = null;
    this.roundSeq++;
    this._emit();
    this._progress();
    return this.snapshot;
  }

  _roomView() {
    const st = this.state;
    const youName = humanName(this.profile);
    const seats = [
      {
        seat: 0,
        occupied: true,
        userId: 'local',
        name: youName,
        avatar: 'you',
        isAI: false,
        botPersona: null,
        connected: true,
        replaced: false,
        isHost: true,
        score: st ? st.scores[0] : 0,
      },
      ...AI_SEATS.map((a, i) => ({
        seat: i + 1,
        occupied: true,
        userId: null,
        name: a.name,
        avatar: a.avatar,
        isAI: true,
        botPersona: a.char,
        connected: true,
        replaced: false,
        isHost: false,
        score: st ? st.scores[i + 1] : 0,
      })),
    ];
    return {
      code: null,
      solo: true,
      teamMode: false,
      phase: st && st.phase === 'over' ? 'roundOver' : 'playing',
      hostId: 'local',
      handNo: st ? st.handNo : 1,
      seats,
    };
  }

  get snapshot() {
    if (!this.state) return null;
    const st = this.state;
    const view = getPlayerView(st, 0);
    view.deadline = 0;
    if (this.mode === 'easy') {
      view.claimOptions = null;
      view.claimWaiting = false;
      view.selfActions.angang = [];
      view.selfActions.addGang = [];
    }
    const lesson = this.mode === 'easy' ? getLesson(this.lessonId) : null;
    const meta = {
      code: null,
      solo: true,
      teamMode: false,
      modeKind: this.mode,
      hostId: 'local',
      phase: st.phase === 'over' ? 'roundOver' : 'playing',
      roomId: this.roomId,
      youSeat: 0,
      isHost: true,
      serverNow: Date.now(),
      academy: lesson ? { mode: 'easy', lessonId: lesson.id, lesson: publicLesson(lesson) } : null,
    };
    return { view, meta, room: this._roomView(), thinkingSeat: this.aiThinkingSeat };
  }

  _emit() {
    if (!this.onChange || !this.state) return;
    try {
      this.onChange(this.snapshot);
    } catch (err) {
      console.error('[localMatch] onChange error', err);
    }
  }

  _finishIfNeeded() {
    const st = this.state;
    if (!st || st.phase !== 'over' || !st.result) return;
    const key = `${this.roundSeq}:${st.handNo}`;
    if (this.finishedKey === key) return;
    this.finishedKey = key;
    try {
      this.onFinish({ result: st.result, snapshot: this.snapshot, mode: this.mode, lessonId: this.lessonId });
    } catch (err) {
      console.error('[localMatch] onFinish error', err);
    }
  }

  _progress() {
    const st = this.state;
    if (!st) return;
    if (st.phase === 'over') {
      this.aiThinkingSeat = null;
      this._emit();
      this._finishIfNeeded();
      return;
    }
    if (st.phase === 'claiming') {
      if (!st.pendingClaim) return this._progress();
      if (this.mode === 'easy') {
        // 大牌心願：明星只陪打，所有吃碰槓胡宣告自動過牌（與網頁版大牌學堂一致）。
        const decisions = {};
        for (const key of Object.keys(st.pendingClaim.options)) decisions[Number(key)] = { type: 'pass' };
        resolveClaims(st, decisions);
        this._emit();
        return this._progress();
      }
      if (!this.aiChoices) {
        const choices = {};
        for (const key of Object.keys(st.pendingClaim.options)) {
          const seat = Number(key);
          if (seat === 0 || seat in st.pendingClaim.decisions) continue;
          try {
            choices[seat] = chooseClaim(st, seat, { rng: this.rng });
          } catch {
            choices[seat] = { type: 'pass' };
          }
        }
        this.aiChoices = choices;
      }
      const opts = st.pendingClaim.options[0];
      const waitingHuman = !!opts && !(0 in st.pendingClaim.decisions);
      this.aiThinkingSeat = null;
      if (waitingHuman) {
        this._emit();
        return;
      }
      const decisions = { ...this.aiChoices };
      this.aiChoices = null;
      resolveClaims(st, decisions);
      this._emit();
      return this._progress();
    }
    if (st.phase === 'discard') {
      if (st.turn === 0) {
        this.aiThinkingSeat = null;
        this._emit();
        return;
      }
      const seat = st.turn;
      if (this.aiThinkingSeat === seat) {
        this._emit();
        return;
      }
      this.aiThinkingSeat = seat;
      this.aiChoices = null;
      this._emit();
      const delay = this.mode === 'easy' ? this.easyAiDelay : this.aiDelay;
      this._later(() => this._takeAiTurn(seat), delay);
      return;
    }
    this._emit();
  }

  _applySelfAction(seat, action) {
    const st = this.state;
    if (!st || st.phase !== 'discard' || st.turn !== seat) return;
    const type = action.type || action.action;
    if (type === 'hu') declareHu(st, seat);
    else if (type === 'angang') declareAnGang(st, seat, Number(action.tileType));
    else if (type === 'addgang') declareAddGang(st, seat, Number(action.tileType));
    else if (type === 'discard') discardTile(st, seat, Number(action.tileId));
    else throw new GameError('無法識別的動作。');
  }

  _takeAiTurn(seat) {
    const st = this.state;
    if (!st || st.phase !== 'discard' || st.turn !== seat) return;
    this.aiThinkingSeat = null;
    try {
      if (this.mode === 'easy') {
        // 簡易模式明星只摸牌、打牌；不胡、不槓、不搶牌。
        const tileId = chooseAutoDiscard(st, seat, { rng: this.rng });
        discardTile(st, seat, tileId);
      } else {
        const action = chooseSelfAction(st, seat, { rng: this.rng });
        this._applySelfAction(seat, action);
      }
    } catch (err) {
      console.error('[localMatch] AI action failed, falling back to discard', err);
      try {
        if (st.phase === 'discard' && st.turn === seat) discardTile(st, seat, st.hands[seat][0]);
      } catch (err2) {
        console.error('[localMatch] AI fallback failed', err2);
      }
    }
    this._emit();
    this._progress();
  }

  _normalizeHumanClaim(raw, opts) {
    const type = raw?.action || raw?.type || 'pass';
    if (type === 'pass') return { type: 'pass' };
    if (type === 'hu' && opts.hu) return { type: 'hu' };
    if (type === 'gang' && opts.gang) return { type: 'gang' };
    if (type === 'peng' && opts.peng) return { type: 'peng' };
    if (type === 'chow' && Array.isArray(opts.chow) && opts.chow.length > 0) {
      const rawStart = raw.chowStart ?? raw.start;
      if (rawStart == null || rawStart === '') return { type: 'pass' };
      const start = Number(rawStart);
      const candidate = opts.chow.find((c) => c.start === start);
      if (candidate) return { type: 'chow', start: candidate.start };
    }
    return null;
  }

  /**
   * 玩家送出動作（與網頁版 game:action 結構相同）。
   * @param {{action:string,tileId?:number,tileType?:number,chowStart?:number}} action
   * @returns {{ok:boolean,error?:string}}
   */
  humanAction(action) {
    const st = this.state;
    if (!st) return { ok: false, error: '目前沒有進行中的牌局。' };
    if (st.phase === 'over') return { ok: false, error: '這一局已經結束了。' };
    try {
      if (st.phase === 'claiming') {
        if (this.mode === 'easy') return { ok: false, error: '大牌心願模式不需要搶牌，專心做好你的大牌吧。' };
        const opts = st.pendingClaim?.options?.[0];
        if (!opts || 0 in st.pendingClaim.decisions) return { ok: false, error: '現在沒有可以宣告的牌。' };
        const choice = this._normalizeHumanClaim(action, opts);
        if (!choice) return { ok: false, error: '目前不能這樣宣告，請選擇可用按鈕或「過」。' };
        if (!this.aiChoices) {
          const choices = {};
          for (const key of Object.keys(st.pendingClaim.options)) {
            const seat = Number(key);
            if (seat === 0) continue;
            try { choices[seat] = chooseClaim(st, seat, { rng: this.rng }); } catch { choices[seat] = { type: 'pass' }; }
          }
          this.aiChoices = choices;
        }
        const decisions = { ...this.aiChoices, 0: choice };
        this.aiChoices = null;
        resolveClaims(st, decisions);
        this._emit();
        this._progress();
        return { ok: true };
      }
      if (st.phase !== 'discard' || st.turn !== 0) return { ok: false, error: '現在不是你的回合。' };
      const type = action?.action || action?.type;
      if (this.mode === 'easy' && (type === 'angang' || type === 'addgang')) {
        return { ok: false, error: '大牌心願模式不設槓牌，專心把目標牌湊齊吧。' };
      }
      if (type === 'discard') {
        const tileId = Number(action.tileId);
        if (!Number.isInteger(tileId) || !st.hands[0].includes(tileId)) return { ok: false, error: '請選擇要打出的牌。' };
        discardTile(st, 0, tileId);
      } else if (type === 'hu') {
        declareHu(st, 0);
      } else if (type === 'angang') {
        declareAnGang(st, 0, Number(action.tileType));
      } else if (type === 'addgang') {
        declareAddGang(st, 0, Number(action.tileType));
      } else if (type === 'pass' || type === 'peng' || type === 'chow' || type === 'gang') {
        return { ok: false, error: '現在不是可以宣告別人打牌的時機。' };
      } else {
        return { ok: false, error: '無法識別的動作。' };
      }
      this._emit();
      this._progress();
      return { ok: true };
    } catch (err) {
      const message = err?.message || '這個動作目前不能使用。';
      return { ok: false, error: message };
    }
  }

  /** 重新開始目前這一局（分數歸零）。 */
  restart(options = {}) {
    const st = this.state;
    const handNo = options.handNo ?? ((st?.handNo || 1) + 1);
    return this.start({ handNo, dealer: 0, scores: [0, 0, 0, 0], resetScores: true, ...options });
  }

  /** 經典模式下一局（保留分數與輪莊）。 */
  nextHand() {
    const st = this.state;
    if (!st || st.phase !== 'over' || !st.result) throw new GameError('這一局還沒結束。');
    if (this.mode === 'easy') {
      return this.start({ handNo: st.handNo + 1, dealer: 0, scores: [0, 0, 0, 0], resetScores: true });
    }
    return this.start({ handNo: st.handNo + 1, dealer: st.result.nextDealer, scores: [...st.scores] });
  }
}
