# 摸魚三缺一・Q雀麻將館 — Android Q雀版 & Q雀網頁版

高質 2D Q版公仔麻雀手遊。APK 已內建全部離線內容：**台灣 16 張／日本 13 張單人經典**、**大牌心願・簡易模式**、**開局自選換牌**、**十本道具書**、**可設定最低胡牌台／番數**、四位 Q版雀友（曼妮、大寶、周先生、紅紅）＋麻雀「小雀」插畫、原創 BGM／音效、**預設廣東話神經語音 56 句**及同步字幕，以及本機存檔。

> **下載：** [q-mahjong-android-v1.1.2.apk](../dist/android/q-mahjong-android-v1.1.2.apk)（約 4.7 MB・Android 7.0+・直向）  
> **網頁版（同一套 Q雀玩法）：** `npm start` 後開啟 <http://localhost:8080/q/>。現有 3D 網頁版（`/`）已改名「摸魚三缺一」並於首頁／大廳左下角加入「Q雀網頁版」入口。  
> **舊版 3D 網頁版**保留在 `/`（台灣 16 張 3D 牌桌、會員、2v2、大牌學堂）；新玩法（日本 13 張／道具書／換牌／最低門檻／粵語語音）在 **Q雀版 `/q/` 與 Android APK**。

## v1.1.2／v1.1.1／v1.1.0 新功能對照（2026-12）

**v1.1.2：開局換牌冇上限** — 想換幾多張都得，可以一次過換走全部手牌（台灣 17 張／日本 14 張）；只受手牌／牌牆數量自然限制，不再限 3 張，換牌後保持 136 張牌守恆。

**v1.1.1：** 十本道具書改為**可重複使用（不限次數）**；用過唔會變灰、唔會消耗，UI 顯示已用次數；財神書每次再 +3 台／番、招財書倍率 ×2 連乘、定身書可疊加（重複效果可累加）。[道具重用畫面](../docs/android/items-reusable.png)


| 需求 | 實作 |
| --- | --- |
| **單人開局自選換牌** | 每局開始進入「開局換牌」畫面：揀**任意張數（冇上限，最多可換走全部手牌）**唔想要嘅手牌，確認後逐張同牌牆隨機對換（自動避開重複位置）；亦可按「唔換／直接開波」。台灣、日本、大牌心願單人模式都有；換牌後保持 136 張牌守恆。 |
| **10 本不同道具書** | 單人**經典**牌局專用；**可重複使用（不限次數）**；新局使用次數顯示歸零。按遊戲右上方「道具書」開啟：<br>👁 **天眼書** — 偷看牌牆最頭 5 張<br>🔄 **轉運書** — 揀一張手牌隨機同牌牆換<br>❄ **定身書** — 揀一位對手，佢下一次摸牌被跳過<br>🍽 **點菜書** — 指定一款牌，持有嘅對手下次摸完會乖乖打出俾你（可食糊／碰／上家食牌）<br>🌟 **召喚書** — 你下次摸牌必得指定牌<br>👑 **天胡書** — 冇副露、輪到你時，手牌重組為一副大牌（例：清一色／大四喜）可即按自摸<br>🧧 **財神書** — 本局胡牌 +3 台／番<br>🛡 **護身書** — 本局對手胡牌時你免扣分（財神補貼）<br>💰 **招財書** — 本局胡牌雀幣獎勵 ×2<br>🤐 **封口書** — 你下一次打出嘅牌，對手唔可以吃、碰、槓、胡 |
| **日本＋台灣玩法與教學** | 首頁有「日本 13 張教學」「台灣 16 張教學」兩個入口；規則設定前亦可按「睇玩法教學」。教學有分頁、步驟、示範牌型及日本役種一覽。單人經典可選台灣 16 張或日本 13 張；完整規則見下。 |
| **預設廣東話發聲** | 56 句全新地道廣東話台詞用 `zh-HK` 神經語音預錄：曼妮 `HiuMaan`、大寶／周先生 `WanLung`、紅紅 `HiuGaai`。預設 `voiceLang: cantonese`；設定可切換「國語」舊配音（56 句）。每句同步顯示對話氣泡字幕、BGM 自動 duck。 |
| **正名「摸魚三缺一」** | Q雀網頁版／Android 標題、主畫面、圖示 App 名稱（摸魚三缺一 Q雀）、3D 網頁版、文件、測試全部改名；品牌字樣改成「摸魚三缺一・Q雀麻將館」。 |
| **最低胡牌 point 要求** | 開局設定可選：台灣 **最低台數 0–12 台**（0＝不限）、日本 **最低番數 1–12 番**；偏好存在手機。未達門檻：自摸／胡按鈕唔會出、遊戲狀態顯示「胡牌門檻：未達到最低…」；AI 的自行胡牌與接炮同樣要通過役種＋門檻檢查。 |

