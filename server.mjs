/**
 * 摸魚三缺一 · 3D 麻雀伺服器
 * ------------------------------------------------------------
 *  - 會員註冊／登入（scrypt 密碼雜湊、Bearer session）
 *  - 單人牌局、組隊練習、大牌學堂（學習／簡易模式）、好友 2v2 連線房間（WebSocket）
 *  - 所有對局由伺服器依 shared/engine.mjs 規則裁決，個人視圖只會收到自己的手牌
 *  - 大牌學堂由 shared/academy.mjs 提供六堂大牌教案與好運摸牌
 */
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { WebSocketServer, WebSocket } from 'ws';
import {
  createRound,
  getPlayerView,
  discardTile,
  resolveClaims,
  declareHu,
  declareAnGang,
  declareAddGang,
  GameError,
  getTileType,
  TILE_NAMES,
  isWinningHand,
} from './shared/engine.mjs';
import { chooseSelfAction, chooseClaim, chooseAutoDiscard } from './shared/ai.mjs';
import { getLesson, publicLesson, createAcademyRound } from './shared/academy.mjs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const DEFAULT_PORT = 8080;
const SESSION_TTL = 30 * 24 * 60 * 60 * 1000;

export const STAR_PERSONAS = [
  { id: 'manni', name: '曼妮', title: '優雅天后' },
  { id: 'dabao', name: '大寶', title: '開心笑匠' },
  { id: 'zhou', name: '周先生', title: '儒雅智者' },
  { id: 'honghong', name: '紅紅', title: '鬼馬新星' },
];
export const AVATARS = ['jade', 'crimson', 'gold', 'plum', 'ocean', 'ink'];
const ROOM_ALPHABET = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
const ROOM_CODE_LEN = 4;

const RANKS = [
  { name: '雀士', min: 0, nextName: '雀俠', nextAt: 3 },
  { name: '雀俠', min: 3, nextName: '雀聖', nextAt: 8 },
  { name: '雀聖', min: 8, nextName: '雀王', nextAt: 20 },
  { name: '雀王', min: 20, nextName: null, nextAt: null },
];

function rankInfo(stats) {
  const wins = stats.wins || 0;
  let idx = 0;
  for (let i = 0; i < RANKS.length; i++) if (wins >= RANKS[i].min) idx = i;
  const rank = RANKS[idx];
  return {
    tier: idx,
    name: rank.name,
    nextName: rank.nextName,
    nextAt: rank.nextAt,
    progress: rank.nextAt
      ? Math.min(1, Math.max(0, (wins - rank.min) / (rank.nextAt - rank.min)))
      : 1,
  };
}

function publicUser(user) {
  return {
    id: user.id,
    account: user.account,
    nickname: user.nickname,
    avatar: user.avatar,
    coins: user.coins,
    stats: {
      games: user.stats?.games || 0,
      wins: user.stats?.wins || 0,
      teamWins: user.stats?.teamWins || 0,
      selfDraws: user.stats?.selfDraws || 0,
      bestHand: user.stats?.bestHand || 0,
    },
    rank: rankInfo(user.stats || {}),
    createdAt: user.createdAt,
  };
}

function hashPassword(password, salt) {
  return crypto.scryptSync(password, salt, 64).toString('hex');
}

function newId(prefix) {
  return `${prefix}_${crypto.randomBytes(8).toString('hex')}`;
}

function newSession(db, userId) {
  const token = crypto.randomBytes(32).toString('base64url');
  const now = Date.now();
  db.sessions[token] = { userId, createdAt: now, expiresAt: now + SESSION_TTL };
  return token;
}

