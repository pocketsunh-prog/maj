/**
 * 大牌學堂・課程與好運摸牌
 * ------------------------------------------------------------
 * 這裡定義六堂「做大牌」教案：十三幺、大四喜、小四喜、大三元、字一色、清一色。
 * 每堂課都有：
 *   - targetTypes：完成的 17 張大牌牌型
 *   - drawQueue：好運摸牌佇列（依序送給玩家的目標牌）
 *   - junkTypes：起手多給的普通牌，讓玩家練習辨認並打出
 * 學習模式由教練鎖住「必要牌」；簡易模式不鎖牌，但好運摸牌仍會盡量補齊目標。
 */
import {
  createRound,
  countTypes,
  getTileType,
  sortTiles,
  shuffle,
  GameError,
  ORPHAN_TYPES,
} from './engine.mjs';

function repeat(type, count) {
  return Array.from({ length: count }, () => type);
}

function countsFromTypes(types) {
  const counts = new Array(34).fill(0);
  for (const t of types) counts[t]++;
  return counts;
}

/**
 * 將教案的 17 張目標牌，移除好運摸牌會補回的牌，再加入普通牌成為起手。
 * 例如大四喜：目標有 3 張西風，起手先給 2 張，摸牌佇列補 1 張西風；
 * 同時起手多給白板、四萬各一張，等著玩家打出。
 */
function buildLesson(def) {
  const targetTypes = [...def.targetTypes].sort((a, b) => a - b);
  const targetCounts = countsFromTypes(targetTypes);
  if (targetTypes.length !== 17) throw new Error(`Lesson ${def.id} must have 17 target tiles.`);
  if (targetCounts.some((n) => n > 4)) throw new Error(`Lesson ${def.id} exceeds four copies of a tile.`);

  const startTypes = [...targetTypes];
  for (const t of def.drawQueue) {
    const idx = startTypes.lastIndexOf(t);
    if (idx === -1) throw new Error(`Lesson ${def.id} drawQueue tile not in target.`);
    startTypes.splice(idx, 1);
  }
  startTypes.push(...def.junkTypes);
  startTypes.sort((a, b) => a - b);
  const startCounts = countsFromTypes(startTypes);
  if (startTypes.length !== 17) throw new Error(`Lesson ${def.id} must have 17 starting tiles.`);
  if (startCounts.some((n) => n > 4)) throw new Error(`Lesson ${def.id} start exceeds four copies.`);
  // 起手每一個牌型的張數都不能超過目標（否則會出現無法保留、也無法完成的多餘必要牌）。
  for (let t = 0; t < 34; t++) {
    if (startCounts[t] + countsFromTypes(def.drawQueue)[t] > 4) {
      throw new Error(`Lesson ${def.id} has too many copies of type ${t}.`);
    }
  }
  for (const t of def.junkTypes) {
    if (targetCounts[t] !== 0) throw new Error(`Lesson ${def.id} junk tile ${t} is part of the target.`);
  }
  return {
    ...def,
    targetTypes,
    targetCounts,
    startTypes,
    startCounts,
    drawQueue: [...def.drawQueue],
    junkTypes: [...def.junkTypes],
  };
}