## 玩法

### 台灣 16 張（經典）
- 每人 16 張、莊家 17 張；五副面子（順子或刻子）＋一對眼；十三幺例外（17 張全為 13 種么九與字牌）。
- 吃只限上家；碰、槓不限；優先：胡 ＞ 槓 ＞ 碰 ＞ 吃；有明槓／暗槓／加槓。
- 台數：底台 1、門清自摸 3、門清 1、自摸 1、碰碰胡 4、混一色 4、清一色 8、字一色 8、大三元 8、大四喜 32、小四喜 16、十三幺 32、三元牌刻／圈風刻／門風刻／槓上開花／海底撈月等。
- 單人經典：你＋大寶、周先生、紅紅三個 AI；可設最低台數、開局換牌、十本道具書。
- 大牌心願・簡易模式：十三幺、大四喜、小四喜、大三元、字一色、清一色；開局近完成、好運摸牌、教練提示；明星只陪打；有開局換牌；道具書不適用。

### 日本 13 張（休閒簡化東風戰）
- 每人 13 張、莊家 14 張（四家共 52 張、牌牆 83 張）；四副面子＋一對眼，特殊和牌 **七對子**、**國士無雙**；不設花牌。
- **需要役**：門前清自摸和、立直（+1 番）、斷幺九、役牌（白／發／中各 1 番、自風／圈風牌各 1 番）、平和、一杯口、三色同順、一氣通貫、混全帶幺九、純全帶幺九、混一色、清一色、對對和、三暗刻、混老頭、小三元、七對子（+2）、國士無雙（+13）、大三元／字一色／清老頭（+13 役滿）。
- **立直**：門前清、聽牌時可撳「立直」+1 番；本簡化版不強制摸切、不計裏寶牌／一發／振聽。分數＝番數（零和）：自摸時每家扣番數、贏家加 3 倍；榮和時放銃者扣、贏家加。
- 沒有役（例如只有形狀、無任何役）不能胡；門前清自摸本身有「門前清自摸和」1 番。
- 役種選擇例子：清一色 6 番＋一氣通貫 2＋一杯口 1＋平和 1＋門前清自摸 1＝**11 番**；加上門檻「最低 3 番」綽綽有餘。
- 開局設定可選日本 13 張、最低番數，並有開局換牌；AI 會打日麻並可宣告立直。好友連線房目前維持台灣 16 張。

### 開局設定
按大廳「經典四人檯」→ 開局設定彈窗：
1. 揀 🇹🇼 台灣 16 張或 🇯🇵 日本 13 張；可先看教學。
2. 揀最低胡牌台／番數（台灣：0、1、2、3、4、5、6、8、10、12；日本：1、2、3、4、5、6、8、10、12）。
3. 「開始對局」→ 開局換牌 → 正式打牌；設定寫入本機 `settings.preferredRule`、`minTai`、`minHan`。
4. 遊戲中按「道具書」使用十本道具；全部道具**可一用再用、唔會消耗**，使用後可再按自摸或打出一張牌完成回合。

## 畫面

| 開場 | 大廳（含兩個玩法教學入口） | 設定最低門檻（日本 3 番） |
| --- | --- | --- |
| <img src="../docs/android/landing.png" alt="Q雀開場" width="230" /> | <img src="../docs/android/home.png" alt="Q雀大廳" width="230" /> | <img src="../docs/android/rules-japan.png" alt="開局設定" width="230" /> |

| 日本 13 張教學 | 日本 13 張・開局自選換牌 | 十本道具書 |
| --- | --- | --- |
| <img src="../docs/android/tutorial-japan.png" alt="日本教學" width="230" /> | <img src="../docs/android/japan-swap.png" alt="開局換牌" width="230" /> | <img src="../docs/android/items.png" alt="十本道具書" width="230" /> |

| 天眼書・牌牆透視 | 日本 13 張結算（Android 模擬器實機） | Q雀網頁版同局結果 |
| --- | --- | --- |
| <img src="../docs/android/items-peek.png" alt="天眼書" width="230" /> | <img src="../docs/android/result-japan-android.png" alt="Android 日本結算" width="230" /> | <img src="../docs/android/result-japan-web.png" alt="網頁版日本結算" width="230" /> |

