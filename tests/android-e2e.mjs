/**
 * 摸魚三缺一・Q雀麻將館 — Android WebView 內容的瀏覽器端對端測試
 * 以 Android 直式 390×844 視窗載入 android/web，並用同一台伺服器（fast AI）
 * 測：開場／大廳／BGM／語音、大牌心願完整一局與獎勵、經典四人檯、好友四人房（2 真人＋2 AI）。
 * 執行：npm run test:android
 */
import { chromium } from 'playwright-core';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import assert from 'node:assert/strict';
import { createGameServer } from '../server.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const webDir = path.join(root, 'android', 'web');
const CHROME_CANDIDATES = [
  process.env.CHROME_PATH,
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  'C:/Program Files/Microsoft/Edge/Application/msedge.exe',
].filter(Boolean);
const chromePath = CHROME_CANDIDATES.find((p) => fs.existsSync(p));
if (!chromePath) {
  console.error('找不到 Chrome／Edge，請設定環境變數 CHROME_PATH。');
  process.exit(2);
}
if (!fs.existsSync(path.join(webDir, 'app.js'))) {
  console.error('找不到 android/web/app.js，請先執行 npm run build:android:web。');
  process.exit(2);
}

const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'qmaj-android-e2e-'));
const server = createGameServer({
  port: 0,
  host: '127.0.0.1',
  dbPath: path.join(tmpDir, 'db.json'),
  publicDir: webDir,
  fast: true,
});
await new Promise((resolve) => server.httpServer.listen(0, '127.0.0.1', resolve));
const baseUrl = `http://127.0.0.1:${server.httpServer.address().port}`;
const browser = await chromium.launch({
  headless: true,
  executablePath: chromePath,
  args: ['--enable-unsafe-swiftshader', '--autoplay-policy=no-user-gesture-required', '--mute-audio'],
});
const contexts = [];
const allErrors = [];
const delay = (ms) => new Promise((r) => setTimeout(r, ms));
const results = [];

function waitFn(page, fn, arg, label, timeout = 12000) {
  return page.waitForFunction(fn, arg, { timeout, polling: 50 }).catch((err) => {
    throw new Error(`等待逾時：${label}（${err.message.split('\n')[0]}）`);
  });
}

async function newQPage() {
  const context = await browser.newContext({
    viewport: { width: 390, height: 844 },
    deviceScaleFactor: 1,
    isMobile: true,
    hasTouch: true,
  });
  contexts.push(context);
  const page = await context.newPage();
  const errors = [];
  allErrors.push(errors);
  page.on('pageerror', (err) => errors.push(`pageerror: ${err.message}`));
  page.on('console', (msg) => {
    if (msg.type() !== 'error') return;
    const text = msg.text();
    if (/GPU stall|ReadPixels|WebGL-0x|Autoplay|AudioContext was not allowed|Failed to load resource.*(401|409)/i.test(text)) return;
    errors.push(`console: ${text}`);
  });
  await page.goto(`${baseUrl}/?fast=1`, { waitUntil: 'domcontentloaded' });
  await page.waitForSelector('[data-act="enter"]', { timeout: 20000 });
  return { page, errors, context };
}

async function enterHome(page) {
  await page.locator('[data-act="enter"]').click();
  await page.waitForSelector('.screen--home', { timeout: 8000 });
  await waitFn(page, () => window.__qmaj.state.screen === 'home', null, 'home screen');
}