const RAW_LESSONS = [
  {
    id: 'thirteen_orphans',
    name: '十三幺',
    english: 'THIRTEEN ORPHANS',
    tier: '傳說級・特殊和牌',
    tai: 32,
    accent: 'jade',
    description: '么九與字牌全員到齊：十三種各來一張，再湊四張重複牌。',
    goal: '集齊一萬、九萬、一筒、九筒、一條、九條、東南西北中發白；本局以東、南、中、發各多一張為目標。',
    ruleNote: '十三幺是特殊和牌，不必湊五副面子；學堂與簡易模式中不設吃、碰、槓。',
    tips: [
      '先認識 13 種么九與字牌：么九是每個花色的 1 與 9，字牌是東南西北中發白。',
      '起手先把四萬、五筒、六條這三張普通牌打掉，其他么九與字牌全部留下。',
      '好運摸牌會送來一筒、九條、白板；每摸到一張就再打出一張普通牌，17 張到齊就自摸！',
    ],
    targetTypes: [...ORPHAN_TYPES, 27, 28, 31, 32],
    drawQueue: [9, 26, 33],
    junkTypes: [3, 12, 23],
    patternName: '十三幺',
  },
  {
    id: 'big_four_winds',
    name: '大四喜',
    english: 'BIG FOUR WINDS',
    tier: '傳說級・四喜',
    tai: 32,
    accent: 'crimson',
    description: '東南西北四組風刻全收齊，加上一組刻子與一對眼睛，是字牌的極致大牌。',
    goal: '收集東東東、南南南、西西西、北北北四組刻子，再搭中中中與發發一對。',
    ruleNote: '大四喜 +32 台，與小四喜不重複計；大四喜／小四喜也不另計圈風刻與門風刻。',
    tips: [
      '東、南、西、北各三張就是四組風刻；起手已有東東東、南南南、中中中，以及發發一對。',
      '先打出四萬或白板，把不屬於目標的牌清掉；西風與北風各還缺一張。',
      '好運摸牌會送來西風、北風；補齊四組風刻，按「自摸」完成大四喜！',
    ],
    targetTypes: [...repeat(27, 3), ...repeat(28, 3), ...repeat(29, 3), ...repeat(30, 3), ...repeat(31, 3), ...repeat(32, 2)],
    drawQueue: [29, 30],
    junkTypes: [33, 3],
    patternName: '大四喜',
  },
  {
    id: 'little_four_winds',
    name: '小四喜',
    english: 'LITTLE FOUR WINDS',
    tier: '罕見級・四喜',
    tai: 16,
    accent: 'gold',
    description: '三組風刻加上一對風牌眼睛，第四種風牌成對，同樣是難得一見的大牌。',
    goal: '收集東東東、南南南、西西西三組風刻，北北成對，再搭中中中與發發發。',
    ruleNote: '小四喜 +16 台，與大四喜不重複計；大四喜／小四喜也不另計圈風刻與門風刻。',
    tips: [
      '小四喜需要三組風刻，加上一對風牌當眼睛；東、南、西各有三張，北風一對。',
      '起手已接近完成，先打出四萬或五筒，留下所有字牌。',
      '好運摸牌會送來西風、紅中；把最後兩組刻子補齊，自摸完成小四喜！',
    ],
    targetTypes: [...repeat(27, 3), ...repeat(28, 3), ...repeat(29, 3), ...repeat(30, 2), ...repeat(31, 3), ...repeat(32, 3)],
    drawQueue: [29, 31],
    junkTypes: [3, 12],
    patternName: '小四喜',
  },
  {
    id: 'big_three_dragons',
    name: '大三元',
    english: 'BIG THREE DRAGONS',
    tier: '經典級・三元',
    tai: 8,
    accent: 'plum',
    description: '中、發、白三組箭刻全到齊，再配上東風、南風兩組刻子與西風一對。',
    goal: '集齊紅中、發財、白板各三張，加上東東東、南南南，西風成對。',
    ruleNote: '大三元 +8 台；每組三元牌刻另計 +1 台，實際台數以結算為準。',
    tips: [
      '大三元就是中、發、白三種箭牌都各收集三張；箭牌只能靠自己摸成刻子。',
      '起手已有發發發、白白白、東東東；先打出四萬與九筒這些普通牌。',
      '好運摸牌會送來紅中、南風；把紅色中字湊成刻子，再補南風，自摸完成大三元！',
    ],
    targetTypes: [...repeat(27, 3), ...repeat(28, 3), ...repeat(29, 2), ...repeat(31, 3), ...repeat(32, 3), ...repeat(33, 3)],
    drawQueue: [31, 28],
    junkTypes: [3, 17],
    patternName: '大三元',
  },
  {
    id: 'all_honors',
    name: '字一色',
    english: 'ALL HONORS',
    tier: '經典級・字牌',
    tai: 8,
    accent: 'ocean',
    description: '整副牌只用東南西北中發白，沒有任何萬、筒、條；本局同時挑戰小三元。',
    goal: '全手字牌：東東東、南南南、西西西、中中中、發發發，加上白白一對。',
    ruleNote: '字一色 +8 台；此局另含碰碰胡、小三元與三元牌刻，實際台數以結算為準。',
    tips: [
      '字一色代表 17 張全部是字牌，一張數字牌都不留。',
      '起手已有東、南、西三組風刻與發財刻子；把四萬、九筒打掉就對了。',
      '好運摸牌會送來紅中、白板；中、發成刻加上白板一對，自摸完成字一色！',
    ],
    targetTypes: [...repeat(27, 3), ...repeat(28, 3), ...repeat(29, 3), ...repeat(31, 3), ...repeat(32, 3), ...repeat(33, 2)],
    drawQueue: [31, 33],
    junkTypes: [3, 17],
    patternName: '字一色',
  },
  {
    id: 'full_flush',
    name: '清一色',
    english: 'FULL FLUSH',
    tier: '經典級・單色',
    tai: 8,
    accent: 'ink',
    description: '整副牌只穿同一種花色：一萬到九萬全用上，沒有任何筒、條或字牌。',
    goal: '只用萬子完成：一萬 ×4、二萬、三萬、四萬、五萬 ×4、六萬、七萬、八萬、九萬 ×3。',
    ruleNote: '清一色 +8 台；此局為萬子清一色，不設花牌。',
    tips: [
      '清一色＋門清自摸至少 12 台；先把東風、紅中這些不是萬子的牌打掉。',
      '起手已有兩組刻子與兩組順子的雛形；一萬到九萬都留著，補到二萬、七萬就完成了。',
      '好運摸牌會送來二萬、七萬；先把兩張雜牌打掉，再摸牌自摸完成清一色！',
    ],
    targetTypes: [...repeat(0, 4), 1, 2, 3, ...repeat(4, 4), 5, 6, 7, ...repeat(8, 3)],
    drawQueue: [1, 6],
    junkTypes: [27, 31],
    patternName: '清一色',
  },
];

