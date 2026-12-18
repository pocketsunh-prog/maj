import test from 'node:test';
import assert from 'node:assert/strict';
import {
  ORPHAN_TYPES,
  createRound,
  createWall,
  declareHu,
  discardTile,
  getPlayerView,
  getSelfActions,
  getTileType,
  isThirteenOrphans,
  isWinningHand,
  makeRng,
  resolveClaims,
  sortTiles,
  tileConservation,
} from '../shared/engine.mjs';
import {
  LESSONS,
  canDiscardForLesson,
  coachDiscardType,
  createAcademyRound,
  getAcademyProgress,
  getLesson,
  isEssentialForLesson,
  publicLesson,
} from '../shared/academy.mjs';

function hand(types) {
  const pool = new Array(34).fill(0);
  const out = [];
  for (const type of types) {
    const copy = pool[type] ?? 0;
    if (copy > 3) throw new Error(`type ${type} exceeds 4 copies`);
    pool[type] = copy + 1;
    out.push(type * 4 + copy);
  }
  return sortTiles(out);
}

const THIRTEEN = [...ORPHAN_TYPES, 27, 28, 31, 32];
const BIG_FOUR = [...Array(3).fill(27), ...Array(3).fill(28), ...Array(3).fill(29), ...Array(3).fill(30), ...Array(3).fill(31), 32, 32];
const LITTLE_FOUR = [...Array(3).fill(27), ...Array(3).fill(28), ...Array(3).fill(29), 30, 30, ...Array(3).fill(31), ...Array(3).fill(32)];

function winState(types) {
  const state = createRound({ dealer: 0, handNo: 1, rng: makeRng(5) });
  state.hands[0] = hand(types);
  state.melds = [[], [], [], []];
  state.turn = 0;
  state.dealer = 0;
  state.phase = 'discard';
  state.wall = createWall(makeRng(99)).slice(0, 10);
  state.drawnTileId = state.hands[0][state.hands[0].length - 1];
  state.discardCount = 1; // 排除天胡，方便檢查固定台數
  return state;
}

test('十三幺：17 張全為么九與字牌、13 種齊全，不吃碰槓', () => {
  const thirteen = hand(THIRTEEN);
  assert.equal(thirteen.length, 17);
  assert.equal(isThirteenOrphans(thirteen), true);
  assert.equal(isThirteenOrphans(thirteen, 1), false);
  assert.equal(isWinningHand(thirteen, 0), true);

  // 少一種字牌、改成一張普通牌：不是十三幺。
  const notThirteen = hand([...ORPHAN_TYPES.filter((t) => t !== 33), 27, 28, 31, 32, 0]);
  assert.equal(notThirteen.length, 17);
  assert.equal(isThirteenOrphans(notThirteen), false);
  assert.equal(isWinningHand(notThirteen, 0), false);

  // 16 張未成胡；多一副副露也不是十三幺。
  assert.equal(isThirteenOrphans(thirteen.slice(0, 16)), false);
  assert.equal(isThirteenOrphans(thirteen, 1), false);
});

test('十三幺計台：+32 台、門清自摸 +3，不另計碰碰胡或字一色', () => {
  const state = winState(THIRTEEN);
  const actions = getSelfActions(state, 0);
  assert.equal(actions.canHu, true);
  declareHu(state, 0);
  assert.equal(state.result.type, 'win');
  assert.equal(state.result.winType, 'zimo');
  assert.equal(state.result.tai, 35);
  const names = state.result.breakdown.map((b) => b.name);
  assert.ok(names.includes('十三幺'));
  assert.ok(names.includes('門清自摸'));
  assert.ok(!names.includes('胡牌底台'));
  assert.ok(!names.includes('碰碰胡（全刻）'));
  assert.ok(!names.includes('字一色'));
  assert.ok(!names.includes('混一色'));
  assert.equal(state.result.breakdown.find((b) => b.name === '十三幺').tai, 32);
});