新玩法截圖為 390×844 Q雀網頁版（與 Android APK 同一份 `android/web`）；Android 模擬器截圖為 Android 14 x86_64、1080×2400、420 dpi 實際安裝 APK（v1.1.1／v1.1.2 均於同一模擬器驗證）。

## 音訊

- **BGM**：沿用原創 Web Audio 排程器：**《夜上海・雀躍》**（城市爵士 92 BPM）、**《月下玉盤》**（國風 72 BPM）；設定可開關、切換、BGM 音量；語音時自動 duck。
- **音效**：點擊、選牌、摸牌、發牌、打牌、碰、槓、吃、胡、流局、加入、輪到、錯誤等。
- **預設廣東話**：`android/voice/script.json` 內 `languages.cantonese` 56 句（4 角色 × 14 句：問候 2、互寸 2、打牌 3、碰 1、槓 1、胡 2、輸 1、流局 1、大牌提示 1）。`zh-HK-HiuMaanNeural`／`zh-HK-WanLungNeural`／`zh-HK-HiuGaaiNeural`。
- **國語（可選）**：`languages.mandarin` 保留舊版 56 句／`zh-TW`、`zh-CN` 聲音。
- 檔案：廣東話 `android/web/audio/voice/*.mp3`；國語 `android/web/audio/voice/mandarin/*.mp3`；`android/web/src/voiceData.json` 為 `{ defaultLang:'cantonese', cantonese:{...}, mandarin:{...} }`。
- 重新生成：`python -m pip install edge-tts` → `python android/scripts/gen-voices.py`（可加 `--force` 或 `--lang=cantonese`）；已提交全部 MP3，正常建置不需網絡。
- 全部語音是 **AI 神經語音合成（TTS）預錄對白**，不是真人錄音；角色、台詞皆原創。

## 本機存檔與獎勵

- 首次開啟：暱稱「小雀」、10,000 雀幣、0 積分、雀士；設定：`voiceLang:'cantonese'`、`preferredRule:'taiwan'`、`minTai:0`、`minHan:1`、BGM 開、音效開、語音開、預設曲目。
- 存檔：Android `SharedPreferences q_mahjong_save`（key `save`）透過 `window.QAndroid.loadSave/saveGame`；瀏覽器 fallback `localStorage` key `qmaj_save_v1`。暱稱、雀幣、積分、對局／勝場／大牌次數、設定、最近 12 局。
- 胡牌獎勵：台灣 `台數 × 10`＋自摸紅利 50%＋大牌加成（十三幺 +600、大四喜 +500、小四喜 +280、大三元 +150、字一色 +120、清一色 +100、混一色 +50、碰碰胡 +40）；日本 `番數 × 10`＋自摸紅利 50%＋對應大牌（國士無雙 +600、清一色 +100、混一色 +50、大三元 +150、字一色 +120、對對和 +40 等）。**招財書**本局獎勵 ×2；**財神書**加 +3 台／番先計基本獎金；輸或流局不扣雀幣。雀力積分 = 胡牌台／番數。
- 模擬金錢：不可兌現、不可購買、無現金交易。
- 已驗證持久化：Android 14 模擬器完成日本清一色 11 番 +265 雀幣 → 雀幣 11,660，`shared_prefs/q_mahjong_save.xml` 已寫入；之前的 v1.0.0 存檔（11,395 雀幣）升級至 v1.1.1 後仍保留（versionCode 4、versionName 1.1.2）。

## 好友四人房（連線）

1. 電腦：`npm install` → `npm start`（0.0.0.0:8080，終端機列出區網網址）。
2. Android 手機／模擬器同 Wi-Fi：Q雀「好友連線・四人房」→ 伺服器網址 `http://<電腦區網IP>:8080`（Android 模擬器預設 `http://10.0.2.2:8080`）。
3. 房主「建立新四人房」→ 4 碼房號；朋友輸入房號「加入」；空位「補位 AI 明星」；四席到齊「開始對局」。最多 4 真人／可混合 AI；各自計分、台灣 16 張經典規則；房主結算後「再來一局」／「結束四人房」。
4. 區網 HTTP／WS 明文；不要直接暴露公網。跨網際網路請自行加 TLS 反向代理。*即時對戰由房間伺服器（Node + WebSocket）同步，不是無伺服器直連 P2P。*
5. Q雀網頁版 `/q/` 免登入即可玩本地模式；好友房使用同一伺服器的免註冊 `/api/guest`（CORS、WebSocket）；房間在記憶體，重啟伺服器會清空房間。

## 建置與專案（Android＋Q雀網頁版共用）