export const LESSONS = Object.freeze(RAW_LESSONS.map((def) => Object.freeze(buildLesson(def))));

const LESSON_MAP = new Map(LESSONS.map((lesson) => [lesson.id, lesson]));

export function getLesson(id) {
  return LESSON_MAP.get(id) || null;
}

/** 傳給前端的課程資料：保留牌型、目標與提示，不揭露好運摸牌佇列。 */
export function publicLesson(lessonOrId) {
  const lesson = typeof lessonOrId === 'string' ? getLesson(lessonOrId) : lessonOrId;
  if (!lesson) return null;
  return {
    id: lesson.id,
    name: lesson.name,
    english: lesson.english,
    tier: lesson.tier,
    tai: lesson.tai,
    accent: lesson.accent,
    description: lesson.description,
    goal: lesson.goal,
    ruleNote: lesson.ruleNote,
    tips: [...lesson.tips],
    targetTypes: [...lesson.targetTypes],
    targetCounts: [...lesson.targetCounts],
    patternName: lesson.patternName,
  };
}

/**
 * 建立一個大牌學堂牌局：
 *   - 玩家坐東席（座位 0、莊家），起手 17 張：目標牌先給一部分，另加普通牌。
 *   - 好運摸牌佇列的牌會放在牌牆尾端；玩家摸牌時由 engine 的教學摸牌取出。
 *   - 三位明星牌手只陪打（伺服器設定為被動 AI），不會打斷玩家的做牌節奏。
 */