test('大四喜計台：四組風刻 +32，與圈風刻／門風刻不重複計', () => {
  const state = winState(BIG_FOUR);
  assert.equal(isWinningHand(state.hands[0], 0), true);
  assert.equal(getSelfActions(state, 0).canHu, true);
  declareHu(state, 0);
  const r = state.result;
  assert.equal(r.tai, 49);
  const byName = Object.fromEntries(r.breakdown.map((b) => [b.name, b.tai]));
  assert.equal(byName['大四喜'], 32);
  assert.equal(byName['字一色'], 8);
  assert.equal(byName['碰碰胡（全刻）'], 4);
  assert.equal(byName['門清自摸'], 3);
  assert.equal(byName['三元牌刻・中'], 1);
  assert.equal(byName['小四喜'], undefined);
  assert.equal(byName['圈風刻・東'], undefined);
  assert.equal(byName['門風刻・東'], undefined);
});

test('小四喜計台：三組風刻＋風牌眼睛 +16，不重複計大四喜或風刻台', () => {
  const state = winState(LITTLE_FOUR);
  assert.equal(isWinningHand(state.hands[0], 0), true);
  declareHu(state, 0);
  const r = state.result;
  assert.equal(r.tai, 34);
  const names = r.breakdown.map((b) => b.name);
  assert.ok(names.includes('小四喜'));
  assert.ok(!names.includes('大四喜'));
  assert.ok(!names.includes('圈風刻・東'));
  assert.ok(!names.includes('門風刻・東'));
});

test('六堂大牌教案的牌型、起手與好運摸牌設定都合法', () => {
  assert.deepEqual(LESSONS.map((l) => l.id), [
    'thirteen_orphans',
    'big_four_winds',
    'little_four_winds',
    'big_three_dragons',
    'all_honors',
    'full_flush',
  ]);
  for (const lesson of LESSONS) {
    assert.equal(lesson.targetTypes.length, 17, `${lesson.id} target`);
    assert.equal(lesson.startTypes.length, 17, `${lesson.id} start`);
    assert.ok(lesson.targetCounts.every((n) => n >= 0 && n <= 4));
    assert.ok(lesson.startCounts.every((n) => n >= 0 && n <= 4));
    assert.deepEqual([...lesson.startTypes].sort((a, b) => a - b), lesson.startTypes);
    for (let t = 0; t < 34; t++) {
      if (lesson.targetCounts[t] > 0) {
        assert.ok(lesson.startCounts[t] <= lesson.targetCounts[t], `${lesson.id} start count ${t} ≤ target`);
      }
    }
    // 起手缺少的正是好運摸牌佇列（張數與牌型皆相同）
    const missing = [];
    for (let t = 0; t < 34; t++) {
      for (let k = lesson.startCounts[t]; k < lesson.targetCounts[t]; k++) missing.push(t);
    }
    assert.deepEqual(missing, [...lesson.drawQueue].sort((a, b) => a - b), `${lesson.id} draw queue matches missing`);
    assert.ok(lesson.junkTypes.every((t) => lesson.targetCounts[t] === 0), `${lesson.id} junk outside target`);
    assert.ok(lesson.tips.length >= 2);
    assert.ok(lesson.ruleNote.length > 0);
    // 公開資料不應揭露好運摸牌佇列或起手牌
    const pub = publicLesson(lesson.id);
    assert.equal('drawQueue' in pub, false);
    assert.equal('startTypes' in pub, false);
    assert.deepEqual(pub.targetCounts, lesson.targetCounts);
    assert.equal(getLesson(lesson.id).id, lesson.id);
  }
  assert.equal(getLesson('no_such_lesson'), null);
});

