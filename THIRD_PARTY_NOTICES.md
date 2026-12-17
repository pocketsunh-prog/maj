# 第三方元件與素材說明

《明星三缺一 · 3D 麻雀》的遊戲規則引擎、AI、UI、3D 場景、牌面、角色插畫、配樂與音效皆為本專案原創；沒有使用任何真實名人的姓名、肖像、錄音或既有遊戲的素材。

## 執行期套件

| 元件 | 用途 | 授權 |
| --- | --- | --- |
| [Three.js](https://threejs.org/) | WebGL 3D 渲染 | MIT |
| [ws](https://github.com/websockets/ws) | Node.js WebSocket 伺服器 | MIT |
| [esbuild](https://esbuild.github.io/) | 前端打包（建置工具） | MIT |

## 字型

- **Noto Serif TC**、**Noto Sans TC** — Google / Adobe，SIL Open Font License 1.1。
- 專案僅內嵌介面所需的字元子集（`public/fonts/*.woff2`），由 Windows 內建的 Noto TC 可變字型以 `fontTools` 子集化產生；未修改字型本身。
- 若子集未包含某個動態字元（例如玩家自訂暱稱），瀏覽器會自動退回系統的明體／黑體。

## 開發與測試

- [playwright-core](https://playwright.dev/) — Apache-2.0，僅用於瀏覽器端對端測試。
- Node.js 內建模組（`node:http`、`node:crypto`、`node:test` 等）。

## 素材產生方式

- 34 種麻將牌面與玉綠色牌背：`src/tilefaces.js` 以 Canvas 2D 即時繪製。
- 牌桌絨布、地毯、羅盤徽章、木紋、光暈與麻將牌模型：`src/textures.js`、`src/scene.js` 以程式與 Canvas 產生。
- 明星牌手頭像：`src/avatars.js` 手寫 SVG 插畫。
- 背景音樂（《夜上海 · 雀躍》《月下玉盤》）與全部音效：`src/audio.js` 以 Web Audio API 即時合成，無外部音檔。
- 圖示：`src/templates.js` 內嵌的原創線性 SVG。