export function createAcademyRound({ lessonId, handNo = 1, scores = [0, 0, 0, 0], rng = Math.random } = {}) {
  const lesson = getLesson(lessonId);
  if (!lesson) throw new GameError('找不到這堂大牌課程，請回到大廳重新選擇。');
  const round = createRound({ dealer: 0, handNo, scores, teamMode: false, rng });
  const allIds = [...round.wall, ...round.hands.flat()];
  const byType = Array.from({ length: 34 }, () => []);
  for (const id of allIds) byType[getTileType(id)].push(id);
  const take = (type, count) => {
    if (byType[type].length < count) throw new GameError('課程牌型配置錯誤，請重新開始課程。');
    return byType[type].splice(0, count);
  };

  const playerHand = [];
  for (let t = 0; t < 34; t++) {
    if (lesson.startCounts[t] > 0) playerHand.push(...take(t, lesson.startCounts[t]));
  }
  const reserved = [];
  for (const t of lesson.drawQueue) reserved.push(...take(t, 1));

  const rest = shuffle(byType.flat(), rng);
  const aiHands = [
    sortTiles(rest.slice(0, 16)),
    sortTiles(rest.slice(16, 32)),
    sortTiles(rest.slice(32, 48)),
  ];
  const wall = rest.slice(48);
  for (let i = reserved.length - 1; i >= 0; i--) wall.push(reserved[i]);

  const sortedPlayer = sortTiles(playerHand);
  const junkId = sortedPlayer.find((id) => lesson.targetCounts[getTileType(id)] === 0);
  round.hands = [sortedPlayer, aiHands[0], aiHands[1], aiHands[2]];
  round.wall = wall;
  round.melds = [[], [], [], []];
  round.discards = [[], [], [], []];
  round.turn = 0;
  round.phase = 'discard';
  round.pendingClaim = null;
  round.lastDiscard = null;
  round.dealer = 0;
  round.drawnTileId = junkId ?? sortedPlayer[sortedPlayer.length - 1];
  round.drawnFromKong = false;
  round.scores = [...scores];
  round.lesson = {
    seat: 0,
    lessonId: lesson.id,
    targetCounts: [...lesson.targetCounts],
    drawQueue: [...lesson.drawQueue],
  };
  round.logs = [
    ...(round.logs || []),
    { text: `大牌學堂・${lesson.name}：${lesson.goal}`, tone: 'info', seq: round.eventSeq || 0 },
  ];
  return round;
}

/**
 * 目前手牌與目標牌型的吻合度。
 * matched：目前可保留的目標牌張數；missing：還缺的牌型（依牌型順序，可重複）。
 */
export function getAcademyProgress(hand, targetCounts) {
  const counts = countTypes(hand);
  let matched = 0;
  let total = 0;
  const missing = [];
  for (let t = 0; t < 34; t++) {
    const need = targetCounts?.[t] || 0;
    total += need;
    if (need === 0) continue;
    const have = counts[t] || 0;
    matched += Math.min(have, need);
    for (let k = have; k < need; k++) missing.push(t);
  }
  return { matched, total, missing, complete: matched === total };
}

/** 這張牌是否為學習模式應保留的「必要牌」：手牌中該張數不超過目標需要的張數。 */
export function isEssentialForLesson(hand, targetCounts, tileId) {
  const counts = countTypes(hand);
  const t = getTileType(tileId);
  return counts[t] > 0 && counts[t] <= (targetCounts?.[t] || 0);
}

/** 這張牌是否可安全打出：手牌中該牌型多於目標所需（或根本不屬於目標）。 */
export function canDiscardForLesson(hand, targetCounts, tileId) {
  const counts = countTypes(hand);
  const t = getTileType(tileId);
  return counts[t] > (targetCounts?.[t] || 0);
}

/**
 * 教練建議打出的牌型：先打完全不在目標裡的雜牌，再打超出目標張數的重複牌。
 * 如果手牌正好等於目標（已可胡牌）則回傳 null。
 */
export function coachDiscardType(hand, targetCounts) {
  const counts = countTypes(hand);
  const candidates = [];
  for (let t = 0; t < 34; t++) {
    const need = targetCounts?.[t] || 0;
    if (counts[t] > need) {
      candidates.push({ type: t, junk: need === 0, excess: counts[t] - need });
    }
  }
  candidates.sort(
    (a, b) =>
      Number(b.junk) - Number(a.junk) ||
      b.excess - a.excess ||
      a.type - b.type,
  );
  return candidates.length ? candidates[0].type : null;
}