function sanitizeNickname(value) {
  return String(value ?? '')
    .replace(/[\u0000-\u001f\u007f<>]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

function normalizeAccount(value) {
  return String(value ?? '').trim().toLowerCase();
}

function createDbStore(dbPath) {
  fs.mkdirSync(path.dirname(dbPath), { recursive: true });
  let db = { users: [], sessions: {} };
  if (fs.existsSync(dbPath)) {
    try {
      const parsed = JSON.parse(fs.readFileSync(dbPath, 'utf8'));
      if (parsed && Array.isArray(parsed.users)) {
        db = { users: parsed.users, sessions: parsed.sessions || {} };
      }
    } catch (err) {
      console.error(`[db] 無法解析 ${dbPath}，將使用新資料庫：`, err.message);
    }
  }
  for (const [token, session] of Object.entries(db.sessions)) {
    if (!session || session.expiresAt < Date.now()) delete db.sessions[token];
  }
  const save = () => {
    const tmp = `${dbPath}.${process.pid}.tmp`;
    fs.writeFileSync(tmp, JSON.stringify(db, null, 2), 'utf8');
    fs.renameSync(tmp, dbPath);
  };
  if (!fs.existsSync(dbPath)) save();
  return { db, save };
}

function makeHttpError(status, message) {
  const err = new Error(message);
  err.status = status;
  return err;
}

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.ico': 'image/x-icon',
  '.woff2': 'font/woff2',
  '.woff': 'font/woff',
  '.ttf': 'font/ttf',
  '.mp3': 'audio/mpeg',
  '.wav': 'audio/wav',
  '.map': 'application/json',
};

export function createGameServer(options = {}) {
  const port = Number(options.port ?? process.env.PORT ?? DEFAULT_PORT);
  const host = options.host ?? process.env.HOST ?? '0.0.0.0';
  const publicDir = path.resolve(options.publicDir ?? path.join(__dirname, 'public'));
  // Q雀 2D 網頁版與 Android APK 共用同一份 android/web（由 /q/ 提供）。
  const qWebDir = path.resolve(options.qWebDir ?? path.join(__dirname, 'android', 'web'));
  const dbPath = path.resolve(options.dbPath ?? process.env.MAJ_DB ?? path.join(__dirname, 'data', 'db.json'));
  const fast = options.fast ?? process.env.MAJ_FAST === '1';
  const timings = {
    aiTurn: Number(options.aiTurnMs ?? (fast ? 30 : 880)),
    aiClaim: Number(options.aiClaimMs ?? (fast ? 18 : 520)),
    turn: Number(options.turnMs ?? 30000),
    claim: Number(options.claimMs ?? 12000),
  };
  const { db, save } = createDbStore(dbPath);
  const rooms = new Map();
  let roomCounter = 0;

  // ------------------------------------------------------------------
  // 帳號 / 公開資料
  // ------------------------------------------------------------------
  function bearerUser(req) {
    const header = req.headers.authorization || '';
    const match = /^Bearer\s+(.+)$/i.exec(header);
    if (!match) return null;
    const token = match[1].trim();
    const session = db.sessions[token];
    if (!session) return null;
    if (session.expiresAt < Date.now()) {
      delete db.sessions[token];
      save();
      return null;
    }
    const user = db.users.find((u) => u.id === session.userId);
    return user || null;
  }

  function readBody(req, maxBytes = 48 * 1024) {
    return new Promise((resolve, reject) => {
      let size = 0;
      const chunks = [];
      req.on('data', (chunk) => {
        size += chunk.length;
        if (size > maxBytes) {
          reject(makeHttpError(413, '請求內容過大。'));
          req.destroy();
          return;
        }
        chunks.push(chunk);
      });
      req.on('end', () => {
        if (chunks.length === 0) return resolve({});
        try {
          resolve(JSON.parse(Buffer.concat(chunks).toString('utf8')));
        } catch {
          reject(makeHttpError(400, '請求格式不正確。'));
        }
      });
      req.on('error', reject);
    });
  }

  function sendJson(res, status, payload) {
    const body = JSON.stringify(payload);
    res.writeHead(status, {
      'Content-Type': 'application/json; charset=utf-8',
      'Content-Length': Buffer.byteLength(body),
      'Cache-Control': 'no-store',
      'Access-Control-Allow-Origin': '*',
      ...securityHeaders(),
    });
    res.end(body);
  }

  function securityHeaders() {
    return {
      'X-Content-Type-Options': 'nosniff',
      'Referrer-Policy': 'same-origin',
      'X-Frame-Options': 'SAMEORIGIN',
    };
  }

  function handleRegister(body) {
    const account = normalizeAccount(body.account);
    const nickname = sanitizeNickname(body.nickname);
    const password = String(body.password ?? '');
    const avatar = AVATARS.includes(body.avatar) ? body.avatar : 'jade';
    if (!/^[\p{L}\p{N}_]{3,16}$/u.test(account)) {
      throw makeHttpError(400, '帳號需為 3–16 位中英文、數字或底線。');
    }
    if (nickname.length < 2 || nickname.length > 12) {
      throw makeHttpError(400, '牌桌暱稱需為 2–12 個字。');
    }
    if (password.length < 6 || password.length > 64) {
      throw makeHttpError(400, '密碼需為 6–64 個字元。');
    }
    if (db.users.some((u) => u.account === account)) {
      throw makeHttpError(409, '這個帳號已經有人使用，請換一個或直接登入。');
    }
    const salt = crypto.randomBytes(16).toString('hex');
    const now = new Date().toISOString();
    const user = {
      id: newId('u'),
      account,
      nickname,
      avatar,
      salt,
      passwordHash: hashPassword(password, salt),
      coins: 10000,
      stats: { games: 0, wins: 0, teamWins: 0, selfDraws: 0, bestHand: 0 },
      createdAt: now,
      lastSeenAt: now,
    };
    db.users.push(user);
    const token = newSession(db, user.id);
    save();
    return { status: 201, payload: { token, user: publicUser(user) } };
  }

  function handleLogin(body) {
    const account = normalizeAccount(body.account);
    const password = String(body.password ?? '');
    const user = db.users.find((u) => u.account === account);
    let ok = false;
    if (user) {
      const hash = Buffer.from(hashPassword(password, user.salt), 'hex');
      const stored = Buffer.from(user.passwordHash, 'hex');
      ok = hash.length === stored.length && crypto.timingSafeEqual(hash, stored);
    }
    if (!user || !ok) throw makeHttpError(401, '帳號或密碼不正確。');
    user.lastSeenAt = new Date().toISOString();
    const token = newSession(db, user.id);
    save();
    return { token, user: publicUser(user) };
  }

  /** Android／Q雀版好友連線房：免註冊的臨時雀士，只為即時房間建立工作階段。 */
  function handleGuest(body) {
    const nickname = sanitizeNickname(body?.nickname) || '雀友';
    if (nickname.length < 2 || nickname.length > 12) {
      throw makeHttpError(400, '牌桌暱稱需為 2–12 個字。');
    }
    const avatar = AVATARS.includes(body?.avatar) ? body.avatar : 'jade';
    let account;
    do {
      account = `q_${crypto.randomBytes(6).toString('hex')}`;
    } while (db.users.some((u) => u.account === account));
    const now = new Date().toISOString();
    const user = {
      id: newId('u'),
      account,
      nickname,
      avatar,
      guest: true,
      coins: 10000,
      stats: { games: 0, wins: 0, teamWins: 0, selfDraws: 0, bestHand: 0 },
      createdAt: now,
      lastSeenAt: now,
    };
    db.users.push(user);
    const token = newSession(db, user.id);
    save();
    return { status: 201, payload: { token, user: publicUser(user), guest: true } };
  }

  function updateStats(user, { delta, won, zimo, tai, teamMode }) {
    user.coins = Math.max(0, (user.coins || 0) + delta);
    user.stats.games = (user.stats.games || 0) + 1;
    if (won) {
      user.stats.wins = (user.stats.wins || 0) + 1;
      if (teamMode) user.stats.teamWins = (user.stats.teamWins || 0) + 1;
    }
    if (zimo) user.stats.selfDraws = (user.stats.selfDraws || 0) + 1;
    if (tai > 0) user.stats.bestHand = Math.max(user.stats.bestHand || 0, tai);
    user.lastSeenAt = new Date().toISOString();
  }

  // ------------------------------------------------------------------
  // 房間
  // ------------------------------------------------------------------
  function genRoomCode() {
    for (let attempt = 0; attempt < 100; attempt++) {
      let code = '';
      for (let i = 0; i < ROOM_CODE_LEN; i++) {
        code += ROOM_ALPHABET[crypto.randomInt(0, ROOM_ALPHABET.length)];
      }
      if (!rooms.has(code)) return code;
    }
    return `R${Date.now().toString(36).toUpperCase().slice(-5)}`;
  }

  function send(ws, message) {
    if (!ws || ws.readyState !== WebSocket.OPEN) return;
    try {
      ws.send(JSON.stringify(message));
    } catch {
      /* socket 已關閉 */
    }
  }

  function later(room, fn, ms) {
    const timer = setTimeout(() => {
      room.timers.delete(timer);
      if (room.deleted) return;
      try {
        fn();
      } catch (err) {
        console.error(`[room ${room.code}] timer error:`, err);
      }
    }, Math.max(0, ms));
    room.timers.add(timer);
    return timer;
  }

  function clearRoomTimers(room) {
    for (const timer of room.timers) clearTimeout(timer);
    room.timers.clear();
    room.flowTimer = null;
  }

  function createRoom({ solo = false, teamMode = true, user = null, academy = null } = {}) {
    const code = solo ? `S${crypto.randomBytes(5).toString('hex').toUpperCase()}` : genRoomCode();
    const room = {
      code,
      id: ++roomCounter,
      solo,
      teamMode,
      academy,
      hostId: user ? user.id : null,
      phase: 'waiting', // waiting | playing | roundOver
      seats: [null, null, null, null],
      sockets: new Set(),
      engine: null,
      handNo: 1,
      deleted: false,
      timers: new Set(),
      flowTimer: null,
      deadline: 0,
      scoredHandNo: 0,
      createdAt: Date.now(),
    };
    if (user) {
      room.seats[0] = makeHumanSeat(user);
      room.hostId = user.id;
    }
    rooms.set(code, room);
    return room;
  }

  function makeHumanSeat(user) {
    return {
      userId: user.id,
      name: user.nickname,
      avatar: user.avatar,
      isAI: false,
      botPersona: null,
      connected: true,
      replaced: false,
      score: 0,
    };
  }

  function pickBotPersona(room) {
    const used = new Set(room.seats.filter(Boolean).map((s) => s.botPersona).filter(Boolean));
    const free = STAR_PERSONAS.find((p) => !used.has(p.id));
    return (free || STAR_PERSONAS[0]).id;
  }

  function makeBotSeat(room) {
    const personaId = pickBotPersona(room);
    const persona = STAR_PERSONAS.find((p) => p.id === personaId) || STAR_PERSONAS[0];
    return {
      userId: null,
      name: persona.name,
      avatar: `ai:${persona.id}`,
      isAI: true,
      botPersona: persona.id,
      connected: true,
      replaced: false,
      score: 0,
    };
  }

  function roomHasConnectedHumans(room) {
    return room.seats.some((s) => s && !s.isAI && s.connected && s.userId);
  }

  function findHostSeat(room) {
    return room.seats.findIndex((s) => s && !s.isAI && s.connected && s.userId);
  }

  function ensureHost(room) {
    const idx = findHostSeat(room);
    if (idx === -1) {
      room.hostId = null;
      return;
    }
    const seat = room.seats[idx];
    if (room.hostId !== seat.userId) room.hostId = seat.userId;
  }

  function destroyRoom(room, reason = 'closed', message = '') {
    if (room.deleted) return;
    room.deleted = true;
    clearRoomTimers(room);
    rooms.delete(room.code);
    for (const ws of [...room.sockets]) {
      ws.room = null;
      ws.seat = null;
      send(ws, {
        type: 'left',
        reason,
        message:
          message ||
          (reason === 'closed'
            ? '房間已解散。'
            : reason === 'solo'
              ? ''
              : '已離開牌桌。'),
      });
    }
    room.sockets.clear();
  }

  function lobbyRoomView(room) {
    return {
      code: room.solo ? null : room.code,
      solo: room.solo,
      teamMode: room.teamMode,
      phase: room.phase,
      hostId: room.hostId,
      handNo: room.handNo,
      seats: room.seats.map((s, i) =>
        s
          ? {
              seat: i,
              occupied: true,
              userId: s.userId,
              name: s.name,
              avatar: s.avatar,
              isAI: s.isAI,
              botPersona: s.botPersona || null,
              connected: s.connected,
              replaced: !!s.replaced,
              isHost: !!s.userId && s.userId === room.hostId,
              score: s.score || 0,
            }
          : { seat: i, occupied: false },
      ),
    };
  }

  function gameMeta(room) {
    const academy = room.academy
      ? {
          mode: room.academy.mode,
          lessonId: room.academy.lessonId,
          lesson: publicLesson(room.academy.lessonId),
        }
      : null;
    return {
      code: room.solo ? null : room.code,
      solo: room.solo,
      teamMode: room.teamMode,
      modeKind: academy ? academy.mode : room.solo ? (room.teamMode ? 'team_practice' : 'solo') : 'online',
      academy,
      hostId: room.hostId,
      phase: room.phase,
      roomId: room.id,
    };
  }

  function viewDeadline(room, seat) {
    if (!room.deadline || !room.engine || room.phase !== 'playing') return 0;
    const st = room.engine;
    const s = room.seats[seat];
    if (!s || s.isAI) return 0;
    if (st.phase === 'discard') return st.turn === seat ? room.deadline : 0;
    if (st.phase === 'claiming' && st.pendingClaim) {
      const pc = st.pendingClaim;
      return pc.options[seat] && !(seat in pc.decisions) ? room.deadline : 0;
    }
    return 0;
  }

  function broadcastRoom(room) {
    if (room.deleted) return;
    if (room.phase === 'waiting') {
      for (const ws of room.sockets) {
        if (ws.seat == null || !room.seats[ws.seat]) continue;
        send(ws, {
          type: 'room',
          room: lobbyRoomView(room),
          you: { seat: ws.seat, isHost: ws.user?.id === room.hostId },
        });
      }
      return;
    }
    if (!room.engine) return;
    const meta = gameMeta(room);
    for (const ws of room.sockets) {
      if (ws.seat == null) continue;
      const seat = ws.seat;
      const view = getPlayerView(room.engine, seat);
      view.deadline = viewDeadline(room, seat);
      if (room.academy) {
        // 大牌學堂／簡易模式只練摸牌與打牌：不開放吃、碰、槓，也不會有宣告階段。
        view.claimOptions = null;
        view.claimWaiting = false;
        if (view.selfActions) {
          view.selfActions.angang = [];
          view.selfActions.addGang = [];
        }
      }
      send(ws, {
        type: 'game',
        view,
        meta: { ...meta, youSeat: seat, isHost: ws.user?.id === room.hostId, serverNow: Date.now() },
        room: lobbyRoomView(room),
      });
    }
  }

  function settleRound(room) {
    const st = room.engine;
    if (!st || st.phase !== 'over' || !st.result) return;
    if (room.scoredHandNo === st.handNo) {
      // 同一局只結算一次；仍同步分數
      room.seats.forEach((s, i) => {
        if (s) s.score = st.scores[i];
      });
      return;
    }
    room.scoredHandNo = st.handNo;
    const result = st.result;
    let changed = false;
    room.seats.forEach((seat, idx) => {
      if (!seat) return;
      seat.score = st.scores[idx];
      if (!seat.userId) return;
      const user = db.users.find((u) => u.id === seat.userId);
      if (!user) return;
      const won =
        result.type === 'win' &&
        (room.teamMode ? result.winner % 2 === idx % 2 : result.winner === idx);
      const zimo =
        won && result.winner === idx && result.winType === 'zimo';
      const tai = won && result.winner === idx ? result.tai : 0;
      updateStats(user, {
        delta: result.deltas[idx] || 0,
        won,
        zimo,
        tai,
        teamMode: room.teamMode,
      });
      changed = true;
    });
    if (changed) save();
  }

  function prepareStage(room) {
    clearRoomTimers(room);
    room.deadline = 0;
    if (room.deleted) return;
    const st = room.engine;
    if (room.phase !== 'playing' || !st) return;

    if (st.phase === 'discard') {
      const seat = st.turn;
      const s = room.seats[seat];
      if (!s) return;
      if (s.isAI) {
        const delay = room.academy ? Math.min(timings.aiTurn, 460) : timings.aiTurn;
        room.flowTimer = later(room, () => aiTakeTurn(room, seat), delay);
      } else if (!room.solo) {
        room.deadline = Date.now() + timings.turn;
        const handNo = st.handNo;
        room.flowTimer = later(room, () => {
          if (room.deleted || room.phase !== 'playing' || room.engine !== st) return;
          if (room.engine.handNo !== handNo || room.engine.phase !== 'discard' || room.engine.turn !== seat) {
            return;
          }
          const wsSeat = room.seats[seat];
          if (!wsSeat || wsSeat.isAI) return;
          try {
            const tileId = chooseAutoDiscard(room.engine, seat);
            applySelfAction(room, seat, { type: 'discard', tileId });
          } catch (err) {
            console.error('[timeout turn]', err);
          }
        }, timings.turn + 15);
      }
      return;
    }

    if (st.phase === 'claiming' && st.pendingClaim) {
      const pc = st.pendingClaim;
      if (!pc.openedAt) pc.openedAt = Date.now();
      let undecidedHuman = false;
      for (const key of Object.keys(pc.options)) {
        const seat = Number(key);
        if (seat in pc.decisions) continue;
        const s = room.seats[seat];
        if (!s) continue;
        if (s.isAI) {
          const delay = timings.aiClaim + (seat % 4) * Math.max(15, Math.round(timings.aiClaim * 0.18));
          later(room, () => {
            if (room.deleted || room.phase !== 'playing' || room.engine !== st) return;
            if (st.pendingClaim !== pc || st.phase !== 'claiming' || seat in pc.decisions) return;
            try {
              const choice = chooseClaim(st, seat, { rng: Math.random });
              recordClaimDecision(room, seat, choice, true);
            } catch (err) {
              console.error('[ai claim]', err);
              recordClaimDecision(room, seat, { type: 'pass' }, true);
            }
          }, delay);
        } else if (!room.solo) {
          undecidedHuman = true;
        }
      }
      if (undecidedHuman) {
        const totalAt = pc.openedAt + timings.claim;
        room.deadline = totalAt;
        later(room, () => {
          if (room.deleted || room.phase !== 'playing' || room.engine !== st) return;
          if (st.pendingClaim !== pc || st.phase !== 'claiming') return;
          try {
            const decisions = { ...pc.decisions };
            for (const key of Object.keys(pc.options)) {
              if (!(Number(key) in decisions)) decisions[Number(key)] = { type: 'pass' };
            }
            resolveClaims(st, decisions);
            commitRoom(room);
          } catch (err) {
            console.error('[claim timeout]', err);
          }
        }, Math.max(200, totalAt - Date.now()) + 15);
      }
    }
  }

  function commitRoom(room) {
    if (room.deleted) return;
    const st = room.engine;
    if (room.academy && room.phase === 'playing' && st && st.phase === 'claiming' && st.pendingClaim) {
      // 學堂與簡易模式：所有吃、碰、槓、胡宣告一律自動過牌，讓玩家專心做大牌。
      resolveClaims(st, {});
    }
    if (room.phase === 'playing' && st && st.phase === 'over') {
      room.phase = 'roundOver';
      clearRoomTimers(room);
      room.deadline = 0;
      settleRound(room);
    }
    prepareStage(room);
    broadcastRoom(room);
  }

  function aiTakeTurn(room, seat) {
    if (room.deleted || room.phase !== 'playing') return;
    const st = room.engine;
    if (!st || st.phase !== 'discard' || st.turn !== seat) return;
    const s = room.seats[seat];
    if (!s || !s.isAI) return;
    try {
      // 大牌學堂／簡易模式的明星只陪打：不胡牌、不槓牌，專心摸打陪玩家完成大牌。
      const action = room.academy
        ? { type: 'discard', tileId: chooseAutoDiscard(st, seat) }
        : chooseSelfAction(st, seat, { rng: Math.random });
      applySelfAction(room, seat, action);
    } catch (err) {
      console.error(`[room ${room.code}] AI 動作失敗，改為自動出牌：`, err);
      try {
        if (st.phase === 'discard' && st.turn === seat) {
          const tileId = st.hands[seat][0];
          discardTile(st, seat, tileId);
          commitRoom(room);
        }
      } catch (err2) {
        console.error('[room] AI fallback failed', err2);
      }
    }
  }

  function applySelfAction(room, seat, action) {
    const st = room.engine;
    if (!st || room.phase !== 'playing') return;
    const type = action.type || action.action;
    if (type === 'hu') declareHu(st, seat);
    else if (type === 'angang') declareAnGang(st, seat, Number(action.tileType));
    else if (type === 'addgang') declareAddGang(st, seat, Number(action.tileType));
    else if (type === 'discard') discardTile(st, seat, Number(action.tileId));
    else throw new GameError('無法識別的動作。');
    commitRoom(room);
  }

  function normalizeClaimAction(raw, options) {
    const type = raw?.action || raw?.type || 'pass';
    if (type === 'pass') return { type: 'pass' };
    if (type === 'hu' && options.hu) return { type: 'hu' };
    if (type === 'gang' && options.gang) return { type: 'gang' };
    if (type === 'peng' && options.peng) return { type: 'peng' };
    if (type === 'chow' && Array.isArray(options.chow) && options.chow.length > 0) {
      const start = raw.start ?? raw.chowStart ?? null;
      const found = start == null ? options.chow[0] : options.chow.find((c) => c.start === Number(start));
      if (found) return { type: 'chow', start: found.start };
      throw new GameError('這個吃牌選項已失效，請重新選擇。');
    }
    throw new GameError('目前不能宣告這個動作。');
  }

  function recordClaimDecision(room, seat, rawAction, internal = false) {
    const st = room.engine;
    if (!st || st.phase !== 'claiming' || !st.pendingClaim) {
      if (internal) return;
      throw new GameError('目前沒有可以宣告的牌。');
    }
    const pc = st.pendingClaim;
    const options = pc.options[seat];
    if (!options) {
      if (internal) return;
      throw new GameError('你目前不能宣告這張牌。');
    }
    if (seat in pc.decisions) {
      if (internal) return;
      throw new GameError('你已經表態過了。');
    }
    const choice = internal ? rawAction : normalizeClaimAction(rawAction, options);
    pc.decisions[seat] = choice;
    const allDecided = Object.keys(pc.options).every((k) => Number(k) in pc.decisions);
    if (allDecided) {
      resolveClaims(st, pc.decisions);
    }
    commitRoom(room);
  }

  function handleHumanAction(room, seat, action) {
    if (!action || typeof action !== 'object') throw new GameError('動作格式不正確。');
    if (room.phase !== 'playing' || !room.engine) throw new GameError('目前不在對局中。');
    const st = room.engine;
    const type = action.action || action.type;
    if (room.academy && ['angang', 'addgang', 'peng', 'gang', 'chow'].includes(type)) {
      throw new GameError('大牌學堂與簡易模式不設吃、碰、槓，專心摸牌、打牌就能完成大牌。');
    }
    if (type === 'discard') {
      if (st.phase !== 'discard' || st.turn !== seat) throw new GameError('現在不是你的出牌時間。');
      const tileId = Number(action.tileId);
      if (!Number.isInteger(tileId)) throw new GameError('請選擇要打出的牌。');
      if (room.academy?.mode === 'learn') {
        const lesson = getLesson(room.academy.lessonId);
        if (isWinningHand(st.hands[seat], st.melds[seat].length)) {
          throw new GameError(`你已經完成「${lesson.name}」了！請按「自摸」胡牌。`);
        }
        const tileType = getTileType(tileId);
        const held = st.hands[seat].filter((id) => getTileType(id) === tileType).length;
        if (held > 0 && held <= lesson.targetCounts[tileType]) {
          throw new GameError(`教練提醒：${TILE_NAMES[tileType]} 是完成「${lesson.name}」的必要牌，先留著。`);
        }
      }
      discardTile(st, seat, tileId);
      commitRoom(room);
      return;
    }
    if (type === 'hu') {
      if (st.phase === 'claiming') {
        recordClaimDecision(room, seat, action, false);
      } else {
        declareHu(st, seat);
        commitRoom(room);
      }
      return;
    }
    if (type === 'angang' || type === 'addgang') {
      const tileType = Number(action.tileType);
      if (!Number.isInteger(tileType)) throw new GameError('請選擇要槓的牌。');
      if (type === 'angang') declareAnGang(st, seat, tileType);
      else declareAddGang(st, seat, tileType);
      commitRoom(room);
      return;
    }
    if (['peng', 'gang', 'chow', 'pass'].includes(type)) {
      recordClaimDecision(room, seat, action, false);
      return;
    }
    throw new GameError('無法識別的動作。');
  }

  function attachSocketToRoom(ws, room, seat) {
    ws.room = room;
    ws.seat = seat;
    room.sockets.add(ws);
  }

  function detachSocketFromRoom(ws, { notifySelf = true, reason = 'left', silent = false } = {}) {
    const room = ws.room;
    const seatIdx = ws.seat;
    if (!room) return;
    ws.room = null;
    ws.seat = null;
    room.sockets.delete(ws);
    if (room.deleted) return;
    const user = ws.user;
    const isSoloLeaver = room.solo;
    const wasSeatCurrent =
      seatIdx != null &&
      room.seats[seatIdx] &&
      room.seats[seatIdx].userId === user.id &&
      !room.seats[seatIdx].isAI;

    if (isSoloLeaver) {
      destroyRoom(room, 'solo', '');
      if (notifySelf) send(ws, { type: 'left', reason: 'solo', message: '' });
      return;
    }

    if (room.phase === 'waiting') {
      if (wasSeatCurrent) room.seats[seatIdx] = null;
      ensureHost(room);
      if (!roomHasConnectedHumans(room)) {
        destroyRoom(room, 'empty', '');
        if (notifySelf) send(ws, { type: 'left', reason: 'left', message: '已離開牌房。' });
        return;
      }
      if (notifySelf) send(ws, { type: 'left', reason, message: '已離開牌房。' });
      broadcastRoom(room);
      return;
    }

    // 對局中或結算畫面
    if (wasSeatCurrent) {
      const oldSeat = room.seats[seatIdx];
      if (room.phase === 'playing') {
        // 交由 AI 託管，保留 userId 以便結算時仍更新該帳號的戰績。
        oldSeat.isAI = true;
        oldSeat.connected = false;
        oldSeat.replaced = true;
        oldSeat.botPersona = oldSeat.botPersona || pickBotPersona(room);
      } else {
        // 結算後離開：直接換成明星牌手，讓其他牌友可以再開一局。
        const bot = makeBotSeat(room);
        bot.score = oldSeat.score || 0;
        room.seats[seatIdx] = bot;
      }
    }
    ensureHost(room);
    if (!roomHasConnectedHumans(room)) {
      destroyRoom(room, 'empty', '');
      if (notifySelf) send(ws, { type: 'left', reason: 'left', message: '已離開牌桌。' });
      return;
    }
    if (notifySelf) send(ws, { type: 'left', reason, message: '已離開牌桌。' });
    if (room.phase === 'playing') commitRoom(room);
    else broadcastRoom(room);
  }

  function startHand(room, dealer, handNo) {
    clearRoomTimers(room);
    if (room.seats.some((s) => !s)) throw new GameError('牌桌尚未坐滿四位玩家。');
    const scores = room.seats.map((s) => s.score || 0);
    const state = room.academy
      ? createAcademyRound({ lessonId: room.academy.lessonId, handNo, scores, rng: Math.random })
      : createRound({
          dealer,
          handNo,
          scores,
          teamMode: room.teamMode,
          rng: Math.random,
        });
    room.engine = state;
    room.handNo = handNo;
    room.phase = 'playing';
    room.deadline = 0;
    room.seats.forEach((s, i) => {
      s.score = state.scores[i];
    });
    commitRoom(room);
  }

  function enterSolo(ws, mode, lessonId = null) {
    const user = ws.user;
    if (ws.room) detachSocketFromRoom(ws, { notifySelf: false, silent: true });
    const academyMode = mode === 'learn' || mode === 'easy' ? mode : null;
    let academy = null;
    if (academyMode) {
      const lesson = getLesson(lessonId);
      if (!lesson) throw new GameError('找不到這堂大牌課程，請回到大廳重新選擇。');
      academy = { mode: academyMode, lessonId: lesson.id };
    }
    const teamPractice = mode === 'team_practice' && !academyMode;
    const room = createRoom({ solo: true, teamMode: teamPractice, user, academy });
    const seat0 = room.seats[0];
    seat0.connected = true;
    const botAt = (seat, personaId) => {
      const persona = STAR_PERSONAS.find((p) => p.id === personaId) || STAR_PERSONAS[0];
      room.seats[seat] = {
        userId: null,
        name: persona.name,
        avatar: `ai:${persona.id}`,
        isAI: true,
        botPersona: persona.id,
        connected: true,
        replaced: false,
        score: 0,
      };
    };
    if (teamPractice) {
      // 你（座位 0）＋隊友曼妮（座位 2） vs 大寶（座位 1）＋紅紅（座位 3）
      room.seats[2] = {
        userId: null,
        name: STAR_PERSONAS[0].name,
        avatar: `ai:${STAR_PERSONAS[0].id}`,
        isAI: true,
        botPersona: STAR_PERSONAS[0].id,
        connected: true,
        replaced: false,
        score: 0,
      };
      botAt(1, 'dabao');
      botAt(3, 'honghong');
      room.hostId = user.id;
    } else {
      botAt(1, 'dabao');
      botAt(2, 'zhou');
      botAt(3, 'honghong');
    }
    attachSocketToRoom(ws, room, 0);
    startHand(room, 0, 1);
  }

  function handleCreateRoom(ws, teamMode = true) {
    if (ws.room) detachSocketFromRoom(ws, { notifySelf: false, silent: true });
    const room = createRoom({ solo: false, teamMode: !!teamMode, user: ws.user });
    attachSocketToRoom(ws, room, 0);
    broadcastRoom(room);
  }

  function handleJoinRoom(ws, codeRaw) {
    const code = String(codeRaw ?? '').trim().toUpperCase();
    if (!/^[A-Z0-9]{4,8}$/.test(code)) throw new GameError('請輸入 4 位數的牌房代碼。');
    const room = rooms.get(code);
    if (!room || room.solo) throw new GameError('找不到這間牌房，請確認代碼是否正確。');
    if (room.phase !== 'waiting') throw new GameError('這間牌房已經開局了，請另開一間或等下一局。');
    if (room.seats.some((s) => s && s.userId === ws.user.id)) throw new GameError('你已經在這間牌房裡了。');
    const seat = room.seats.findIndex((s) => !s);
    if (seat === -1) throw new GameError('這間牌房已經坐滿四位牌友了。');
    if (ws.room) detachSocketFromRoom(ws, { notifySelf: false, silent: true });
    room.seats[seat] = makeHumanSeat(ws.user);
    attachSocketToRoom(ws, room, seat);
    broadcastRoom(room);
  }

  function handleRoomSeat(ws, seatRaw) {
    const room = ws.room;
    if (!room || room.solo) throw new GameError('目前不在牌房中。');
    if (room.phase !== 'waiting') throw new GameError('對局開始後不能更換座位。');
    const seat = Number(seatRaw);
    if (!Number.isInteger(seat) || seat < 0 || seat > 3) throw new GameError('座位不存在。');
    if (room.seats[seat]) throw new GameError('這個座位已經有人了。');
    const old = room.seats[ws.seat];
    if (!old || old.userId !== ws.user.id) throw new GameError('找不到你的座位。');
    room.seats[ws.seat] = null;
    room.seats[seat] = old;
    ws.seat = seat;
    broadcastRoom(room);
  }

  function handleAddBot(ws) {
    const room = ws.room;
    if (!room || room.solo) throw new GameError('目前不在牌房中。');
    if (room.hostId !== ws.user.id) throw new GameError('只有房主可以補位機器人。');
    if (room.phase !== 'waiting') throw new GameError('對局進行中不能補位。');
    const seat = room.seats.findIndex((s) => !s);
    if (seat === -1) throw new GameError('四個座位都已經坐滿了。');
    room.seats[seat] = makeBotSeat(room);
    broadcastRoom(room);
  }

  function handleRemoveBot(ws, seatRaw) {
    const room = ws.room;
    if (!room || room.solo) throw new GameError('目前不在牌房中。');
    if (room.hostId !== ws.user.id) throw new GameError('只有房主可以調整機器人。');
    if (room.phase !== 'waiting') throw new GameError('對局進行中不能調整座位。');
    const seat = Number(seatRaw);
    const s = room.seats[seat];
    if (!s || !s.isAI || s.userId) throw new GameError('這個座位不是機器人。');
    room.seats[seat] = null;
    broadcastRoom(room);
  }

  function handleStartRoom(ws) {
    const room = ws.room;
    if (!room || room.solo) throw new GameError('目前不在牌房中。');
    if (room.hostId !== ws.user.id) throw new GameError('只有房主可以開始對局。');
    if (room.phase !== 'waiting') throw new GameError('對局已經開始了。');
    if (room.seats.some((s) => !s)) throw new GameError('還有人沒入座，可以先補位機器人或邀請牌友。');
    startHand(room, 0, 1);
  }

  function handleNextHand(ws) {
    const room = ws.room;
    if (!room || !room.engine) throw new GameError('目前沒有進行中的牌局。');
    if (room.hostId !== ws.user.id) throw new GameError('只有房主可以開始下一局。');
    if (room.phase !== 'roundOver') throw new GameError('這一局還沒結束。');
    if (room.seats.some((s) => !s)) throw new GameError('座位尚未坐滿，無法開始下一局。');
    startHand(room, room.engine.result.nextDealer, room.engine.handNo + 1);
  }

  function handleAcademyRestart(ws) {
    const room = ws.room;
    if (!room || !room.solo || !room.academy || !room.engine) {
      throw new GameError('目前不在大牌學堂的課程中。');
    }
    clearRoomTimers(room);
    room.seats.forEach((s) => {
      if (s) s.score = 0;
    });
    startHand(room, 0, room.engine.handNo + 1);
  }

  function handleCloseRoom(ws) {
    const room = ws.room;
    if (!room) return;
    if (room.hostId !== ws.user.id) throw new GameError('只有房主可以解散房間。');
    if (room.phase === 'playing') throw new GameError('對局進行中，請先使用「離開牌桌」。');
    destroyRoom(room, 'closed', '房主已結束牌房，感謝牌友們的參與。');
  }

  function wsRoute(ws, msg) {
    if (!msg || typeof msg !== 'object') return;
    const type = msg.type;
    if (type === 'solo:start') {
      if (msg.mode === 'learn' || msg.mode === 'easy') enterSolo(ws, msg.mode, msg.lessonId);
      else enterSolo(ws, msg.mode === 'team_practice' ? 'team_practice' : 'solo');
      return;
    }
    if (type === 'academy:restart') {
      handleAcademyRestart(ws);
      return;
    }
    if (type === 'room:create') {
      handleCreateRoom(ws, msg.teamMode !== false);
      return;
    }
    if (type === 'room:join') {
      handleJoinRoom(ws, msg.code);
      return;
    }
    if (type === 'room:leave') {
      detachSocketFromRoom(ws, { notifySelf: true, reason: 'left' });
      return;
    }
    if (type === 'room:seat') {
      handleRoomSeat(ws, msg.seat);
      return;
    }
    if (type === 'room:addBot') {
      handleAddBot(ws);
      return;
    }
    if (type === 'room:removeBot') {
      handleRemoveBot(ws, msg.seat);
      return;
    }
    if (type === 'room:start') {
      handleStartRoom(ws);
      return;
    }
    if (type === 'room:nextHand') {
      handleNextHand(ws);
      return;
    }
    if (type === 'room:close') {
      handleCloseRoom(ws);
      return;
    }
    if (type === 'game:action') {
      const room = ws.room;
      if (!room) throw new GameError('你目前不在牌局中。');
      if (ws.seat == null || !room.seats[ws.seat]) throw new GameError('找不到你的座位。');
      handleHumanAction(room, ws.seat, msg.action);
      return;
    }
    if (type === 'ping') {
      send(ws, { type: 'pong', t: msg.t });
    }
  }

  // ------------------------------------------------------------------
  // HTTP + WebSocket
  // ------------------------------------------------------------------
  async function handleApi(req, res, url) {
    const p = url.pathname;
    if (req.method === 'OPTIONS') {
      res.writeHead(204, {
        'Access-Control-Allow-Origin': '*',
        'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
        'Access-Control-Allow-Headers': 'Content-Type, Authorization',
        'Access-Control-Max-Age': '600',
        ...securityHeaders(),
      });
      res.end();
      return;
    }
    if (req.method === 'GET' && p === '/api/health') {
      sendJson(res, 200, { ok: true, name: '摸魚三缺一', rooms: rooms.size, time: Date.now() });
      return;
    }
    if (req.method === 'POST' && p === '/api/register') {
      const body = await readBody(req);
      const out = handleRegister(body);
      sendJson(res, out.status, out.payload);
      return;
    }
    if (req.method === 'POST' && p === '/api/guest') {
      const body = await readBody(req);
      const out = handleGuest(body);
      sendJson(res, out.status, out.payload);
      return;
    }
    if (req.method === 'POST' && p === '/api/login') {
      const body = await readBody(req);
      sendJson(res, 200, handleLogin(body));
      return;
    }
    if (req.method === 'POST' && p === '/api/logout') {
      const header = req.headers.authorization || '';
      const m = /^Bearer\s+(.+)$/i.exec(header);
      if (m) {
        delete db.sessions[m[1].trim()];
        save();
      }
      sendJson(res, 200, { ok: true });
      return;
    }
    if (p === '/api/me' && req.method === 'GET') {
      const user = bearerUser(req);
      if (!user) throw makeHttpError(401, '登入已失效，請重新登入。');
      sendJson(res, 200, { user: publicUser(user) });
      return;
    }
    if (p === '/api/leaderboard' && req.method === 'GET') {
      const limit = Math.min(20, Math.max(1, Number(url.searchParams.get('limit')) || 8));
      const users = [...db.users]
        .sort(
          (a, b) =>
            (b.stats?.wins || 0) - (a.stats?.wins || 0) ||
            (b.coins || 0) - (a.coins || 0) ||
            (a.stats?.games || 0) - (b.stats?.games || 0),
        )
        .slice(0, limit)
        .map((u, idx) => ({
          place: idx + 1,
          nickname: u.nickname,
          avatar: u.avatar,
          wins: u.stats?.wins || 0,
          games: u.stats?.games || 0,
          coins: u.coins || 0,
          tier: rankInfo(u.stats || {}).name,
        }));
      sendJson(res, 200, { users, totalUsers: db.users.length });
      return;
    }
    throw makeHttpError(404, '找不到這個 API。');
  }

  function serveStatic(req, res, url) {
    if (req.method !== 'GET' && req.method !== 'HEAD') {
      res.writeHead(405, { 'Content-Type': 'text/plain; charset=utf-8', ...securityHeaders() });
      res.end('Method Not Allowed');
      return;
    }
    let pathname;
    try {
      pathname = decodeURIComponent(url.pathname);
    } catch {
      res.writeHead(400, { 'Content-Type': 'text/plain; charset=utf-8' });
      res.end('Bad Request');
      return;
    }
    // Q雀網頁版：/q/ → android/web（與 Android 版同一份 Q版介面／日本台灣規則／道具）。
    let staticDir = publicDir;
    if (pathname === '/q' || pathname === '/q/') pathname = '/q/index.html';
    if (pathname.startsWith('/q/')) {
      staticDir = qWebDir;
      pathname = pathname.slice('/q'.length);
    }
    if (pathname === '/') pathname = '/index.html';
    const relative = pathname.replace(/^\/+/, '');
    const filePath = path.resolve(staticDir, relative);
    if (filePath !== staticDir && !filePath.startsWith(staticDir + path.sep)) {
      res.writeHead(403, { 'Content-Type': 'text/plain; charset=utf-8' });
      res.end('Forbidden');
      return;
    }
    fs.stat(filePath, (err, stat) => {
      if (err || !stat.isFile()) {
        // SPA fallback for non-file paths without extension
        if (!path.extname(pathname)) {
          const indexFile = path.join(staticDir, 'index.html');
          fs.readFile(indexFile, (e2, data) => {
            if (e2) {
              res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
              res.end('Not found');
              return;
            }
            res.writeHead(200, {
              'Content-Type': MIME_TYPES['.html'],
              'Cache-Control': 'no-cache',
              ...securityHeaders(),
            });
            res.end(req.method === 'HEAD' ? undefined : data);
          });
        } else {
          res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8', ...securityHeaders() });
          res.end('Not found');
        }
        return;
      }
      const ext = path.extname(filePath).toLowerCase();
      const cacheControl = ['.html', '.js', '.css'].includes(ext)
        ? 'no-cache'
        : ext === '.woff2' || ext === '.svg' || ext === '.png' || ext === '.webp'
          ? 'public, max-age=3600'
          : 'no-cache';
      res.writeHead(200, {
        'Content-Type': MIME_TYPES[ext] || 'application/octet-stream',
        'Content-Length': stat.size,
        'Cache-Control': cacheControl,
        ...securityHeaders(),
      });
      if (req.method === 'HEAD') {
        res.end();
        return;
      }
      fs.createReadStream(filePath)
        .on('error', () => {
          res.destroy();
        })
        .pipe(res);
    });
  }

  const httpServer = http.createServer(async (req, res) => {
    try {
      const hostHeader = req.headers.host || `localhost:${port}`;
      const url = new URL(req.url || '/', `http://${hostHeader}`);
      if (url.pathname.startsWith('/api/')) {
        await handleApi(req, res, url);
      } else {
        serveStatic(req, res, url);
      }
    } catch (err) {
      const status = err?.status || (err instanceof GameError ? 400 : 500);
      if (status >= 500) console.error('[http]', err);
      if (!res.headersSent) {
        sendJson(res, status, { error: status >= 500 ? '伺服器暫時無法處理請求。' : err.message });
      } else {
        res.end();
      }
    }
  });

  const wss = new WebSocketServer({ server: httpServer, path: '/ws', maxPayload: 32 * 1024 });

  wss.on('connection', (ws, req) => {
    let url;
    try {
      url = new URL(req.url || '/ws', 'http://localhost');
    } catch {
      ws.close(4000, 'bad request');
      return;
    }
    const token = url.searchParams.get('token') || '';
    const session = db.sessions[token];
    const user = session && session.expiresAt >= Date.now() ? db.users.find((u) => u.id === session.userId) : null;
    if (!user) {
      send(ws, { type: 'error', message: '登入已失效，請重新登入。', fatal: true });
      ws.close(4001, 'unauthorized');
      return;
    }
    ws.user = user;
    ws.token = token;
    ws.room = null;
    ws.seat = null;
    ws.isAlive = true;
    ws.on('pong', () => {
      ws.isAlive = true;
    });
    send(ws, { type: 'hello', user: publicUser(user) });
    ws.on('message', (data) => {
      let msg;
      try {
        msg = JSON.parse(data.toString());
      } catch {
        send(ws, { type: 'error', message: '訊息格式不正確。' });
        return;
      }
      try {
        wsRoute(ws, msg);
      } catch (err) {
        if (err instanceof GameError) {
          send(ws, { type: 'error', message: err.message, code: err.code });
        } else {
          console.error('[ws]', err);
          send(ws, { type: 'error', message: '伺服器處理動作時發生錯誤，請再試一次。' });
        }
      }
    });
    ws.on('close', () => {
      try {
        detachSocketFromRoom(ws, { notifySelf: false, reason: 'disconnected' });
      } catch (err) {
        console.error('[ws close]', err);
      }
    });
    ws.on('error', () => {});
  });

  const heartbeat = setInterval(() => {
    for (const ws of wss.clients) {
      if (ws.isAlive === false) {
        ws.terminate();
        continue;
      }
      ws.isAlive = false;
      try {
        ws.ping();
      } catch {
        /* ignore */
      }
    }
  }, 30000);
  heartbeat.unref?.();

  function close() {
    return new Promise((resolve) => {
      clearInterval(heartbeat);
      for (const room of [...rooms.values()]) {
        room.deleted = true;
        clearRoomTimers(room);
      }
      for (const ws of wss.clients) ws.terminate();
      wss.close(() => {
        httpServer.close(() => resolve());
      });
    });
  }

  return { httpServer, wss, rooms, db, save, port, host, close, timings, publicDir, dbPath };
}

async function main() {
  const app = createGameServer();
  await new Promise((resolve, reject) => {
    app.httpServer.once('error', reject);
    app.httpServer.listen(app.port, app.host, resolve);
  });
  console.log('');
  console.log('  ♠ 摸魚三缺一 · 3D 麻雀 ♠');
  console.log(`  本機網址：http://localhost:${app.port}`);
  if (app.host === '0.0.0.0') {
    const nets = Object.values((await import('node:os')).networkInterfaces())
      .flat()
      .filter((n) => n && n.family === 'IPv4' && !n.internal)
      .map((n) => n.address);
    for (const ip of nets) console.log(`  區域網路：http://${ip}:${app.port}  （同網段好友可用來組隊）`);
  }
  console.log(`  資料檔：${app.dbPath}`);
  console.log('  按 Ctrl+C 結束伺服器。');
  console.log('');
  const shutdown = async () => {
    try {
      app.save();
    } catch {
      /* ignore */
    }
    await app.close();
    process.exit(0);
  };
  process.on('SIGINT', shutdown);
  process.on('SIGTERM', shutdown);
}

const isMain = process.argv[1] && import.meta.url === pathToFileURL(path.resolve(process.argv[1])).href;
if (isMain) {
  main().catch((err) => {
    console.error('伺服器啟動失敗：', err);
    process.exit(1);
  });
}
