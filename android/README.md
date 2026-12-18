# 明星三缺一・Q雀麻將館 — Android Q版

高質 2D Q版公仔麻雀手遊。APK 已包含全部離線內容：**經典四人檯（你＋3 位 Q版明星 AI）**、**大牌心願・簡易模式（6 個大牌教案）**、原始 Q版明星公仔插畫、麻將牌面、原創 BGM／音效、56 句神經語音搞笑對白與同步字幕，以及本機存檔。

> 下載：**[q-mahjong-android-v1.0.0.apk](../dist/android/q-mahjong-android-v1.0.0.apk)**（約 2.8 MB，Android 7.0+，豎屏）
>
> 安裝：把 APK 傳到 Android 手機 → 點擊開啟 → 允許「安裝未知的應用程式」→ 安裝。Release APK 以本專案的 debug keystore 簽署，適合個人 sideload 試玩，不是 Play Store 上架簽章。

正式截圖與網頁版介紹見[根 README](../README.md)。

## 已完成功能對照

| 需求 | Android Q版實作 |
| --- | --- |
| **高質 2D Q版公仔** | 4 位原創 Q版明星（曼妮、大寶、周先生、紅紅）＋麻雀吉祥物「小雀」；全手繪 SVG 公仔及表情、服飾、配件，深翡翠色歌廳牌桌、鎏金木框、奶油紙卡、Q版按鈕與進場動畫。 |
| **背景音樂** | 2 首原創 BGM：**《夜上海・雀躍》**（城市爵士 92 BPM）與**《月下玉盤》**（國風 72 BPM）；大廳／設定可切換；BGM 在說話時自動壓低（ducking），音量可調。 |
| **真人搞笑對話** | **56 句廣東話風格繁體搞笑台詞**，由 4 位明星角色演繹：招呼、互寸、打牌、碰／槓／胡／輸／流局／大牌提示。用神經 TTS 預先合成 MP3（非真人錄音），每句同時顯示角色對話氣泡字幕；大廳點公仔可鬥嘴。 |
| **P2P 四人對戰** | **好友連線・四人房**：房主輸入雀館伺服器網址（區網）後建立 4 碼房號，朋友輸入房號即時加入；最多 4 位真人，WebSocket 同步各自手牌、動作與桌面。 *本作以房間伺服器（既有 Node WebSocket 牌房）實作即時四人對戰，同 Wi-Fi 可玩；不是無伺服器直連。* |
| **人數不足混合電腦** | 好友房空位可由房主按「補位 AI 明星」加入 Q版明星 AI（可移除），2 真人＋2 AI、1 真人＋3 AI 或 4 真人皆可；經典吃碰槓胡由伺服器裁決。 |
| **簡易模式、開局接近食大牌** | **大牌心願・簡易模式**：十三幺、大四喜、小四喜、大三元、字一色、清一色 6 個心願。開局 17 張已接近完成，好運摸牌會補回缺少的目標牌；教練提示替你選牌；按目標卡看目標牌型／三步提示；自摸即達成。 |
| **新增積分模擬金錢、根據玩家食牌計算** | 本機 **10,000 雀幣**（純娛樂模擬金錢，不可兌現）＋**雀力積分**。胡牌：`台數 × 10`＋自摸紅利 50%＋大牌加成（十三幺 +600、大四喜 +500、小四喜 +280、大三元 +150、字一色 +120、清一色 +100、混一色 +50、碰碰胡 +40）；輸／流局不扣雀幣。經典檯 49 台大四喜自摸＝**+1,395 雀幣**，積分 +49。 |
| **資料儲存在手機上** | 暱稱、雀幣、積分、對局／勝場／最高台、大牌次數、設定、音量、最近 12 局紀錄放 **SharedPreferences `q_mahjong_save`**（App 私有本機資料，`android.webkit.JavascriptInterface` 橋接）。不用註冊、可離線遊玩；移除 App 或清除資料才會重設。 |

## 遊戲模式

