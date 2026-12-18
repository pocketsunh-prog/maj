/**
 * Q雀麻將館 — 好友四人連線房（WebSocket 即時同步）
 * 使用現有 Node 伺服器的 /api/guest 與 /ws：建立／加入 4 碼房、補位 AI、
 * 開局後由伺服器裁決，前端收到個人化視圖（view/meta/room）。
 * 連線採房間伺服器（不是無伺服器的純裝置 P2P）；區網內可和其他手機／電腦對戰。
 */
import { normalizeServerUrl } from './rewards.js';

export class OnlineClient {
  constructor({ onRoom = () => {}, onGame = () => {}, onError = () => {}, onLeft = () => {}, onStatus = () => {}, onClose = () => {} } = {}) {
    this.onRoom = onRoom;
    this.onGame = onGame;
    this.onError = onError;
    this.onLeft = onLeft;
    this.onStatus = onStatus;
    this.onClose = onClose;
    this.baseUrl = '';
    this.token = '';
    this.user = null;
    this.ws = null;
    this.room = null;
    this.you = null;
    this.game = null;
    this.manualClose = true;
    this.connected = false;
    this.lastError = '';
  }

  _guest(serverUrl, profile) {
    const baseUrl = normalizeServerUrl(serverUrl);
    if (!baseUrl) return Promise.reject(new Error('請先輸入有效的伺服器網址，例如 192.168.1.5:8080。'));
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 9000);
    this.onStatus('正在連線到雀館伺服器…');
    return fetch(`${baseUrl}/api/guest`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ nickname: profile.nickname, avatar: 'jade' }),
      signal: controller.signal,
    })
      .then(async (res) => {
        const data = await res.json().catch(() => ({}));
        if (!res.ok) throw new Error(data.error || `伺服器回應錯誤（${res.status}）`);
        if (!data.token) throw new Error('伺服器沒有回傳工作階段，請確認伺服器版本。');
        return { baseUrl, token: data.token, user: data.user };
      })
      .catch((err) => {
        if (err?.name === 'AbortError') throw new Error('連線逾時：找不到雀館伺服器，請檢查伺服器網址與 Wi-Fi。');
        throw err;
      })
      .finally(() => clearTimeout(timer));
  }

  async connect(serverUrl, profile) {
    this.disconnect();
    this.manualClose = true;
    const { baseUrl, token, user } = await this._guest(serverUrl, profile);
    this.baseUrl = baseUrl;
    this.token = token;
    this.user = user;
    this.manualClose = false;
    this.room = null;
    this.you = null;
    this.game = null;
    await new Promise((resolve, reject) => {
      let settled = false;
      const wsUrl = `${baseUrl.replace(/^http/i, 'ws')}/ws?token=${encodeURIComponent(token)}`;
      let ws;
      try {
        ws = new WebSocket(wsUrl);
      } catch (err) {
        reject(new Error('這個伺服器網址無法開啟即時連線。'));
        return;
      }
      this.ws = ws;
      const timeout = setTimeout(() => {
        if (settled) return;
        settled = true;
        try { ws.close(); } catch { /* ignore */ }
        reject(new Error('即時連線逾時，請檢查伺服器網址與防火牆。'));
      }, 10000);
      ws.onopen = () => {
        if (settled) return;
        settled = true;
        clearTimeout(timeout);
        this.connected = true;
        this.onStatus('');
        resolve();
      };
      ws.onerror = () => {
        if (!settled) {
          settled = true;
          clearTimeout(timeout);
          reject(new Error('無法連上雀館的即時連線，請確認伺服器已啟動。'));
        }
      };
      ws.onmessage = (event) => {
        if (this.ws !== ws) return;
        let msg;
        try { msg = JSON.parse(event.data); } catch { return; }
        this._handle(msg);
      };
      ws.onclose = (ev) => {
        if (this.ws !== ws) return;
        const wasManual = this.manualClose;
        this.connected = false;
        this.ws = null;
        if (!wasManual) {
          const reason = ev?.code === 4001 ? '登入工作階段已失效，請重新連線。' : '與雀館伺服器的連線中斷了。';
          this.onStatus('');
          this.onClose(reason);
        }
      };
    });
    return { user: this.user, baseUrl: this.baseUrl };
  }

  _handle(msg) {
    if (!msg || typeof msg !== 'object') return;
    if (msg.type === 'hello') {
      this.user = msg.user || this.user;
    } else if (msg.type === 'room') {
      this.room = msg.room;
      this.you = msg.you;
      this.onRoom(msg);
    } else if (msg.type === 'game') {
      this.room = msg.room;
      this.game = msg;
      this.onGame(msg);
    } else if (msg.type === 'left') {
      this.room = null;
      this.you = null;
      this.game = null;
      this.onLeft(msg);
    } else if (msg.type === 'error') {
      this.lastError = msg.message || '動作沒有成功。';
      this.onError(msg);
    }
  }

  send(message) {
    if (!this.ws || this.ws.readyState !== WebSocket.OPEN) {
      this.onError({ type: 'error', message: '連線尚未就緒，請重新連線。' });
      return false;
    }
    try {
      this.ws.send(JSON.stringify(message));
      return true;
    } catch {
      this.onError({ type: 'error', message: '訊息送出失敗，請重新連線。' });
      return false;
    }
  }

  createRoom() { this.lastError = ''; return this.send({ type: 'room:create', teamMode: false }); }
  joinRoom(code) { this.lastError = ''; return this.send({ type: 'room:join', code: String(code || '').trim().toUpperCase() }); }
  addBot() { return this.send({ type: 'room:addBot' }); }
  removeBot(seat) { return this.send({ type: 'room:removeBot', seat: Number(seat) }); }
  takeSeat(seat) { return this.send({ type: 'room:seat', seat: Number(seat) }); }
  startRoom() { return this.send({ type: 'room:start' }); }
  nextHand() { return this.send({ type: 'room:nextHand' }); }
  closeRoom() { return this.send({ type: 'room:close' }); }
  leaveRoom() { return this.send({ type: 'room:leave' }); }
  action(action) { return this.send({ type: 'game:action', action }); }

  disconnect() {
    this.manualClose = true;
    if (this.ws) {
      try { this.ws.close(); } catch { /* ignore */ }
    }
    this.ws = null;
    this.connected = false;
    this.room = null;
    this.you = null;
    this.game = null;
  }
}
