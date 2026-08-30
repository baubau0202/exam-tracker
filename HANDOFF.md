# 備考追蹤 App — 交接文件

> 給接續開發者使用。最後更新：2026-08-24

---

## 1. 專案概述

**目標**：手機優先的考研（電機控制所）進度追蹤 PWA，四科備考、三階段進度、AI 教練、行事曆匯出。

**使用者**：baubau0202  
**GitHub**：https://github.com/baubau0202/exam-tracker  
**線上網址**：https://baubau0202.github.io/exam-tracker/  
**本機路徑**：`C:\Users\user\Projects\exam-tracker`

**技術棧**：純靜態 — 單一 `index.html`（HTML + CSS + JS），無 build 工具、無框架。  
**資料**：`localStorage`（進度、目標、API Key 全在瀏覽器本機）

---

## 2. 原始需求（使用者 spec）

| 模組 | 需求 |
|------|------|
| 首頁 | 深色底淺字、D-XXX 倒數、四科進度條（壓力感） |
| 章節 | 科目 Tab、看→讀→熟 三層勾選、可新增/刪除章節、不要重要度/備註 |
| 小目標 | 每科三截止日（看完/讀完/熟透）、AI 分析是否落後、每天幾章 + 四科整體分析 |
| AI 教練 | 開 app 自動提醒、完整分析按鈕、可對話 |
| 行事曆 | AI 排計畫後產生 `.ics` 一鍵匯入手機行事曆 |

**雛型參考**：`C:\Users\user\Downloads\exam_app_v3_collapsible_goals.html`

---

## 3. 檔案結構

```
exam-tracker/
├── index.html              # 主程式（全部邏輯在這）
├── README.md               # 簡短使用說明
├── HANDOFF.md              # 本文件
├── .gitignore
└── .github/workflows/
    └── pages.yml           # GitHub Pages 自動部署
```

---

## 4. 已完成功能

### 4.1 首頁（`view-home`）
- 考試日倒數 D-XXX（預設 2027-02-01）
- 四科進度條 + 百分比
- 「各科進度壓力表」：已完成/還差多少階段
- AI 教練快報 + 跳轉完整分析

### 4.2 章節（`view-chapters`）
- 四科 Tab：電子學、工程數學、線性代數、自動控制
- 每章三按鈕：看(1) / 讀(2) / 熟(3)，點同級可取消
- 圓環進度 + 章節列表
- 新增章節（input + 按鈕）
- 刪除章節（× 按鈕，會重排 prog index）

### 4.3 小目標（`view-goals`）
- **Gemini API Key** 設定（password input，存 `localStorage['gemini-api-key']`）
- **AI 模型選擇**：gemini-2.5-flash / gemini-3.1-flash-lite / gemini-1.5-flash
- 考試日期 date picker
- 每科三截止日（點擊 gphase 用 prompt 修改）
- 落後狀態顯示（剩 X 天 / 超 X 天 / 完成）

### 4.4 AI 教練（`view-coach`）
- 完整進度分析（Gemini 或本地教練 v2 fallback）
- 聊天介面 + 快捷問題按鈕
- 對話歷史最多保留最近 16 則，送出時取最近 10 則
- Gemini 一般輸出上限 4096 tokens，完整分析 6144 tokens
- 解析所有 response parts；`finishReason=MAX_TOKENS` 時最多自動接續 2 次
- 2.5 系列預設 thinking budget 512，避免思考 token 吃掉正文
- 60 秒逾時、回覆期間鎖定輸入，避免重複請求

### 4.5 行事曆（`view-calendar`）
- 優先由 Gemini 產生 JSON 讀書計畫，失敗時自動切換本地演算法
- 本地演算法依截止日均分未完成章節；逾期目標使用 7 天恢復週期
- 計畫預覽（前 30 天）
- 下載 `.ics` 檔（VEVENT 全日事件）

### 4.6 開 app 行為
- 每日首次開啟彈出 Modal（AI 教練提醒），`sessionStorage['exam-modal-shown']`
- 有 Gemini Key 時 Modal 用 AI 分析，否則本地分析