### 經典四人檯（離線）
你（東席）＋大寶、周先生、紅紅三位 Q版明星 AI，完整台灣 16 張規則：吃、碰、明槓、暗槓、加槓、自摸／胡牌、台數與零和分數。手機介面以手機迷你牌河、雲朵對話氣泡、手牌直接點選打出；「提示」由 AI 建議。

### 大牌心願・簡易模式（離線）
- 6 個大牌：十三幺、大四喜、小四喜、大三元、字一色、清一色；每課有起始 17 張、目標牌型與教練三步提示。
- 簡易模式不設吃、碰、槓，三位明星只陪打、不會胡；任何手牌都可打。
- 「好運摸牌」按目標補牌；打錯了亦會從牌牆／明星手牌／牌河找回同款牌。按「提示」直接選出最值得打出的牌。
- 自摸完成心願；照樣計台、賺雀幣（例：大四喜＋字一色＋碰碰胡＝49 台 → +1,395 雀幣）。

### 好友連線・四人房（需要雀館伺服器）
1. 在電腦開啟本專案伺服器：`npm install` → `npm start`（預設 0.0.0.0:8080；終端機會列出區網網址）。
2. Android 手機與電腦連同一個 Wi-Fi。App →「好友連線・四人房」→ 伺服器網址輸入電腦的區網位址，例如 `http://192.168.1.5:8080`。
3. 房主按「建立新四人房」，把 4 碼房號傳給朋友；朋友在同一伺服器網址輸入房號「加入」。
4. 空位按「補位 AI 明星」；4 席到齊後房主按「開始對局」。四席各自計分、經典吃碰槓胡；房主可在結算後「再來一局」或「結束四人房」。
5. **Android 模擬器**預設伺服器網址是 `http://10.0.2.2:8080`（連到電腦的 localhost）。真機請用電腦的區網 IP。區網使用 HTTP／WS 明文，請只在私人網路遊玩，不要直接暴露到公網；跨網際網路需自行加 TLS 反向代理。

> 房間狀態只存在伺服器記憶體，伺服器重啟會結束進行中牌局；離線經典檯與大牌心願不受影響。

## 畫面

| 開場 | 大廳 |
| --- | --- |
| <img src="../docs/android/landing.png" alt="Android 開場" width="260" /> | <img src="../docs/android/home.png" alt="Android 大廳" width="260" /> |

| 大牌心願選課 | 大牌心願・大四喜對局 |
| --- | --- |
| <img src="../docs/android/lessons.png" alt="大牌心願選課" width="260" /> | <img src="../docs/android/game-big-four.png" alt="大四喜對局" width="260" /> |

| 大四喜達成・雀幣獎勵 | 好友四人房（Android 實機模擬器・2 真人＋2 AI） |
| --- | --- |
| <img src="../docs/android/result-big-four.png" alt="大四喜結算" width="260" /> | <img src="../docs/android/game-online.png" alt="好友四人房對局" width="260" /> |

所有截圖來自 Android 14 x86_64 模擬器（1080×2400，420 dpi，APK 實際安裝）。

## 音響與語音清單

- **BGM**：沿用本專案原創 Web Audio 排程器（`src/audio.js`），兩首曲目即時合成、可循環；Android WebView 第一次觸控解鎖。設定／大廳可開關、切換曲目、調音量（BGM、音效、語音獨立）。
- **SFX**：點擊、選牌、摸牌、發牌、打牌、碰、槓、吃、胡、流局、加入、輪到、錯誤等。
- **語音**：`android/voice/script.json` 收錄 4 位明星、每位 9 組共 56 句；`android/scripts/gen-voices.py` 以 `edge-tts` 神經語音合成到 `android/web/audio/voice/`，`android/web/src/voiceData.json` 為 manifest；字幕為同一份台詞。
  - 這是 **AI 神經語音合成的預錄對白（真人感配音）**，並非真人演員錄音；全部台詞與角色均為本專案原創。
- 第一次建立／重新生成語音：`python -m pip install edge-tts` → `python android/scripts/gen-voices.py`（需網絡）。語音檔案已提交，正常建置不需重新生成。