需求：Node.js 20+、JDK 17+（用 JDK 21）、Android SDK platform 35 + build-tools 35.0.0；Android 專案**沒有 Kotlin／AndroidX 相依**，AGP 8.7.3、Gradle wrapper 8.10.2、`minSdk 24`、`targetSdk 34`、`compileSdk 35`。

```powershell
npm install
npm run build:android:web      # esbuild → android/web/app.js + app.css；字型由 public/fonts 複製
npm run build                  # 原本 3D 網頁版 → public/app.js + app.css
cd android
.\gradlew.bat assembleRelease --console=plain
# android/app/build/outputs/apk/release/app-release.apk
# 已複製到 dist/android/q-mahjong-android-v1.1.2.apk
```

- `android/app/src/main/AndroidManifest.xml`：INTERNET、VIBRATE、`usesCleartextTraffic=true`（好友房 http/ws 區網）、`screenOrientation=portrait`、`enableOnBackInvokedCallback=false`。`android/app/build.gradle` 以 `assets.srcDirs = [rootProject.file('web')]` 打包 `android/web`。
- Q雀 web 由 `server.mjs` 的 `serveStatic` 提供 `/q/` → `android/web`（`qWebDir`，預設 `android/web`）；`publicDir` 仍是原本 `public/`（3D 版）。`OPTIONS /api/guest`、`POST /api/guest` 與 CORS 已加在 server。
- `MainActivity.QBridge` 提供 `loadSave`、`saveGame`、`vibrate`、`copyText`、`finishApp`、`platform`；`window.__androidBack` 處理硬體返回（先關彈窗 → game 離開確認 → room 離開 → 首頁 finishApp；已修好 finishApp 真正 finish Activity）。
- 產生語音、字型子集：文字改動後需重掃 `src`、`shared`、`android/web/src`（含 `voiceData.json` 廣東話字）、`android/web/index.html`、`server.mjs`，用 `fontTools.subset` 重產 `public/fonts/NotoSerifTC-subset.woff2`、`NotoSansTC-subset.woff2`；再跑 `npm run build:android:web` 及 `npm run build`。缺字會 fallback 系統字型，不影響功能。
- `android/local.properties` 不進版控；設定 `ANDROID_HOME` 即可。Release build 用 debug keystore 簽核（個人 sideload 用，非正式商店簽章）。

### 原始碼索引

```text
shared/
├─ engine.mjs          台灣 16 張＋通用規則；ruleSet:'japan' 分支、最低台/番門檻、立直、道具鉤子
├─ japan.mjs           日本 13 張形狀／役種／計番（七對子、國士無雙、平和、一杯口、一氣通貫、混一色、清一色、對對和、三暗刻、混老頭、小三元、大三元、字一色、清老頭…）
├─ ai.mjs              向聽 AI，支援 4 面子（日本）／5 面子（台灣）、立直、吃碰槓胡決策
├─ academy.mjs         六堂大牌教案（台灣 16 張大牌心願）
android/web/src/
├─ main.js             控制器：規則設定、教學、開局換牌、道具書、本機完成／結算、線上房
├─ templates.js        2D手機模板：home、ruleSetup、tutorial、game（swap/道具）、items、result…
├─ styles.css          Q雀視覺、新彈窗、規則卡、道具卡、教學樣式
├─ localMatch.js       本機四人牌局控制器：swap、useItem、ruleSet/minScore、riichi、Japanese AI、回合排程
├─ items.js            10 本道具書 metadata／useItemOnState／applyPassiveItems（護身）、chooseGiftDiscard（點菜）
├─ rewards.js          雀幣計法（台/番、招財倍率）、本機 profile 更新；預設 settings（voiceLang、minTai、minHan…）
├─ voice.js            VoiceBox：預設 cantonese、切換 mandarin、逐句 MP3、onStart/onEnd duck BGM
├─ store.js            SharedPreferences／localStorage 正規化存檔（新設定預設值）
├─ onlineClient.js     好友房 REST guest + WebSocket
├─ voiceData.json      語音文字＋檔案 manifest（cantonese 預設／mandarin）
android/voice/script.json、android/scripts/gen-voices.py
android/web/audio/voice/*.mp3（粵）、…/mandarin/*.mp3（國）
android/web/img/chars/*.svg（5 個原創 Q版角色）、fonts/
android/app/src/main/java/com/starmahjong/q/MainActivity.java、res/、AndroidManifest.xml
server.mjs             /q/ 靜態路由、CORS、/api/guest、好友房、台灣 3D web 遊戲
tests/japan-items.test.mjs、tests/android-e2e.mjs、tests/android-logic.test.mjs
```

## 測試與驗證