async function playLocalToOver(page, timeout = 35000) {
  const started = Date.now();
  while (Date.now() - started < timeout) {
    const st = await page.evaluate(() => {
      const s = window.__qmaj.state;
      const g = s.current;
      if (!g) return null;
      const v = g.view;
      return {
        phase: v.phase,
        turn: v.turn,
        me: g.meta.youSeat,
        canHu: !!v.selfActions?.canHu,
        claim: v.claimOptions || null,
        selected: s.selectedTileId,
        over: v.phase === 'over',
      };
    });
    if (!st) { await delay(60); continue; }
    if (st.over) break;
    if (st.phase === 'claiming' && st.claim) {
      await page.evaluate(() => {
        const o = window.__qmaj.state.current.view.claimOptions;
        const btns = [...document.querySelectorAll('.action-row .act')];
        const pick = btns.find((b) => b.dataset.claim === 'hu') ||
          (o.gang && document.querySelector('[data-claim="gang"]')) ||
          (o.peng && document.querySelector('[data-claim="peng"]')) ||
          ((o.chow || []).length && document.querySelector('[data-claim="chow"]')) ||
          document.querySelector('[data-claim="pass"]');
        pick?.click();
      });
    } else if (st.phase === 'discard' && st.turn === st.me) {
      const easy = await page.evaluate(() => window.__qmaj.state.current.meta.modeKind === 'easy');
      if (st.canHu) {
        await page.evaluate(() => document.querySelector('.action-row [data-act="self-action"][data-kind="hu"]')?.click());
      } else if (easy) {
        if (st.selected == null) await page.evaluate(() => document.querySelector('.action-row [data-act="hint"]')?.click());
        else await page.evaluate(() => document.querySelector('.action-row [data-act="discard-selected"]')?.click());
      } else if (st.selected == null) {
        await page.evaluate(() => {
          const els = [...document.querySelectorAll('.htile')];
          if (els.length) els[Math.floor(Math.random() * els.length)].click();
        });
      } else {
        await page.evaluate(() => document.querySelector('.action-row [data-act="discard-selected"]')?.click());
      }
    }
    await delay(45);
  }
  await waitFn(page, () => window.__qmaj.state.current?.view?.phase === 'over', null, 'local game over', 8000);
  await page.waitForSelector('.result-overlay', { timeout: 5000 });
  return page.evaluate(() => {
    const s = window.__qmaj.state;
    const g = s.current;
    return {
      result: g.view.result,
      reward: s.lastReward,
      profile: s.save.profile,
      title: document.querySelector('.result-heading h2')?.innerText || '',
    };
  });
}

async function runTest(name, fn) {
  const started = Date.now();
  console.log(`\n▶ ${name}`);
  try {
    await fn();
    results.push({ name, ok: true });
    console.log(`  ✓ ${name} (${Date.now() - started} ms)`);
  } catch (error) {
    results.push({ name, ok: false, error });
    console.log(`  ✗ ${name}\n${error.stack}`);
  }
}

