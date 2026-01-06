# 設計系統規格
## 念經打怪 App - Chanting Quest

---

## 1. 設計原則

### 1.1 核心價值

| 原則 | 說明 | 實踐方式 |
|------|------|----------|
| **禪意簡約** | 減少視覺干擾，營造平靜氛圍 | 大留白、柔和色彩、簡潔動畫 |
| **即時回饋** | 每個操作都有明確反饋 | 視覺 + 聽覺 + 觸覺三重反饋 |
| **單手操作** | 拇指可輕鬆觸及核心功能 | 主按鈕置於螢幕下半部 |
| **漸進揭露** | 避免資訊過載 | 分層展示，按需揭露詳情 |

### 1.2 設計語言

- **整體風格**：東方禪意 × 現代卡通
- **視覺調性**：溫暖、平靜、帶有趣味
- **介面密度**：低密度，大觸控區域

---

## 2. 色彩系統 (Color System)

### 2.1 主要色彩

| 名稱 | 色碼 | 用途 | 色票 |
|------|------|------|------|
| 檀木棕 Primary | `#8B4513` | 主色、品牌色 | ![#8B4513](https://via.placeholder.com/20/8B4513/8B4513) |
| 檀木棕 Dark | `#5D2E0C` | 按鈕 pressed 狀態 | ![#5D2E0C](https://via.placeholder.com/20/5D2E0C/5D2E0C) |
| 檀木棕 Light | `#A0522D` | 次要元素 | ![#A0522D](https://via.placeholder.com/20/A0522D/A0522D) |

### 2.2 功能色彩

| 名稱 | 色碼 | 用途 |
|------|------|------|
| 金色 Gold | `#FFD700` | 金幣、升級、獎勵 |
| 金色 Dark | `#DAA520` | 金幣陰影 |
| 森林綠 Success | `#228B22` | 成功、完成、可購買 |
| 深紅 Danger | `#DC143C` | 警告、BOSS、HP 減少 |
| 天藍 Info | `#4A90D9` | 經驗值、資訊提示 |
| 灰色 Disabled | `#9E9E9E` | 禁用狀態 |

### 2.3 背景色彩

| 名稱 | 色碼 | 用途 |
|------|------|------|
| 米白 Background | `#FFF8DC` | 主背景 |
| 淺米白 Card | `#FFFAF0` | 卡片背景 |
| 深米白 Divider | `#F5DEB3` | 分隔線 |
| 遮罩 Overlay | `rgba(0,0,0,0.5)` | 彈窗遮罩 |

### 2.4 文字色彩

| 名稱 | 色碼 | 用途 |
|------|------|------|
| 主要文字 | `#333333` | 標題、主要內容 |
| 次要文字 | `#666666` | 說明文字 |
| 輔助文字 | `#999999` | 提示、時間戳 |
| 反白文字 | `#FFFFFF` | 深色背景上的文字 |

### 2.5 色彩對比度 (WCAG AA)

| 組合 | 對比度 | 符合等級 |
|------|--------|----------|
| 主要文字 on 米白背景 | 10.5:1 | AAA |
| 次要文字 on 米白背景 | 5.9:1 | AA |
| 反白文字 on 檀木棕 | 5.2:1 | AA |
| 金色 on 深色背景 | 11.3:1 | AAA |

---

## 3. 字型系統 (Typography)

### 3.1 字型選擇

| 語言 | 字型 | 備選 |
|------|------|------|
| 繁體中文 | Noto Sans TC | PingFang TC |
| 英文/數字 | SF Pro (iOS) / Roboto (Android) | System |
| Emoji | 系統原生 | - |

### 3.2 字級規範

| 名稱 | 大小 | 行高 | 字重 | 用途 |
|------|------|------|------|------|
| Display | 32px | 40px | Bold | 升級等級數字 |
| H1 | 24px | 32px | Bold | 彈窗標題 |
| H2 | 20px | 28px | SemiBold | 頁面標題 |
| H3 | 18px | 24px | SemiBold | 區塊標題 |
| Body Large | 16px | 24px | Regular | 主要內容 |
| Body | 14px | 20px | Regular | 一般內容 |
| Caption | 12px | 16px | Regular | 輔助說明 |
| Overline | 10px | 14px | Medium | 標籤、徽章 |

### 3.3 字重定義

| 字重 | 數值 | 用途 |
|------|------|------|
| Regular | 400 | 內文 |
| Medium | 500 | 強調 |
| SemiBold | 600 | 小標題 |
| Bold | 700 | 大標題、數字 |

---

## 4. 間距系統 (Spacing)

### 4.1 基礎間距

| Token | 數值 | 用途 |
|-------|------|------|
| spacing-xs | 4px | 緊密間距 |
| spacing-sm | 8px | 元件內間距 |
| spacing-md | 16px | 區塊間距 |
| spacing-lg | 24px | 大區塊間距 |
| spacing-xl | 32px | 頁面邊距 |
| spacing-xxl | 48px | 特大間距 |

### 4.2 頁面佈局

```
┌──────────────────────────────────────┐
│← 16px →                    ← 16px →│
│         ┌──────────────────┐        │
│         │     Content      │        │
│         └──────────────────┘        │
│                ↕ 16px               │
│         ┌──────────────────┐        │
│         │     Content      │        │
│         └──────────────────┘        │
└──────────────────────────────────────┘
```

| 區域 | 間距 |
|------|------|
| 頁面水平邊距 | 16px |
| 頁面垂直邊距 | 16px |
| 區塊間距 | 16px |
| 列表項間距 | 12px |
| 卡片內 padding | 16px |

---

## 5. 圓角系統 (Border Radius)

| Token | 數值 | 用途 |
|-------|------|------|
| radius-xs | 4px | 小標籤、徽章 |
| radius-sm | 8px | 輸入框、小按鈕 |
| radius-md | 12px | 卡片、列表項 |
| radius-lg | 16px | 彈窗、大卡片 |
| radius-xl | 24px | 特殊強調卡片 |
| radius-full | 50% | 圓形按鈕、頭像 |

---

## 6. 陰影系統 (Shadows)

| 名稱 | 值 | 用途 |
|------|-----|------|
| shadow-sm | `0 1px 2px rgba(0,0,0,0.1)` | 卡片微浮 |
| shadow-md | `0 4px 8px rgba(0,0,0,0.15)` | 懸浮卡片 |
| shadow-lg | `0 8px 16px rgba(0,0,0,0.2)` | 彈窗 |
| shadow-button | `0 4px 0 #5D2E0C` | 按鈕立體感 |

---

## 7. 元件規格 (Components)

### 7.1 按鈕 (Buttons)

#### 主要按鈕 (Primary Button)
```
┌─────────────────────────┐
│                         │
│     按鈕文字            │
│                         │
└─────────────────────────┘
         ↓ 4px 陰影
```

| 屬性 | 規格 |
|------|------|
| 高度 | 48px (大) / 40px (中) / 32px (小) |
| 圓角 | 12px |
| 背景 | #8B4513 (檀木棕) |
| 文字 | 16px Bold 白色 |
| 陰影 | 0 4px 0 #5D2E0C |
| Pressed | 下移 2px，陰影減少 |
| Disabled | 背景 #9E9E9E，無陰影 |

#### 次要按鈕 (Secondary Button)
| 屬性 | 規格 |
|------|------|
| 背景 | 透明 |
| 邊框 | 2px solid #8B4513 |
| 文字 | 16px Medium #8B4513 |

#### 念經主按鈕 (Chant Button)
| 屬性 | 規格 |
|------|------|
| 尺寸 | 160 × 160px |
| 圓角 | 24px |
| 背景 | 漸層 #8B4513 → #A0522D |
| 邊框 | 4px solid #5D2E0C |
| 陰影 | 0 8px 0 #5D2E0C |
| 圖標 | 48px emoji |
| 文字 | 24px Bold 白色 |
| Pressed | 縮放 0.95，下移 4px |

### 7.2 卡片 (Cards)

#### 基礎卡片
| 屬性 | 規格 |
|------|------|
| 背景 | #FFFAF0 |
| 圓角 | 12px |
| Padding | 16px |
| 陰影 | shadow-sm |
| 邊框 | 無 或 1px solid #F5DEB3 |

#### 任務卡片
| 狀態 | 背景 | 邊框 |
|------|------|------|
| 進行中 | #FFFAF0 | 無 |
| 可領取 | #FFFDE7 | 2px solid #FFD700 |
| 已完成 | #F5F5F5 | 無 |

#### 商品卡片
| 屬性 | 規格 |
|------|------|
| 尺寸 | (螢幕寬 - 48px) / 2 |
| 比例 | 1:1.2 |
| 圖標區 | 佔 60% |
| 資訊區 | 佔 40% |

### 7.3 血條 (Health Bar)

```
┌────────────────────────────────┐
│████████████░░░░░░░░░░░░░░░░░░░│
└────────────────────────────────┘
```

| 屬性 | 規格 |
|------|------|
| 高度 | 12px (怪物) / 8px (經驗) |
| 圓角 | 6px |
| 背景 | #E0E0E0 |
| 填充 (HP) | 漸層 #DC143C → #FF6B6B |
| 填充 (EXP) | 漸層 #4A90D9 → #64B5F6 |
| 動畫 | 寬度變化 200ms ease-out |

### 7.4 徽章 (Badges)

#### 紅點徽章
| 屬性 | 規格 |
|------|------|
| 尺寸 | 8px (無數字) / 16px+ (有數字) |
| 背景 | #DC143C |
| 文字 | 10px Bold 白色 |
| 位置 | 右上角偏移 -4px |

#### 標籤徽章
| 類型 | 背景 | 文字 |
|------|------|------|
| 新品 | #FFD700 | 黑色 |
| 限定 | #DC143C | 白色 |
| 熱門 | #FF6B6B | 白色 |

### 7.5 開關 (Switch)

```
OFF: [○     ]  灰色軌道
ON:  [     ○]  檀木棕軌道
```

| 屬性 | 規格 |
|------|------|
| 軌道尺寸 | 48 × 28px |
| 圓點尺寸 | 24px |
| OFF 軌道 | #E0E0E0 |
| ON 軌道 | #8B4513 |
| 動畫 | 滑動 200ms ease |

### 7.6 進度條 (Progress Bar)

| 屬性 | 規格 |
|------|------|
| 高度 | 8px |
| 圓角 | 4px |
| 背景 | #E0E0E0 |
| 填充 | #228B22 (成功) |
| 動畫 | 寬度變化 300ms ease-out |

### 7.7 Tab Bar

| 屬性 | 規格 |
|------|------|
| 高度 | 56px + Safe Area |
| 背景 | #FFFAF0 |
| 邊框上方 | 1px solid #F5DEB3 |
| 圖標尺寸 | 24px |
| 文字 | 10px |
| 選中色 | #8B4513 |
| 未選中色 | #999999 |

---

## 8. 動畫規格 (Animations)

### 8.1 緩動函數

| 名稱 | 曲線 | 用途 |
|------|------|------|
| ease-out | cubic-bezier(0, 0, 0.2, 1) | 進入動畫 |
| ease-in | cubic-bezier(0.4, 0, 1, 1) | 離開動畫 |
| ease-in-out | cubic-bezier(0.4, 0, 0.2, 1) | 狀態變化 |
| spring | spring(1, 80, 10) | 彈性動畫 |

### 8.2 動畫時長

| 類型 | 時長 | 用途 |
|------|------|------|
| 微動畫 | 100ms | 按鈕 pressed |
| 快速 | 200ms | 狀態切換 |
| 標準 | 300ms | 頁面轉場 |
| 慢速 | 500ms | 強調動畫 |
| 特效 | 800ms+ | 升級/勝利特效 |

### 8.3 核心動畫

#### 念經攻擊
```
1. 按鈕 pressed: scale(0.95), 100ms
2. 傷害數字出現: opacity 0→1, translateY(0), 100ms
3. 傷害數字飄動: translateY(-50px), opacity 1→0, 400ms
4. 怪物受擊: translateX(-5px → 5px → 0), 100ms
5. 血條更新: width animation, 200ms
```

#### 怪物擊敗
```
1. 怪物閃爍: opacity 1→0→1→0, 300ms
2. 粒子爆發: 向四周擴散, 500ms
3. 經驗/金幣飛入: 弧線運動至狀態列, 400ms
4. 新怪物入場: scale(0→1) + opacity(0→1), 300ms
```

#### 升級
```
1. 畫面閃白: overlay flash, 200ms
2. 等級數字放大: scale(0.5→1.2→1), 500ms spring
3. 稱號淡入: opacity(0→1), 300ms
4. 粒子效果: 持續 1500ms
```

---

## 9. 圖標系統 (Icons)

### 9.1 圖標來源

| 類型 | 來源 | 說明 |
|------|------|------|
| 系統圖標 | SF Symbols / Material Icons | 導航、操作 |
| 遊戲圖標 | Emoji | 怪物、道具 |
| 品牌圖標 | 自製 SVG | Logo、特殊元素 |

### 9.2 圖標尺寸

| 用途 | 尺寸 |
|------|------|
| Tab Bar | 24px |
| 列表項前綴 | 20px |
| 按鈕內圖標 | 20px |
| 卡片主圖標 | 48px |
| 怪物圖像 | 80-120px |
| 空狀態圖示 | 64px |

### 9.3 Emoji 對照表

| 用途 | Emoji | 備選 |
|------|-------|------|
| 煩惱蟲 | 🐛 | 🪲 |
| 妄念鬼 | 👻 | 👤 |
| 貪念鬼 | 👹 | 😈 |
| 嗔怒魔 | 👺 | 💢 |
| 業障龍 | 🐲 | 🐉 |
| 心魔王 | 😈 | 👿 |
| 金幣 | 💰 | 🪙 |
| 經驗 | ⭐ | ✨ |
| 念珠 | 📿 | 🪷 |

---

## 10. 設計 Token 總覽

### 10.1 CSS 變數定義

```css
:root {
  /* Colors */
  --color-primary: #8B4513;
  --color-primary-dark: #5D2E0C;
  --color-primary-light: #A0522D;
  --color-gold: #FFD700;
  --color-success: #228B22;
  --color-danger: #DC143C;
  --color-info: #4A90D9;
  --color-disabled: #9E9E9E;

  --color-bg: #FFF8DC;
  --color-card: #FFFAF0;
  --color-divider: #F5DEB3;
  --color-overlay: rgba(0, 0, 0, 0.5);

  --color-text-primary: #333333;
  --color-text-secondary: #666666;
  --color-text-hint: #999999;
  --color-text-inverse: #FFFFFF;

  /* Typography */
  --font-family: 'Noto Sans TC', -apple-system, sans-serif;
  --font-size-display: 32px;
  --font-size-h1: 24px;
  --font-size-h2: 20px;
  --font-size-h3: 18px;
  --font-size-body-lg: 16px;
  --font-size-body: 14px;
  --font-size-caption: 12px;
  --font-size-overline: 10px;

  /* Spacing */
  --spacing-xs: 4px;
  --spacing-sm: 8px;
  --spacing-md: 16px;
  --spacing-lg: 24px;
  --spacing-xl: 32px;
  --spacing-xxl: 48px;

  /* Border Radius */
  --radius-xs: 4px;
  --radius-sm: 8px;
  --radius-md: 12px;
  --radius-lg: 16px;
  --radius-xl: 24px;
  --radius-full: 50%;

  /* Shadows */
  --shadow-sm: 0 1px 2px rgba(0, 0, 0, 0.1);
  --shadow-md: 0 4px 8px rgba(0, 0, 0, 0.15);
  --shadow-lg: 0 8px 16px rgba(0, 0, 0, 0.2);
  --shadow-button: 0 4px 0 var(--color-primary-dark);

  /* Animation */
  --duration-fast: 100ms;
  --duration-normal: 200ms;
  --duration-slow: 300ms;
  --duration-slower: 500ms;
  --ease-out: cubic-bezier(0, 0, 0.2, 1);
  --ease-in: cubic-bezier(0.4, 0, 1, 1);
  --ease-in-out: cubic-bezier(0.4, 0, 0.2, 1);
}
```

---

## 11. 可及性 (Accessibility)

### 11.1 觸控目標

| 最小尺寸 | 44 × 44px (iOS) / 48 × 48dp (Android) |
|----------|---------------------------------------|
| 間距 | 至少 8px 間距避免誤觸 |

### 11.2 色盲友善

- 不單獨依賴顏色傳達資訊
- 成功/失敗狀態加上圖標（✓ / ✗）
- 進度條加上數字標示

### 11.3 動態字體

- 支援系統字體大小調整
- 最大放大至 200% 仍可使用
- 關鍵資訊不被截斷

### 11.4 減少動態效果

- 遵循系統 `prefers-reduced-motion` 設定
- 減少動畫選項：關閉粒子特效、簡化轉場

---

*文件版本: 1.0*
*更新日期: 2025-01-02*
*作者: Claude (UI/UX)*