## 本機資料與獎勵

- 首次開啟：暱稱「小雀」、10,000 雀幣、0 積分、雀士稱號。
- 每局胡牌獎勵按**你的台數與大牌**計算；明細在結算畫面逐項列出。若為明星／對手胡牌，你本局 +0，不扣本金；流局同樣不變。牌局結算分數為零和，雀幣是另計的模擬獎勵，不會出現負數。
- 每次結算即時寫入 `SharedPreferences`，設定／暱稱即時儲存。已用 Android 14 模擬器驗證：初始 10,000 雀幣，完成大四喜 49 台獎勵 +1,395 → 雀幣 11,395、積分 49 → 強制停止再開 App 後資料仍在（shared_prefs/q_mahjong_save.xml）。
- 純娛樂模擬金錢：不可兌現、不可購買、無現金交易。

## 建置與開發

需求：Node.js 20+（用 24 測試）、JDK 17+（用 JDK 21）、Android SDK platform 35 + build-tools（用 35.0.0）。Android 專案**沒有 Kotlin／AndroidX 相依**，AGP 8.7.3 + Gradle wrapper 8.10.2。

```powershell
npm install
npm run build:android:web
cd android
.\gradlew.bat assembleRelease --console=plain
# 產物：android/app/build/outputs/apk/release/app-release.apk
# 已複製到：dist/android/q-mahjong-android-v1.0.0.apk
```

- `npm run build:android:web`：esbuild 把 `android/web/src/main.js` 打包成 `android/web/app.js`（IIFE，154 KB 未壓）＋ `app.css`，並把根目錄的 Noto 字型子集複製到 `android/web/fonts/`。`android/web/app.js`、`app.css` 已內建在 APK。
- `android/app/build.gradle`：`compileSdk 35`、`targetSdk 34`、`minSdk 24`；把 `android/web` 設為 assets 來源。Java Activity 位於 `android/app/src/main/java/com/starmahjong/q/MainActivity.java`。
- 啟動 `npm run build:android:web` 前如改過新的中文字，請同步更新字型子集（Noto Serif/Sans TC；腳本原先在網頁版建置流程）。若字型缺字，WebView 會自動 fallback 系統字型，不影響功能。
- `android/local.properties` 不進版控；設定 `ANDROID_HOME`（例如 `C:\Android\Sdk`）即可。APK 的 release build type 以 debug keystore 簽署（個人安裝用）。
- 模擬器安裝／重裝：`adb install -r dist/android/q-mahjong-android-v1.0.0.apk`；啟動：`adb shell am start -n com.starmahjong.q/.MainActivity`。Debug build 支援 WebView DevTools（`adb forward`）方便檢查。

### 目錄

```text
android/
├─ web/                    APK assets：index.html、app.js、app.css、img/chars/*.svg、audio/voice/*.mp3、fonts/、src/
│  └─ src/                  main.js（控制器）、templates.js（畫面模板）、styles.css、localMatch.js、onlineClient.js、voice.js、rewards.js、store.js、voiceData.json
├─ voice/script.json       56 句台詞與神經語音設定
├─ scripts/gen-voices.py   edge-tts 語音生成
├─ app/src/main/
│  ├─ AndroidManifest.xml
│  ├─ java/com/starmahjong/q/MainActivity.java
│  └─ res/                 mipmap 圖示、theme、strings、colors
├─ app/build.gradle, build.gradle, settings.gradle, gradle.properties, gradlew(.bat), gradle/wrapper/
└─ README.md               本文件
```

### 原生橋接（window.QAndroid）

`MainActivity.QBridge` 以 `@JavascriptInterface` 提供：

| 方法 | 用途 |
| --- | --- |
| `loadSave(): string\|null` | 從 SharedPreferences 讀存檔 JSON |
| `saveGame(json)` | 寫入本機存檔（apply） |
| `vibrate(ms)` | 短震動（選牌 8ms、胡牌 40ms；超過 80ms 會截斷） |
| `copyText(text)` | 複製房號到 Android 剪貼簿 |
| `finishApp()` | 首頁再按 Android 返回鍵時結束 App |
| `platform()` | 回傳 `android` |