test('大牌學堂牌局：六堂課都能用教練建議的合法棄牌，一路自摸完成大牌', () => {
  const expected = {
    thirteen_orphans: 35,
    big_four_winds: 49,
    little_four_winds: 34,
    big_three_dragons: 29,
    all_honors: 24,
    full_flush: 12,
  };
  for (const [index, lesson] of LESSONS.entries()) {
    const state = createAcademyRound({ lessonId: lesson.id, handNo: 1, scores: [0, 0, 0, 0], rng: makeRng(100 + index) });
    assert.equal(tileConservation(state), true, `${lesson.id} conservation start`);
    assert.deepEqual(state.hands.map((h) => h.length), [17, 16, 16, 16], `${lesson.id} deal`);
    assert.equal(state.turn, 0);
    assert.equal(state.phase, 'discard');
    assert.equal(state.lesson.lessonId, lesson.id);
    assert.deepEqual(state.lesson.targetCounts, lesson.targetCounts);
    assert.equal(getAcademyProgress(state.hands[0], lesson.targetCounts).matched, 17 - lesson.drawQueue.length);
    // 起手不能已和牌：需要打出雜牌、再摸到好運牌才能完成。
    assert.equal(getSelfActions(state, 0).canHu, false, `${lesson.id} start should not be won`);

    // 教練建議的雜牌可以打；目標必要牌不能打。
    const suggestion = coachDiscardType(state.hands[0], lesson.targetCounts);
    assert.notEqual(suggestion, null);
    const suggestedId = state.hands[0].find((id) => getTileType(id) === suggestion);
    assert.equal(canDiscardForLesson(state.hands[0], lesson.targetCounts, suggestedId), true);
    const essential = state.hands[0].find((id) => isEssentialForLesson(state.hands[0], lesson.targetCounts, id));
    if (essential != null) assert.equal(canDiscardForLesson(state.hands[0], lesson.targetCounts, essential), false);

    let steps = 0;
    let turnsByPlayer = 0;
    while (state.phase !== 'over' && steps < 400) {
      steps++;
      if (state.phase === 'claiming') {
        resolveClaims(state, {});
        continue;
      }
      if (state.phase !== 'discard') throw new Error(`${lesson.id} unexpected phase ${state.phase}`);
      if (state.turn === 0) {
        turnsByPlayer++;
        if (getSelfActions(state, 0).canHu) {
          declareHu(state, 0);
          break;
        }
        const type = coachDiscardType(state.hands[0], lesson.targetCounts);
        assert.notEqual(type, null, `${lesson.id} should always have a discardable tile`);
        const tileId = state.hands[0].find((id) => getTileType(id) === type);
        assert.equal(canDiscardForLesson(state.hands[0], lesson.targetCounts, tileId), true, `${lesson.id} coach discards a legal tile`);
        discardTile(state, 0, tileId);
      } else {
        // 被動陪打 AI：永遠只摸打，不胡、不槓。
        discardTile(state, state.turn, state.hands[state.turn][0]);
      }
    }
    assert.equal(state.phase, 'over', `${lesson.id} should finish`);
    assert.equal(state.result.type, 'win', `${lesson.id} should win`);
    assert.equal(state.result.winner, 0, `${lesson.id} human wins`);
    assert.equal(state.result.winType, 'zimo', `${lesson.id} self draw`);
    assert.equal(state.result.tai, expected[lesson.id], `${lesson.id} tai`);
    assert.ok(state.result.breakdown.some((b) => b.name === lesson.patternName), `${lesson.id} has pattern ${lesson.patternName}`);
    assert.equal(state.result.deltas.reduce((a, b) => a + b, 0), 0);
    assert.ok(state.result.deltas[0] === state.result.tai * 3);
    assert.equal(tileConservation(state), true, `${lesson.id} conservation end`);
    assert.equal(state.result.winningHand.length, 17);
    assert.equal(state.result.winningMelds.length, 0);
    assert.equal(getAcademyProgress(state.result.winningHand, lesson.targetCounts).complete, true, `${lesson.id} final hand matches target`);
    assert.ok(turnsByPlayer >= 3 && turnsByPlayer <= 6, `${lesson.id} turns ${turnsByPlayer}`);
    // 公開個人視圖不會看到牌牆內容或別人的手牌。
    const view = getPlayerView(state, 0);
    assert.ok(!JSON.stringify(view).includes('"wall"'));
    assert.equal(view.hand.length, 17);
    assert.equal(view.result.type, 'win');
  }
});

