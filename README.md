# 備考追蹤

手機版考研進度追蹤網頁，整合 Gemini AI 教練。

## 功能

- 首頁 D-day 倒數 + 四科進度壓力表
- 章節看 → 讀 → 熟 三階段勾選
- 小目標截止日設定 + 落後分析
- Gemini AI 教練（長回覆自動接續、完整分析、對話）
- 本地教練 v2（今日任務、單科診斷、時間配置、七日策略）
- 讀書計畫生成 + `.ics` 匯入手機行事曆
- 線性代數 43 節手機版考研筆記（先決條件、性質、步驟、比較與圖示）
- 工程數學 9 章手機版重點（ODE、Laplace、特殊函數、Fourier、PDE）
- 電子學 16 章手機版重點，含由原筆記裁切的彩色電路圖

## 線上使用

部署後開啟 GitHub Pages 網址即可。

## Gemini API 設定

1. 到 [Google AI Studio](https://aistudio.google.com/apikey) 取得 API Key
2. 開啟 app → **小目標** 分頁 → 貼上 Key → 儲存
3. Key 只存在本機瀏覽器，不會上傳到 GitHub

## 本機開啟

直接用瀏覽器開 `index.html`，或：

```bash
npx serve .
```

## 資料儲存

所有進度存在瀏覽器 `localStorage`，換裝置需重新設定。