```powershell
npm test             # 45 passed：原引擎／學堂／Android logic／新 japan-items／server
npm run test:e2e     # 原 3D 網頁版 E2E 6/6
npm run test:android # Q雀網頁版／Android 內容 E2E 5/5（390×844、?fast=1）
```

- `tests/japan-items.test.mjs`（7 tests）：13 張開局 14/13/13/13＋83 牌牆；七對子、國士無雙、清一色 10 番（門清）＋自摸 11 番；冇役（榮和）0 番／無役不能胡；立直 +1；最低番／台門檻（未達標唔可以自摸、declareHu 丟錯）；台灣最低台數；日本 AI 12 局模擬；開局自選換牌冇上限（6 張與全部 17 張皆可）、空清單直接開局、136 張守恆；10 本道具書 metadata／可重複使用（天眼連用兩次、定身疊加、召喚可覆寫、財神 +6、招財 ×4、天胡重用）／各效果；引擎鉤子（召喚必中、定身跳摸、封口免宣告、點菜強制出牌、護身免扣分、招財 ×2）。
- `tests/android-e2e.mjs`（5 劇本）：開場／大廳／BGM／**預設粵語＋切換國語**／設定存檔；大牌心願大四喜（開局 swap 後跳過）→49 台 +1,395；經典台灣完整一局（先過開局換牌）；**日本 13 張**：台灣教學→日本教學、選日本 13 張最低 3 番、自選 4 張換牌（超過舊 3 張上限；總牌數 136）、道具書 10 本、天眼書連用兩次仍可用、護身書重用兩次、天胡書→清一色 11 番 +265 雀幣、偏好存檔；好友四人房 2 真人＋2 AI 建房／加入／補位／開始／出牌同步。
- 實際 Android 14 emulator（API 34 x86_64、gp_shot、1080×2400、420 dpi）：`v1.1.0 → v1.1.1 → v1.1.2` 均以 `adb install -r` 升級成功、launch。v1.1.1 CDP 實測：`lang:'cantonese'`、日本規則最低 3 番、跳過換牌→天眼書用兩次、招財書用兩次（倍率 ×4）、天胡書→自摸清一色 **11 番，獎勵 265 ×4＝+1,060 雀幣**，雀幣 11,660→12,720、`used:['peek','peek','treasure','treasure','heavenly']`，存檔保留；`adb` 真實觸控 v1.0.0 已測。v1.1.2 模擬器再測：日本 14 張手牌全部揀選 → button「換走 14 張」→ 14 張全部換新、牌數總和 136、phase discard、換牌無上限。UI 截圖見 `docs/android/`。
- 實機音訊：emulator 用 `-no-audio`（無聲輸出），BGM state running、語音檔案與字幕正常；真機有聲。
- APK metadata：`package com.starmahjong.q`、versionCode 4、versionName 1.1.2、minSdk 24、targetSdk 34、compileSdk 35；`dist/android/q-mahjong-android-v1.1.2.apk`（4,700,729 bytes，debug key 簽署適合 sideload）。

## 已知限制

- 直向手機版面；最大寬度 480px 中央欄。Android 以外未提供 iOS；APK 未上任何商店。
- 日本 13 張為簡化休閒東風戰：無花牌／寶牌／裏寶牌／一發／振聽／符數上限；沒有雙倍役滿拆分、包牌、流局聽牌滿貫等；本作分數＝番數（零和），不作正式日麻點棒換算。立直僅 +1 番，不強制摸切。
- 好友四人房及原有 3D 網頁版仍只提供台灣 16 張經典；日本 13 張、最低門檻、換牌、十本道具書只在 Q雀版／Android 單人經典（換牌亦適用大牌心願）。線上房不設道具書。
- 道具書全部免費解鎖、**可重複使用（不限次數）**，唔會消耗（非課金／非消耗品商店）。重複使用效果可累加：財神書每次 +3 台／番、招財書倍率 ×2 連乘、定身書可疊加次數；召喚書再揀新牌會取代舊目標；護身書生效期間再用只會保持生效，觸發後可再用；封口書再按只重置下一張牌嘅封口。天胡書只在冇副露、你嘅出牌回合有效；點菜書指定牌冇對手持有時使用失敗不耗次數。護身書免扣分造成「財神補貼」非零和。
- 語音是預錄 TTS，並非即時聊天或真人配音員；好友房無文字／語音聊天。粵語台詞用繁體口語，部分語音咬字取決於 neural voice。
- Release APK 以 debug keystore 簽署（僅個人 sideload，非正式上架簽章）；正式公開發佈需自備 release keystore／AAB／Play Console 資料安全表。