test('好運摸牌有動態後備：把多餘的目標牌打掉後，仍會從牌牆補回缺少的牌型', () => {
  const lesson = getLesson('big_four_winds');
  const state = createAcademyRound({ lessonId: lesson.id, rng: makeRng(501) });
  // 故意先打掉一張北風（目標需要三張北風，起手只有兩張，屬於必要牌）。
  const north = state.hands[0].find((id) => getTileType(id) === 30);
  discardTile(state, 0, north);
  if (state.phase === 'claiming') resolveClaims(state, {});
  let steps = 0;
  while (state.phase !== 'over' && steps < 300) {
    steps++;
    if (state.phase === 'claiming') {
      resolveClaims(state, {});
      continue;
    }
    if (state.turn === 0) {
      if (getSelfActions(state, 0).canHu) {
        declareHu(state, 0);
        break;
      }
      // 簡易模式：照教練建議打，不鎖必要牌。
      const type = coachDiscardType(state.hands[0], lesson.targetCounts);
      const id = type == null ? null : state.hands[0].find((x) => getTileType(x) === type);
      if (id == null) break;
      discardTile(state, 0, id);
    } else {
      discardTile(state, state.turn, state.hands[state.turn][0]);
    }
  }
  assert.equal(state.phase, 'over');
  assert.equal(state.result.type, 'win');
  assert.equal(state.result.winner, 0);
  // 13 幺的牌牆剩餘牌中至少仍有多張么九與字牌；動態後備會優先摸缺少的目標牌。
  const orphanLesson = getLesson('thirteen_orphans');
  const orphanState = createAcademyRound({ lessonId: orphanLesson.id, rng: makeRng(7) });
  assert.equal(orphanState.wall.length, 71);
  // 把好運佇列清空後，摸牌仍會找手中缺少的么九／字牌。
  orphanState.lesson.drawQueue = [];
  const beforeMissing = getAcademyProgress(orphanState.hands[0], orphanLesson.targetCounts).missing;
  assert.ok(beforeMissing.length > 0);
  // 直接呼叫引擎的自摸流程不可行（drawNext 未匯出）；改以完整牌局驗證動態後備已在上面的迴圈觸發。
  assert.equal(getAcademyProgress(state.result.winningHand, lesson.targetCounts).complete, true);
});

test('教練提示先打完全不在目標的雜牌，再打多出來的重複牌', () => {
  const lesson = getLesson('big_four_winds');
  const state = createAcademyRound({ lessonId: lesson.id, rng: makeRng(33) });
  const before = getAcademyProgress(state.hands[0], lesson.targetCounts);
  assert.equal(before.matched, 15);
  assert.deepEqual(before.missing, [29, 30]);
  const type = coachDiscardType(state.hands[0], lesson.targetCounts);
  assert.equal(lesson.targetCounts[type], 0, 'junk tile first');
  const junkId = state.hands[0].find((id) => getTileType(id) === type);
  assert.equal(canDiscardForLesson(state.hands[0], lesson.targetCounts, junkId), true);
  // 起手的三張東風都是目標必要牌，學習模式不可打出。
  const east = state.hands[0].find((id) => getTileType(id) === 27);
  assert.equal(isEssentialForLesson(state.hands[0], lesson.targetCounts, east), true);
  assert.equal(canDiscardForLesson(state.hands[0], lesson.targetCounts, east), false);
  // 目標必要的北風：學習模式會擋下；簡易模式不鎖牌（上一測試驗證動態好運摸牌可以補回來）。
  const north = state.hands[0].find((id) => getTileType(id) === 30);
  assert.equal(canDiscardForLesson(state.hands[0], lesson.targetCounts, north), false);
  assert.equal(isEssentialForLesson(state.hands[0], lesson.targetCounts, north), true);
  assert.equal(coachDiscardType(state.hands[0], lesson.targetCounts), type);
});