### 4.7 內建考研筆記
- `notes-l.js` 已於 2026-08-24 再次全面重編：依第 2～4 本掃描筆記第 10～17 章，整併為 33 個手機觀念模組
- `assets/linear/` 新增 11 張 SVG：子空間、span、基底座標、四大基本空間、直和、核與像、特徵空間、Jordan 鏈、投影、SVD、相圖
- `index.html` 具舊版 43 節 → 新版 33 模組的保守進度遷移（合併章節採最低完成度）
- `notes-m.js` 已於 2026-08-24 依三本掃描筆記重寫，完整對應工數 9 章
- `notes-e.js` 已於 2026-08-27 將電子學 16 大章重編為 57 個「1-1、1-2…」手機細章
- `index.html` 具舊版電子學 16 大章 → 新版 57 細章的進度遷移（每個舊章階段帶到對應細章）
- `assets/electronics/` 收錄 16 張 PDF 電路圖與 1 張 MOSFET 四類型總整理圖
- 內建筆記已改為科目通用的 `NOTES_DATA[科目][章節]`，並以唯讀預覽呈現
- 每節採手機閱讀格式：先決條件、核心性質、計算步驟、比較／圖示、常見陷阱、考前速記
- 使用 Markdown 表格與 KaTeX，不需額外圖表套件
- 筆記預覽會先保護 `$...$`、`$$...$$`、`\(...\)`、`\[...\]` 再交給 Markdown，避免底線與反斜線被吃掉後造成 KaTeX 公式損壞
- Service Worker cache 已提升為 `exam-tracker-v13`

---

## 5. 資料結構

### localStorage keys
| Key | 內容 |
|-----|------|
| `exam-tracker` | `{ subjects, goals, prog, examDate }` |
| `gemini-api-key` | Gemini API Key 字串 |
| `gemini-model` | 模型名稱，預設 `gemini-2.5-flash` |

### 科目 key
- `e` 電子學（16章）、`m` 工程數學（9章）、`l` 線性代數（5章）、`c` 自動控制（16章）

### 進度 prog 結構
```js
prog[subjectKey][chapterIndex] = { s: bool, r: bool, m: bool }
// s=看, r=讀, m=熟
```

### 小目標 goals 結構
```js
goals[subjectKey] = [
  { p: '看完', d: '2026-07-15' },
  { p: '讀完', d: '2026-08-01' },
  { p: '熟透', d: '2026-11-01' }
]
```

---

## 6. Gemini 整合細節

### API
- Endpoint：`https://generativelanguage.googleapis.com/v1beta/models/{model}:generateContent?key=...`
- 從瀏覽器直接 fetch（無後端 proxy）
- System prompt + `buildContext()` 注入即時進度

### 模型策略
```js
GEMINI_MODELS = ['gemini-2.5-flash', 'gemini-3.7-flash', 'gemini-3.6-flash', 'gemini-2.5-flash-lite', 'gemini-3.5-flash-lite']
DEPRECATED_MODELS = ['gemini-1.5-flash', 'gemini-2.0-flash', 'gemini-2.0-flash-lite', 'gemini-3.1-flash-lite']
```
- `callGemini()` 會依序嘗試使用者選的模型 → fallback 其他模型
- 配額/404/逾時錯誤時 fallback 到 **本地教練 v2**

### 已知問題（使用者回報過）
- `gemini-2.0-flash` quota limit: 0 → 已改預設 2.5-flash
- 免費 tier 每日約 1500 RPD，開 app + 對話會消耗；用完需等隔天或只用本地分析

---

## 7. 本地教練 v2（無 AI 時仍可用）

- `analyzeAll()`：算每科每階段剩餘章節、天數、每天幾章、緊迫度排序
- `fullAnalysisText()`：四科整體報告
- `chatReply(q)`：意圖路由（今日任務、七日策略、可用時數、單科診斷、落後、動力與複習法）
- `getLocalTodayTasks()`：依緊迫度與章節下一階段產生今日任務，單科最多兩項
- `localSubjectReport()` / `localTimePlan()` / `localWeekPlan()`：動態離線建議
- 逾期目標改用 7 天恢復週期，不再把所有欠量塞進一天
- `generatePlan()`：AI 排程入口；`generatePlanLocal()` 為離線 fallback

