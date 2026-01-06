# 念經打怪 App - Chanting Quest
## 專案文件索引

---

## 📁 文件結構

```
docs/
├── README.md                 ← 本文件（總索引）
├── prd/                      # 產品需求文件
│   └── 2025-01-02-prd-v2.md  # PRD v2.0
└── ux/                       # UI/UX 設計文件
    ├── README.md             # UX 文件索引
    ├── ia/                   # 資訊架構
    ├── flow/                 # 用戶流程
    ├── wireframe/            # 線框圖
    └── spec/                 # 設計規格
```

---

## 📋 產品需求文件 (PRD)

| 文件 | 版本 | 說明 |
|------|------|------|
| [PRD v2.0](./prd/2025-01-02-prd-v2.md) | 2.0 | 完整產品需求文件 |
| [經典引導念誦](./prd/2025-01-02-classic-chanting-feature.md) | 1.0 | 節奏遊戲式念誦功能 |

### PRD 內容涵蓋

- 產品願景與定位
- 目標用戶分析 (3 個 Persona)
- 市場分析 (競品、SWOT)
- 功能規格 (Phase 1-4)
  - 核心戰鬥系統
  - 數值平衡設計
  - 每日任務 / 連續登入
  - 離線掛機系統
  - 社交系統
  - 週期性活動
- 技術架構
- 商業模式
- 開發路線圖 (12 週)
- 風險評估
- 成功指標 (KPIs)

---

## 🎨 UI/UX 設計文件

詳見 [UI/UX 文件索引](./ux/README.md)

| 類型 | 文件 | 說明 |
|------|------|------|
| 📐 資訊架構 | [information-architecture.md](./ux/ia/2025-01-02-information-architecture.md) | 網站地圖、導航結構 |
| 🔄 用戶流程 | [user-flows.md](./ux/flow/2025-01-02-user-flows.md) | 12 個核心流程圖 |
| 🔄 經典念誦流程 | [classic-chanting-flows.md](./ux/flow/2025-01-02-classic-chanting-flows.md) | 節奏遊戲 7 個流程圖 |
| 📱 線框圖 | [wireframes.md](./ux/wireframe/2025-01-02-wireframes.md) | 13 個頁面線框圖 |
| 📱 經典念誦線框圖 | [classic-chanting-wireframes.md](./ux/wireframe/2025-01-02-classic-chanting-wireframes.md) | 節奏遊戲 10 個畫面 |
| 🎨 設計系統 | [design-system.md](./ux/spec/2025-01-02-design-system.md) | 色彩、字型、元件 |
| ⚠️ 狀態規格 | [page-states.md](./ux/spec/2025-01-02-page-states.md) | 載入、錯誤、空白狀態 |
| 🔊 音效設計 | [sound-design.md](./ux/spec/2025-01-02-sound-design.md) | 音效、背景音樂、震動 |
| 🔘 按鈕樣式 | [chant-button-styles.md](./ux/spec/2025-01-02-chant-button-styles.md) | 8 種念經按鈕樣式 |

---

## 🖥️ 原型預覽

| 類型 | 路徑 | 說明 |
|------|------|------|
| HTML 原型 | [prototype/index.html](../prototype/index.html) | 主遊戲可互動原型 |
| 經典修煉原型 | [prototype/classic-chanting.html](../prototype/classic-chanting.html) | 節奏遊戲原型 (NEW) |

### 原型功能

**主遊戲原型：**
- ✅ 戰鬥主畫面
- ✅ 8 種念經按鈕樣式（可切換）
- ✅ 傷害數字動畫
- ✅ 升級系統
- ✅ 商店 / 背包 / 成就頁面
- ✅ Tab 導航

**經典修煉原型：**
- ✅ 經典選擇頁（4 部經典）
- ✅ 難度選擇（簡單/普通/困難）
- ✅ 節奏遊戲核心玩法
- ✅ Perfect/Good/Miss 判定
- ✅ Combo 連擊系統
- ✅ 結算與評價（S/A/B/C/D）
- ✅ 分享卡片

---

## 📅 文件更新記錄

| 日期 | 更新內容 |
|------|----------|
| 2025-01-02 | 初版 PRD、UI/UX 全套文件、HTML 原型 |
| 2025-01-02 | PRD v2.0 更新（留存機制、社交系統、離線掛機） |
| 2025-01-02 | 新增音效設計、念經按鈕樣式規格 |
| 2025-01-02 | 原型 UI 質感優化 |
| 2025-01-02 | 文件結構重整 |
| 2025-01-02 | 新增「經典引導念誦」功能規格（節奏遊戲 + AI 音檔） |
| 2025-01-02 | 新增經典引導念誦 UX 雛形：7 個流程圖 + 10 個線框圖 |
| 2025-01-02 | 新增經典修煉 HTML 原型（節奏遊戲可互動版本） |

---

## 🚀 下一步

- [ ] 與開發團隊 Review PRD
- [ ] 確認技術可行性
- [ ] 產出高保真 UI 設計稿 (Figma)
- [ ] 製作可互動原型
- [ ] 進行用戶測試

---

*文件版本: 1.1*
*更新日期: 2025-01-02*
