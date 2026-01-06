# 念經打怪 App - Chanting Quest

## 專案概述

這是一款將傳統念經修行轉化為遊戲化體驗的放置類 RPG / 點擊遊戲 (Clicker Game)。
核心機制：**念經 = 攻擊 → 擊敗怪物 → 獲得經驗 → 升級成長**

## 專案結構

```
game_1/
├── docs/                    # 文件區
│   ├── README.md            # 文件總索引
│   ├── prd/                 # 產品需求文件
│   │   └── 2025-01-02-prd-v2.md
│   └── ux/                  # UI/UX 設計文件
│       ├── README.md        # UX 文件索引
│       ├── ia/              # 資訊架構
│       ├── flow/            # 用戶流程圖
│       ├── wireframe/       # 線框圖
│       └── spec/            # 設計規格
├── prototype/               # HTML 原型
│   └── index.html           # 可互動原型
└── src/                     # 程式碼（未來開發）
```

## 關鍵文件位置

| 用途 | 路徑 |
|------|------|
| PRD | `docs/prd/2025-01-02-prd-v2.md` |
| 設計系統 | `docs/ux/spec/2025-01-02-design-system.md` |
| 原型預覽 | `prototype/index.html` |

## 技術棧

- **框架**: React Native (Expo)
- **狀態管理**: Zustand
- **本地儲存**: AsyncStorage
- **動畫**: react-native-reanimated
- **後端**: Firebase / Supabase (Phase 2+)

## 目前進度

- ✅ PRD v2.0 完成
- ✅ UI/UX 全套設計文件
- ✅ HTML 可互動原型
- ⏳ 開發尚未開始

## 注意事項

1. 所有文件使用繁體中文
2. 文件命名格式: `{YYYY-MM-DD}-{文件類型}.md`
3. 設計原則: 禪意簡約、即時回饋、單手操作