網頁端 `android/web/src/store.js` 會偵測 `window.QAndroid`，沒有時 fallback 到 `localStorage`（方便瀏覽器測試）；`window.__androidBack` 由 JS 處理返回鍵（先關彈窗 → 牌桌確認離開 → 房間離開 → 首頁結束）。

### 音訊 / 網絡注意

- Manifest 有 `INTERNET`、`VIBRATE`；`usesCleartextTraffic="true"` 讓好友房連到區網 `http://…:8080` 及 `ws://…`。`WebSettings.setMediaPlaybackRequiresUserGesture(false)` 與 DOM storage 已開啟。
- 第一次點擊「開始摸牌」解鎖 Web Audio；Android 沒有音訊權限需求。若用 `-no-audio` 的模擬器，語音／BGM 輸出會被模擬器靜音，但程式仍會播與顯示字幕（真機有聲）。
- 離線模式完全不需要網絡（assets 內的 file:// 頁面）；好友房需可達的雀館伺服器。伺服器 `server.mjs` 對 Android WebView（Origin: null）加了 `Access-Control-Allow-Origin: *`、`OPTIONS` 預檢與 `POST /api/guest` 免註冊雀士端點（隨機 `q_…` 訪客帳號）。

## 測試與驗證

```powershell
npm test             # Node 單元 + 伺服器整合：38 passed（含 Android 獎勵／本機牌局 logic 與 guest/CORS 房 API）
npm run test:e2e     # 原網頁版 Playwright E2E：6/6
npm run test:android # 本 Android Q版介面 Playwright E2E：4/4（390×844 + ?fast=1）
```

- `tests/android-logic.test.mjs`（6 tests）：獎勵公式與本機存檔 profile 更新、簡易大四喜自動完成、經典全行程、nextHand、友善錯誤。
- `tests/android-e2e.mjs`（4 劇本）：開場／大廳／BGM／語音／設定與 localStorage；大牌心願大四喜完整自摸 +1,395 雀幣與重新載入存檔；經典四人檯完整一局；好友四人房 2 真人 + 2 AI 建房、加入、補位、開局、同步出牌。
- 實機（模擬器）手動驗證：Android 14 API 34 x86_64（1080×2400 / 420 dpi）以 `adb install -r` 安裝 **release APK**；首頁→大廳→大牌心願→大四喜；真實 adb 觸控按「提示」選四萬；完成 49 台自摸獎勵 +1,395；`SharedPreferences` 寫入並在 `am force-stop` 重開後保留 11,395 雀幣／49 積分；於 Android WebView 連 `http://10.0.2.2:8081` 建四人房、補 3 AI、開局；另以 root `server.mjs` 的 `publicDir=android/web` 測 2 真人加入。
- 已檢查 APK（見 `dist/android/…apk`，2,762,420 bytes；版本 1.0.0 / versionCode 1；minSdk 24 / targetSdk 34；adb 返回鍵在首頁可正確結束 App）。

## 已知限制

- 只有直向手機版面；平版／桌機會保持最大 480px 寬的中央欄。
- 好友房是「房間伺服器 + WebSocket」同步的四人即時對戰，不是純 P2P 無伺服器；同區網／模擬器可玩，外網需自行處理連接埠或 TLS 反向代理。
- 目前只有東風圈（一局一圈），不設花牌、搶槓、一炮多響；經典／好友房由本專案休閒規則引擎處理。
- 好友房沒有文字聊天；語音為本地預錄神經語音對白（不是即時語音聊天或真人錄音）。
- Android 版本不連動網頁版的註冊帳號與排行榜：單機資料全部在手機；好友房的訪客身分是伺服器臨時 `q_…` 帳號，房間資料在記憶體，重啟伺服器後消失。
- Release APK 用 debug key 簽署，個人 sideload 用；不適合直接上架 Google Play（需正式 keystore、AAB、Play Console 等）。
- 未提供 iOS 版本；APK 未上載到任何商店。