try {
  console.log(`\n摸魚三缺一・Q雀麻將館 E2E · ${baseUrl}\n`);

  await runTest('Q雀 Android Web：開場／大廳／BGM／搞笑語音／本機設定', async () => {
    const { page, errors } = await newQPage();
    assert.equal(await page.title(), '摸魚三缺一・Q雀麻將館');
    assert.equal(await page.locator('.landing-char').count(), 4);
    await enterHome(page);
    await waitFn(page, () => window.__qmaj.bgm.getState().running && window.__qmaj.bgm.getState().musicOn, null, 'BGM running');
    await waitFn(page, () => window.__qmaj.state.speech?.char === 'manni', null, 'Manni welcome voice line');
    const welcome = await page.evaluate(() => ({
      speech: window.__qmaj.state.speech?.text || '',
      bubble: document.querySelector('#speech-bubble')?.innerText || '',
      track: window.__qmaj.bgm.getState().trackName,
      voiceFile: window.__qmaj.voiceBox.current?.file || window.__qmaj.voiceBox.lastFile || '',
      voiceLang: window.__qmaj.voiceBox.lang,
      speechLang: window.__qmaj.state.speech?.lang,
    }));
    assert.ok(welcome.bubble.includes('曼妮'), 'welcome bubble should show speaker');
    assert.ok(welcome.speech.length >= 6);
    assert.equal(welcome.track, '夜上海 · 雀躍');
    assert.ok(welcome.voiceFile.startsWith('audio/voice/manni_'), `voice file: ${welcome.voiceFile}`);
    assert.equal(welcome.voiceLang, 'cantonese', '預設配音語言應為廣東話');
    assert.equal(welcome.speechLang, 'cantonese');
    assert.match(welcome.speech, /靚仔靚女|本小姐|今晚/);

    await page.locator('.home-char--dabao').click();
    await waitFn(page, () => window.__qmaj.state.speech?.char === 'dabao', null, 'Dabao voice line');
    const dabao = await page.evaluate(() => ({
      speech: window.__qmaj.state.speech,
      bubble: document.querySelector('#speech-bubble')?.innerText || '',
      hasAudio: !!window.__qmaj.voiceBox.audio,
    }));
    assert.equal(dabao.speech.label, '大寶');
    assert.ok(dabao.bubble.includes('大寶') && dabao.bubble.includes(dabao.speech.text.slice(0, 4)));
    assert.ok(dabao.hasAudio, 'Dabao voice clip should play');
    assert.equal(await page.locator('.quick-stats b').first().innerText(), '0');
    assert.ok((await page.locator('.profile-card').innerText()).includes('10,000'));

    // 設定：改暱稱、切換音樂曲目、測試開關，存回 localStorage。
    await page.locator('.topbar [data-act="open-settings"]').click();
    await page.waitForSelector('.sheet--settings', { timeout: 4000 });
    await page.locator('#set-nickname').fill('Q版小雀');
    await page.locator('#set-nickname').evaluate((el) => el.dispatchEvent(new Event('change', { bubbles: true })));
    await page.locator('[data-act="set-track"][data-track="moon"]').click();
    await waitFn(page, () => window.__qmaj.state.save.settings.trackId === 'moon' && window.__qmaj.bgm.getState().trackId === 'moon', null, 'track switched to moon');
    const voiceToggle = page.locator('[data-toggle="voiceOn"]');
    await voiceToggle.uncheck({ force: true });
    await waitFn(page, () => window.__qmaj.state.save.settings.voiceOn === false, null, 'voice off saved');
    await page.locator('[data-toggle="voiceOn"]').check({ force: true });
    await waitFn(page, () => window.__qmaj.state.save.settings.voiceOn === true, null, 'voice on saved');
    // 切換國語再切回廣東話（預設），兩套配音檔都存在。
    await page.locator('[data-act="set-voice-lang"][data-lang="mandarin"]').click();
    await waitFn(page, () => window.__qmaj.voiceBox.lang === 'mandarin' && window.__qmaj.state.save.settings.voiceLang === 'mandarin', null, 'mandarin voice switched');
    await page.locator('[data-act="set-voice-lang"][data-lang="cantonese"]').click();
    await waitFn(page, () => window.__qmaj.voiceBox.lang === 'cantonese' && window.__qmaj.state.save.settings.voiceLang === 'cantonese', null, 'cantonese voice switched back');
    await page.locator('.sheet--settings [data-act="close-modal"]').last().click();
    await waitFn(page, () => !document.querySelector('.sheet--settings'), null, 'settings closed');
    await waitFn(page, () => document.querySelector('.profile-card')?.innerText.includes('Q版小雀'), null, 'nickname in home');
    const persisted = await page.evaluate(() => JSON.parse(localStorage.getItem('qmaj_save_v1')));
    assert.equal(persisted.profile.nickname, 'Q版小雀');
    assert.equal(persisted.settings.trackId, 'moon');
    assert.equal(persisted.settings.voiceOn, true);
    assert.equal(persisted.settings.voiceLang, 'cantonese');
    assert.ok(persisted.settings.musicVolume > 0 && persisted.settings.sfxVolume > 0);
    assert.deepEqual(errors, [], `瀏覽器錯誤：${errors.join(' | ')}`);
  });

  await runTest('大牌心願・簡易模式：大四喜開局接近成胡，教練提示一路自摸，獎金 1,395 雀幣入本機存檔', async () => {
    const { page, errors } = await newQPage();
    await enterHome(page);
    await page.locator('[data-act="open-lessons"]').click();
    await page.waitForSelector('.sheet--lessons', { timeout: 4000 });
    assert.equal(await page.locator('.wish-card').count(), 6);
    const sheetText = await page.locator('.sheet--lessons').innerText();
    assert.ok(sheetText.includes('十三幺') && sheetText.includes('大四喜') && sheetText.includes('小四喜') && sheetText.includes('大三元'));
    await page.locator('[data-act="start-lesson"][data-lesson="big_four_winds"]').click();
    await page.waitForSelector('.screen--game', { timeout: 5000 });
    await waitFn(page, () => window.__qmaj.state.current?.view?.phase === 'swap' && window.__qmaj.state.current?.meta?.modeKind === 'easy', null, 'easy opening swap');
    assert.equal(await page.locator('[data-act="confirm-swap"]').isEnabled(), false);
    await page.locator('[data-act="skip-swap"]').click();
    await waitFn(page, () => {
      const g = window.__qmaj.state.current;
      return g?.meta?.modeKind === 'easy' && g?.meta?.academy?.lesson?.id === 'big_four_winds' && g?.view?.turn === 0 && g?.view?.phase === 'discard';
    }, null, 'Big Four wish starts');
    const initial = await page.evaluate(() => {
      const v = window.__qmaj.state.current.view;
      return {
        hand: v.hand,
        handLen: v.hand.length,
        east: v.hand.filter((id) => Math.floor(id / 4) === 27).length,
        canHu: v.selfActions.canHu,
        angang: v.selfActions.angang.length,
        label: document.querySelector('.mode-label')?.innerText || '',
        tiles: document.querySelectorAll('.htile').length,
      };
    });
    assert.equal(initial.handLen, 17);
    assert.equal(initial.east, 3);
    assert.equal(initial.canHu, false);
    assert.equal(initial.angang, 0);
    assert.equal(initial.tiles, 17);
    assert.match(initial.label, /大牌心願・大四喜/);
    assert.ok((await page.locator('.goal-chip').innerText()).includes('15/17'));
    // 目標卡
    await page.locator('.goal-chip').click();
    await page.waitForSelector('.sheet--target', { timeout: 4000 });
    assert.equal(await page.locator('.sheet--target .tf--goal').count(), 17);
    assert.ok((await page.locator('.sheet--target').innerText()).includes('重新開始這一課'));
    await page.locator('.sheet--target [data-act="close-modal"]').last().click();
    await waitFn(page, () => !document.querySelector('.sheet--target'), null, 'target sheet closed');

    // 提示選四萬 -> 打出
    await page.locator('.action-row [data-act="hint"]').click();
    await waitFn(page, () => window.__qmaj.state.selectedTileId != null, null, 'hint selects a tile');
    assert.ok((await page.locator('.turn-status').innerText()).includes('已選 四萬'));
    assert.equal(await page.locator('.htile.is-selected').count(), 1);
    const final = await playLocalToOver(page);
    assert.equal(final.result.type, 'win');
    assert.equal(final.result.winner, 0);
    assert.equal(final.result.tai, 49);
    assert.ok(final.result.breakdown.some((b) => b.name === '大四喜'));
    assert.match(final.title, /大四喜.*達成/);
    const reward = final.reward;
    assert.equal(reward.won, true);
    assert.equal(reward.base, 490);
    assert.equal(reward.selfDraw, 245);
    assert.equal(reward.bonusTotal, 660);
    assert.equal(reward.total, 1395);
    assert.deepEqual(reward.bonuses.map((b) => b.name), ['大四喜', '字一色', '碰碰胡']);
    assert.equal(final.profile.coins, 11395);
    assert.equal(final.profile.points, 49);
    assert.equal(final.profile.games, 1);
    assert.equal(final.profile.wins, 1);
    assert.equal(final.profile.bestHand, 49);
    assert.equal(final.profile.bigWins, 1);
    const rewardText = await page.locator('.reward-box').innerText();
    assert.ok(rewardText.includes('+1,395') && rewardText.includes('11,395') && rewardText.includes('大四喜 大牌加成'));
    const resultText = await page.locator('.result-overlay').innerText();
    assert.ok(resultText.includes('再練一次') && resultText.includes('返回雀館'));
    const saved = await page.evaluate(() => JSON.parse(localStorage.getItem('qmaj_save_v1')));
    assert.equal(saved.profile.coins, 11395);
    assert.equal(saved.profile.points, 49);
    assert.equal(saved.history[0].title, '大四喜・你食糊了！');
    // 重新載入：本機存檔仍在。
    await page.reload({ waitUntil: 'domcontentloaded' });
    await page.waitForSelector('[data-act="enter"]', { timeout: 15000 });
    const reloaded = await page.evaluate(() => window.__qmaj.state.save);
    assert.equal(reloaded.profile.coins, 11395);
    assert.equal(reloaded.profile.points, 49);
    assert.equal(reloaded.profile.wins, 1);
    await enterHome(page);
    assert.ok((await page.locator('.wallet-box--coin').innerText()).includes('11,395'));
    assert.ok((await page.locator('.profile-card').innerText()).includes('小雀'));
    assert.deepEqual(errors, [], `瀏覽器錯誤：${errors.join(' | ')}`);
  });

  await runTest('經典四人檯：完整 16 張對局（碰／槓／宣告）與結算，輸了不扣本機雀幣', async () => {
    const { page, errors } = await newQPage();
    await enterHome(page);
    await page.locator('[data-act="start-classic"]').click();
    await page.waitForSelector('.sheet--ruleSetup', { timeout: 4000 });
    assert.equal(await page.locator('.rule-card.is-active').getAttribute('data-rule'), 'taiwan');
    assert.ok((await page.locator('.rule-options').innerText()).includes('最低胡牌台數'));
    await page.locator('[data-act="start-configured-classic"]').click();
    await page.waitForSelector('.screen--game', { timeout: 5000 });
    await waitFn(page, () => window.__qmaj.state.current?.view?.phase === 'swap' && window.__qmaj.state.current?.meta?.modeKind === 'classic', null, 'classic opening swap');
    await page.locator('[data-act="skip-swap"]').click();
    await waitFn(page, () => {
      const g = window.__qmaj.state.current;
      return g?.meta?.modeKind === 'classic' && g?.view?.phase === 'discard' && g?.view?.hand?.length === 17;
    }, null, 'classic start');
    const initial = await page.evaluate(() => ({
      kind: window.__qmaj.state.current.meta.modeKind,
      seats: window.__qmaj.state.current.room.seats.map((s) => `${s.name}:${s.isAI}`),
      handCount: document.querySelectorAll('.htile').length,
      opps: document.querySelectorAll('.opp-card').length,
    }));
    assert.deepEqual(initial.seats, ['小雀:false', '大寶:true', '周先生:true', '紅紅:true']);
    assert.equal(initial.handCount, 17);
    assert.equal(initial.opps, 3);
    const final = await playLocalToOver(page);
    assert.ok(['win', 'draw'].includes(final.result.type));
    assert.equal(final.result.deltas.reduce((a, b) => a + b, 0), 0);
    assert.equal(final.profile.games, 1);
    if (final.result.type === 'win' && final.result.winner === 0) {
      assert.ok(final.reward.total > 0);
      assert.equal(final.profile.coins, 10000 + final.reward.total);
    } else {
      assert.equal(final.reward.total, 0);
      assert.equal(final.profile.coins, 10000);
    }
    assert.ok(final.title.length > 0);
    assert.equal(await page.locator('.result-overlay').count(), 1);
    assert.equal(await page.locator('.result-overlay .result-tai').count(), 1);
    const iWon = final.result.type === 'win' && final.result.winner === 0;
    assert.equal(await page.locator('.result-card.is-won').count(), iWon ? 1 : 0);
    assert.ok((await page.locator('.result-heading h2').innerText()).length > 0);
    assert.deepEqual(errors, [], `瀏覽器錯誤：${errors.join(' | ')}`);
  });

  await runTest('日本 13 張玩法：台灣／日本教學、最低 3 番、開局自選換牌、十本道具書、天胡書自摸', async () => {
    const { page, errors } = await newQPage();
    await enterHome(page);

    // 台灣教學
    await page.locator('[data-act="open-tutorial"][data-tab="taiwan"]').click();
    await page.waitForSelector('.sheet--tutorial', { timeout: 4000 });
    const twTutorial = await page.locator('.sheet--tutorial').innerText();
    assert.ok(twTutorial.includes('台灣 16 張・快速上手') && twTutorial.includes('五副面子') && twTutorial.includes('台數'));
    assert.equal(await page.locator('.tutorial-tab').count(), 2);
    // 日本教學
    await page.locator('[data-act="tutorial-tab"][data-tab="japan"]').click();
    await waitFn(page, () => document.querySelector('.sheet--tutorial h2')?.innerText.includes('日本 13 張'), null, 'Japan tutorial tab');
    const jpTutorial = await page.locator('.sheet--tutorial').innerText();
    assert.ok(jpTutorial.includes('四副面子') && jpTutorial.includes('立直') && jpTutorial.includes('國士無雙') && jpTutorial.includes('最低番數'));
    await page.locator('.sheet--tutorial .sheet-x').click();
    await waitFn(page, () => !document.querySelector('.sheet--tutorial'), null, 'tutorial closed');

    // 開局設定：轉日本 13 張、最低 3 番
    await page.locator('[data-act="start-classic"]').click();
    await page.waitForSelector('.sheet--ruleSetup', { timeout: 4000 });
    await page.locator('[data-act="rule-pick"][data-rule="japan"]').click();
    await waitFn(page, () => window.__qmaj.state.modal?.ruleSet === 'japan' && window.__qmaj.state.modal?.minScore === 1, null, 'Japan rule picked');
    assert.deepEqual(await page.locator('#rule-min option').evaluateAll((els) => els.map((e) => e.value)), ['1', '2', '3', '4', '5', '6', '8', '10', '12']);
    assert.ok((await page.locator('.rule-options').innerText()).includes('最低胡牌番數'));
    await page.locator('#rule-min').selectOption('3');
    await waitFn(page, () => window.__qmaj.state.modal?.minScore === 3, null, 'min han 3 chosen');
    await page.locator('[data-act="start-configured-classic"]').click();
    await page.waitForSelector('.screen--game', { timeout: 5000 });
    await waitFn(page, () => window.__qmaj.state.current?.view?.phase === 'swap' && window.__qmaj.state.current?.meta?.modeKind === 'classic', null, 'Japan opening swap');
    const swap = await page.evaluate(() => {
      const s = window.__qmaj.state;
      const g = s.current;
      return {
        phase: g.view.phase,
        hand: [...g.view.hand],
        rule: g.view.ruleSet,
        min: g.view.minScore,
        unit: g.meta.unit,
        items: g.view.items,
        label: document.querySelector('.mode-label')?.innerText || '',
        tiles: document.querySelectorAll('.htile').length,
        opps: document.querySelectorAll('.opp-card').length,
        actions: [...document.querySelectorAll('.action-row .act')].map((e) => e.innerText.replace(/\n/g, '|')),
      };
    });
    assert.equal(swap.phase, 'swap');
    assert.equal(swap.hand.length, 14);
    assert.equal(swap.rule, 'japan');
    assert.equal(swap.min, 3);
    assert.equal(swap.unit, '番');
    assert.equal(swap.items.enabled, true);
    assert.equal(swap.items.all.length, 10);
    assert.equal(swap.items.used.length, 0);
    assert.equal(swap.tiles, 14);
    assert.equal(swap.opps, 3);
    assert.ok(swap.label.includes('日本13張') && swap.label.includes('最低3番'));
    assert.ok(swap.actions.some((a) => a.includes('換走')) && swap.actions.some((a) => a.includes('唔換')));
    assert.equal(await page.locator('[data-act="confirm-swap"]').isEnabled(), false);

    // 開局換牌冇上限：自選 4 張（超過舊上限 3 張）都可以換走。
    await page.locator('.htile').nth(0).click();
    await page.locator('.htile').nth(1).click();
    await page.locator('.htile').nth(2).click();
    await page.locator('.htile').nth(3).click();
    await waitFn(page, () => window.__qmaj.state.swapSelectedIds?.length === 4, null, 'four swap tiles selected (no 3-tile cap)');
    assert.equal(await page.locator('.htile.is-selected').count(), 4);
    assert.ok((await page.locator('.action-row').innerText()).includes('4 張'));
    assert.equal(await page.locator('[data-act="confirm-swap"]').isEnabled(), true);
    await page.locator('[data-act="confirm-swap"]').click();
    await waitFn(page, () => window.__qmaj.state.current?.view?.phase === 'discard', null, 'Japan swap done');
    const afterSwap = await page.evaluate(() => {
      const s = window.__qmaj.state;
      const st = window.__qmaj.local.state;
      return {
        hand: [...s.current.view.hand],
        selected: s.swapSelectedIds.length,
        total: st.wall.length + st.hands.flat().length + st.discards.flat().length,
        itemChip: document.querySelector('[data-act="open-items"]')?.innerText.replace(/\n/g, '|') || '',
      };
    });
    assert.equal(afterSwap.hand.length, 14);
    assert.notDeepEqual(afterSwap.hand, swap.hand);
    assert.equal(afterSwap.selected, 0);
    assert.equal(afterSwap.total, 136);
    assert.ok(afterSwap.itemChip.includes('道具書') && afterSwap.itemChip.includes('可重複使用'));

    // 道具書：查看十本、天眼書、天胡書
    await page.locator('[data-act="open-items"]').click();
    await page.waitForSelector('.sheet--items', { timeout: 4000 });
    assert.equal(await page.locator('.tool-card').count(), 10);
    const toolNames = await page.locator('.tool-card b').allInnerTexts();
    for (const name of ['天眼書', '轉運書', '定身書', '點菜書', '召喚書', '天胡書', '財神書', '護身書', '招財書', '封口書']) {
      assert.ok(toolNames.includes(name), `tool missing: ${name}`);
    }
    await page.locator('[data-act="item-pick"][data-item="peek"]').click();
    await waitFn(page, () => Array.isArray(window.__qmaj.state.modal?.peek) && window.__qmaj.state.modal.peek.length === 5, null, 'peek shows 5 tiles');
    assert.equal(await page.locator('.peek-tile').count(), 5);
    await page.locator('[data-act="items-home"]').click();
    await page.waitForSelector('.sheet--items .tool-card', { timeout: 4000 });
    // 道具可重複使用：用過嘅天眼書仍然可用，再睇一次。
    assert.equal(await page.locator('[data-act="item-pick"][data-item="peek"]').isDisabled(), false);
    assert.ok((await page.locator('.sheet--items').innerText()).includes('可重複使用'));
    await page.locator('[data-act="item-pick"][data-item="peek"]').click();
    await waitFn(page, () => Array.isArray(window.__qmaj.state.modal?.peek) && window.__qmaj.state.modal.peek.length === 5, null, 'repeat peek shows 5 tiles again');
    assert.equal(await page.locator('.peek-tile').count(), 5);
    await page.locator('[data-act="items-home"]').click();
    await page.waitForSelector('.sheet--items .tool-card', { timeout: 4000 });
    const peekUses = await page.evaluate(() => window.__qmaj.state.current.view.items.used.filter((id) => id === 'peek').length);
    assert.equal(peekUses, 2, '天眼書已用兩次，仍可重複使用');
    // 再用護身書兩次，驗證「不是一次即消耗」亦可重用。
    await page.locator('[data-act="item-pick"][data-item="shield"]').click();
    await waitFn(page, () => window.__qmaj.state.current?.view?.items?.shield === true, null, 'shield active');
    await page.waitForSelector('.sheet--items .tool-card', { timeout: 4000 });
    await page.locator('[data-act="item-pick"][data-item="shield"]').click();
    await waitFn(page, () => window.__qmaj.state.current?.view?.items?.used?.filter((id) => id === 'shield').length === 2, null, 'shield can be used again');
    await page.waitForSelector('.sheet--items .tool-card', { timeout: 4000 });

    await page.locator('[data-act="item-pick"][data-item="heavenly"]').click();
    await waitFn(page, () => window.__qmaj.state.current?.view?.items?.used?.includes('heavenly') && window.__qmaj.state.current?.view?.selfActions?.canHu, null, 'heavenly gives a winning big hand');
    await page.waitForSelector('.sheet--items .tool-card', { timeout: 4000 });
    const beforeHu = await page.evaluate(() => ({
      tiles: window.__qmaj.state.current.view.hand.length,
      canHu: window.__qmaj.state.current.view.selfActions.canHu,
      total: (() => { const st = window.__qmaj.local.state; return st.wall.length + st.hands.flat().length + st.discards.flat().length; })(),
    }));
    assert.equal(beforeHu.tiles, 14);
    assert.equal(beforeHu.canHu, true);
    assert.equal(beforeHu.total, 136);
    await page.locator('.sheet--items .sheet-x').click();
    await waitFn(page, () => !document.querySelector('.sheet--items'), null, 'items sheet closed');
    assert.equal(await page.locator('[data-act="self-action"][data-kind="hu"]').count(), 1);
    await page.locator('[data-act="self-action"][data-kind="hu"]').click();
    await page.waitForSelector('.result-overlay', { timeout: 5000 });
    const jpResult = await page.evaluate(() => {
      const s = window.__qmaj.state;
      const r = s.current.view.result;
      return {
        rule: r.ruleSet,
        han: r.han,
        tai: r.tai,
        fu: r.fu,
        names: r.breakdown.map((b) => b.name),
        reward: s.lastReward,
        coins: s.save.profile.coins,
        saved: JSON.parse(localStorage.getItem('qmaj_save_v1')),
        overlayText: document.querySelector('.result-overlay')?.innerText || '',
      };
    });
    assert.equal(jpResult.rule, 'japan');
    assert.equal(jpResult.han, 11);
    assert.equal(jpResult.tai, 11);
    assert.ok(jpResult.fu > 0);
    for (const name of ['門前清自摸和', '平和', '一杯口', '一氣通貫', '清一色']) assert.ok(jpResult.names.includes(name), `missing yaku ${name}`);
    assert.equal(jpResult.reward.won, true);
    assert.equal(jpResult.reward.unit, '番');
    assert.equal(jpResult.reward.tai, 11);
    assert.equal(jpResult.reward.base, 110);
    assert.equal(jpResult.reward.selfDraw, 55);
    assert.equal(jpResult.reward.total, 265);
    assert.equal(jpResult.coins, 10265);
    assert.equal(jpResult.saved.settings.preferredRule, 'japan');
    assert.equal(jpResult.saved.settings.minHan, 3);
    assert.ok(jpResult.overlayText.includes('番') && jpResult.overlayText.includes('清一色'));
    assert.deepEqual(errors, [], `瀏覽器錯誤：${errors.join(' | ')}`);
  });

  await runTest('好友連線・四人房：兩位真人在 Android Q版介面建房／加入、補 2 位 AI、同步開局與出牌', async () => {
    const A = await newQPage();
    const B = await newQPage();
    const pa = A.page;
    const pb = B.page;
    await enterHome(pa);
    await enterHome(pb);

    await pa.locator('[data-act="open-online"]').click();
    await pa.waitForSelector('.sheet--online', { timeout: 4000 });
    assert.equal(await pa.locator('#online-server').inputValue(), baseUrl, '伺服器網址應預設為目前雀館');
    await pa.locator('[data-act="online-create"]').click();
    await waitFn(pa, () => window.__qmaj.state.screen === 'room' && window.__qmaj.state.onlineRoom?.code, null, 'A room created', 20000);
    const code = await pa.evaluate(() => window.__qmaj.state.onlineRoom.code);
    assert.match(code, /^[A-Z0-9]{4}$/);
    assert.equal(await pa.locator('#room-code-value').innerText(), code);

    await pb.locator('[data-act="open-online"]').click();
    await pb.waitForSelector('.sheet--online', { timeout: 4000 });
    await pb.locator('#online-code').fill(code);
    await pb.locator('[data-act="online-join"]').click();
    await waitFn(pb, (c) => window.__qmaj.state.screen === 'room' && window.__qmaj.state.onlineRoom?.code === c, code, 'B joined room', 20000);
    await waitFn(pa, () => window.__qmaj.state.onlineRoom.seats.filter((s) => s.occupied).length === 2, null, 'A sees B joined', 10000);
    assert.equal(await pa.locator('.seat-tile--occupied').count(), 2);
    assert.ok((await pa.locator('.screen--room').innerText()).includes('2/4 人就位'));

    await pa.locator('[data-act="room-add-bot"]').click();
    await waitFn(pa, () => window.__qmaj.state.onlineRoom.seats.filter((s) => s.occupied).length === 3, null, 'first AI fill', 5000);
    await pa.locator('[data-act="room-add-bot"]').click();
    await waitFn(pa, () => window.__qmaj.state.onlineRoom.seats.filter((s) => s.occupied).length === 4, null, 'second AI fill', 5000);
    await waitFn(pb, () => window.__qmaj.state.onlineRoom.seats.filter((s) => s.occupied).length === 4, null, 'B sees room full', 5000);
    assert.equal(await pa.locator('.seat-tile--occupied').count(), 4);
    assert.equal(await pa.locator('.seat-tile--occupied.is-ai').count(), 2);
    assert.equal(await pa.locator('[data-act="room-start"]').isEnabled(), true);

    await pa.locator('[data-act="room-start"]').click();
    await waitFn(pa, () => window.__qmaj.state.screen === 'game' && window.__qmaj.state.current?.meta?.modeKind === 'online' && window.__qmaj.state.current?.view?.hand?.length === 17, null, 'A online game', 12000);
    await waitFn(pb, (c) => window.__qmaj.state.screen === 'game' && window.__qmaj.state.current?.meta?.modeKind === 'online' && window.__qmaj.state.current?.meta?.code === c, code, 'B online game', 12000);
    const seatsA = await pa.evaluate(() => window.__qmaj.state.current.room.seats.map((s) => `${s.name}:${s.isAI}`));
    const seatsB = await pb.evaluate(() => window.__qmaj.state.current.room.seats.map((s) => `${s.name}:${s.isAI}`));
    assert.deepEqual(seatsA, ['小雀:false', '小雀:false', '曼妮:true', '大寶:true']);
    assert.deepEqual(seatsB, seatsA);
    assert.equal(await pa.evaluate(() => window.__qmaj.state.current.meta.youSeat), 0);
    assert.equal(await pb.evaluate(() => window.__qmaj.state.current.meta.youSeat), 1);
    assert.equal(await pa.locator('.opp-card').count(), 3);
    assert.equal(await pb.locator('.opp-card').count(), 3);

    // A 是莊家，利用真實介面點手牌 + 打出。B 的畫面應同步看到牌河增加。
    await waitFn(pa, () => window.__qmaj.state.current?.view?.phase === 'discard' && window.__qmaj.state.current?.view?.turn === 0, null, 'A first turn');
    await pa.locator('.htile').first().click();
    await waitFn(pa, () => window.__qmaj.state.selectedTileId != null, null, 'A selected tile');
    await pa.locator('.action-row [data-act="discard-selected"]').click();
    await waitFn(pa, () => (window.__qmaj.state.current?.view?.discardCount || 0) >= 1, null, 'A discard sent');
    await waitFn(pb, () => (window.__qmaj.state.current?.view?.discardCount || 0) >= 1, null, 'B sees discard synced', 10000);
    assert.equal(await pa.locator('.mode-label').innerText(), `好友四人房・${code}`);
    assert.equal(await pb.locator('.goal-chip').innerText().then((t) => t.includes(code)), true);
    assert.deepEqual(A.errors, [], `A 瀏覽器錯誤：${A.errors.join(' | ')}`);
    assert.deepEqual(B.errors, [], `B 瀏覽器錯誤：${B.errors.join(' | ')}`);
  });
} finally {
  await browser.close().catch(() => {});
  await new Promise((resolve) => server.httpServer.close(resolve));
  // server.close also closes WebSocket server; ensure timers don't keep the process alive.
  try { await Promise.race([server.close(), delay(800)]); } catch { /* ignore */ }
  for (const ctx of contexts) await ctx.close().catch(() => {});
  fs.rmSync(tmpDir, { recursive: true, force: true });
}

const failed = results.filter((r) => !r.ok);
console.log(`\nQ雀 Android E2E 完成：${results.length - failed.length}/${results.length} 通過`);
if (failed.length) {
  for (const f of failed) console.error(`\n失敗：${f.name}\n${f.error?.stack || f.error}`);
  process.exit(1);
}
process.exit(0);