---

## 8. UI / 設計

- 深色主題：`--bg:#1A1816`, `--tx:#F0EDE6`
- 四科色：電子 `#993C1D`、工數 `#185FA5`、線代 `#3B6D11`、自控 `#534AB7`
- 底部五 Tab：首頁 / 章節 / 小目標 / AI教練 / 行事曆
- max-width 430px，適合手機 + 加入主畫面

---

## 9. 部署狀態

### GitHub
- Repo：`baubau0202/exam-tracker`
- Branch：`main`
- Remote：`https://github.com/baubau0202/exam-tracker.git`

### GitHub Pages
- Workflow：`.github/workflows/pages.yml`
- `configure-pages@v5` 含 `enablement: true`（解決初次 Pages 未啟用錯誤）
- push 到 main 自動部署

### 使用者已完成的操作
1. 安裝 Git for Windows
2. `git init` → commit → push 成功
3. Settings → Pages → Source 設為 GitHub Actions
4. 曾遇 Actions 失敗（Pages 未啟用），已透過 workflow fix 解決

---

## 10. 尚未完成 / 可改進項目

### 功能缺口
- [ ] **行事曆排程仍為本地演算法**，需求提到「AI 排好讀書計畫」— 可改為 Gemini 生成後再產 ICS
- [ ] 小目標截止日編輯用 `prompt()`，體驗差 — 可改 inline date picker
- [ ] 無跨裝置同步（純 localStorage）
- [ ] 無 PWA manifest / service worker（僅 meta theme-color）
- [ ] 章節/目標/考試日無「設定頁」集中管理

### 技術債
- [ ] 全部邏輯在單一 900+ 行 HTML，難維護 — 可拆 JS/CSS
- [ ] Gemini API Key 在前端，公開 repo 無洩漏風險（本機存），但無 proxy 無法隱藏用量
- [ ] `refreshGeminiBriefs()` 與 `showModal()` 可能重複打 API
- [ ] 最新 gemini 模型 fix **可能尚未 push** 到 GitHub（使用者需確認）

### 使用者可能還需要
- [ ] 確認 https://baubau0202.github.io/exam-tracker/ 上是否為最新版
- [ ] push 含 gemini-2.5-flash 的 commit
- [ ] 測試 Gemini 配額用盡時 fallback 體驗

---

## 11. 開發指令

```powershell
cd C:\Users\user\Projects\exam-tracker

# 本機預覽
start index.html
# 或 npx serve .

# 更新部署
git add -A
git commit -m "描述"
git push
```

---

## 12. 重要函數索引（index.html）

| 函數 | 用途 |
|------|------|
| `load()` / `save()` | 讀寫 localStorage |
| `getLvl()` / `setLvl()` | 章節三階段 |
| `getSt()` / `overall()` | 統計 |
| `analyzeAll()` | 本地落後分析 |
| `buildContext()` | 組 Gemini 上下文 |
| `callGemini()` / `callGeminiOnce()` | Gemini API |
| `doFullAnalysis()` | 完整分析 |
| `replyChat()` / `chatReply()` | 對話 |
| `generatePlan()` / `buildICS()` | 行事曆 |
| `showModal()` | 開 app 提醒 |
| `render()` | 全頁重繪 |

---

## 13. 交接給 antigravity 的建議優先順序

1. **確認 GitHub 已 push 最新版**（gemini-2.5-flash fix）
2. **行事曆改 AI 排程**（若使用者仍要）
3. **改善小目標日期編輯 UX**
4. **減少 Gemini API 呼叫**（合併開 app 提醒與快報）
5. **可選**：PWA manifest、資料 export/import JSON

---

## 14. 聯絡上下文

- 使用者 GitHub：`baubau0202`
- 考試目標：電機控制所
- 四科預設章節已 hardcode 在 `DEFAULT.subjects`
- 使用者曾不熟悉 PowerShell / Git，需給明確步驟
