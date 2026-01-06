# 音效設計規格
## 念經打怪 App - Chanting Quest

---

## 1. 設計決策

### 1.1 經文選擇結論

| 決策 | 內容 |
|------|------|
| **選定方案** | 方案 A：木魚聲 + 鈴聲（無經文語音） |
| **決策原因** | 避免宗教敏感性、適合所有用戶群 |
| **核心音效** | 木魚敲擊聲、鈴鐺聲、缽聲 |

### 1.2 設計原則

| 原則 | 說明 |
|------|------|
| **禪意氛圍** | 音效需營造平靜、專注的修行感 |
| **即時回饋** | 每次點擊都有清脆音效回饋 |
| **不疲勞** | 長時間遊玩不造成聽覺疲勞 |
| **可辨識** | 不同事件有明確區分的音效 |

---

## 2. 念經攻擊音效

### 2.1 主要攻擊音效（可切換）

用戶可在設定中選擇偏好的攻擊音效：

| 音效名稱 | 檔案 | 說明 | 預設 |
|----------|------|------|------|
| 🪵 木魚聲 | `muyu.mp3` | 傳統木魚敲擊「叩」聲 | ✓ 預設 |
| 🔔 鈴鐺聲 | `bell.mp3` | 清脆的小鈴聲 | |
| 🎐 風鈴聲 | `windchime.mp3` | 輕柔風鈴聲 | |
| 🥁 缽聲 | `bowl.mp3` | 頌缽低沉共鳴 | |

### 2.2 音效規格

| 參數 | 規格 |
|------|------|
| 格式 | MP3 / AAC |
| 取樣率 | 44.1kHz |
| 位元率 | 128kbps |
| 時長 | 100-300ms |
| 檔案大小 | < 50KB/個 |

### 2.3 音效變化機制

為避免單調，每次攻擊音效略有變化：

```javascript
// 音效變化邏輯
const attackSounds = {
  muyu: ['muyu_1.mp3', 'muyu_2.mp3', 'muyu_3.mp3'],
  bell: ['bell_1.mp3', 'bell_2.mp3', 'bell_3.mp3']
};

function playAttackSound() {
  const soundType = settings.attackSound; // 'muyu' | 'bell' | ...
  const variants = attackSounds[soundType];
  const randomIndex = Math.floor(Math.random() * variants.length);

  // 隨機音高微調 (±5%)
  const pitchVariation = 0.95 + Math.random() * 0.1;

  playSound(variants[randomIndex], { pitch: pitchVariation });
}
```

### 2.4 連擊音效

快速連續點擊時的處理：

| 連擊速度 | 處理方式 |
|----------|----------|
| < 3 次/秒 | 正常播放每個音效 |
| 3-5 次/秒 | 縮短音效尾音，避免重疊 |
| > 5 次/秒 | 限制為每 200ms 播放一次 |

---

## 3. 事件音效清單

### 3.1 戰鬥相關

| 事件 | 音效名稱 | 檔案 | 時長 | 說明 |
|------|----------|------|------|------|
| 念經攻擊 | 木魚聲 | `attack_muyu.mp3` | 150ms | 清脆「叩」聲 |
| 怪物受擊 | 打擊聲 | `hit.mp3` | 100ms | 輕微打擊反饋 |
| 怪物擊敗 | 勝利音 | `victory.mp3` | 500ms | 清脆鈴聲 + 升調 |
| 新怪物出現 | 出場音 | `monster_appear.mp3` | 300ms | 低沉「嗡」聲 |
| BOSS 出現 | 警示音 | `boss_appear.mp3` | 800ms | 厚重鼓聲 + 鈸 |
| BOSS 擊敗 | 史詩勝利 | `boss_victory.mp3` | 1500ms | 梵音 + 鐘聲 |

### 3.2 成長相關

| 事件 | 音效名稱 | 檔案 | 時長 | 說明 |
|------|----------|------|------|------|
| 獲得經驗 | 經驗音 | `exp_gain.mp3` | 200ms | 輕柔升調音 |
| 獲得金幣 | 金幣音 | `coin.mp3` | 150ms | 金屬輕響 |
| 升級 | 升級音 | `level_up.mp3` | 1200ms | 梵音 + 光效音 |
| 解鎖區域 | 解鎖音 | `unlock.mp3` | 600ms | 開門 + 鈴聲 |

### 3.3 UI 互動

| 事件 | 音效名稱 | 檔案 | 時長 | 說明 |
|------|----------|------|------|------|
| 按鈕點擊 | 點擊音 | `click.mp3` | 50ms | 輕觸音 |
| Tab 切換 | 切換音 | `tab.mp3` | 80ms | 滑動音 |
| 彈窗開啟 | 開啟音 | `modal_open.mp3` | 150ms | 展開音 |
| 彈窗關閉 | 關閉音 | `modal_close.mp3` | 100ms | 收合音 |
| 購買成功 | 購買音 | `purchase.mp3` | 300ms | 金幣 + 確認音 |
| 裝備穿戴 | 裝備音 | `equip.mp3` | 200ms | 裝備上身音 |

### 3.4 通知相關

| 事件 | 音效名稱 | 檔案 | 時長 | 說明 |
|------|----------|------|------|------|
| 成就達成 | 成就音 | `achievement.mp3` | 800ms | 光芒 + 鈴聲 |
| 任務完成 | 完成音 | `task_complete.mp3` | 400ms | 確認 + 升調 |
| 錯誤提示 | 錯誤音 | `error.mp3` | 200ms | 低沉否定音 |
| 警告提示 | 警告音 | `warning.mp3` | 250ms | 注意提示音 |

---

## 4. 背景音樂

### 4.1 音樂設計

| 參數 | 規格 |
|------|------|
| 風格 | 東方禪意 + 輕音樂 |
| 節奏 | 60-80 BPM（平靜） |
| 樂器 | 古箏、竹笛、頌缽、輕弦樂 |
| 時長 | 3-5 分鐘/曲，無縫循環 |

### 4.2 場景音樂

| 場景 | 音樂檔案 | 風格 | 說明 |
|------|----------|------|------|
| 主戰鬥畫面 | `bgm_battle.mp3` | 平靜專注 | 主要遊戲音樂 |
| 商店/背包 | `bgm_shop.mp3` | 輕快愉悅 | 輕鬆購物氛圍 |
| BOSS 戰 | `bgm_boss.mp3` | 緊張激昂 | 較快節奏、鼓聲 |
| 升級/成就 | `bgm_victory.mp3` | 莊嚴喜悅 | 短暫勝利曲 |

### 4.3 音樂淡入淡出

| 轉場類型 | 淡出時間 | 淡入時間 |
|----------|----------|----------|
| 場景切換 | 500ms | 500ms |
| 進入 BOSS | 300ms | 800ms |
| 離開 BOSS | 500ms | 500ms |

---

## 5. 音量控制

### 5.1 音量層級

| 類型 | 預設音量 | 可調範圍 |
|------|----------|----------|
| 背景音樂 | 50% | 0-100% |
| 音效 | 80% | 0-100% |
| 主音量 | 100% | 0-100% |

### 5.2 音量計算

```javascript
finalVolume = masterVolume * categoryVolume * soundVolume
// 例：主音量 100% × 音效音量 80% × 攻擊音量 100% = 80%
```

### 5.3 場景音量調整

| 場景 | 背景音樂 | 音效 |
|------|----------|------|
| 一般遊戲 | 100% | 100% |
| 彈窗開啟 | 70% | 100% |
| BOSS 戰 | 80% | 120% |
| 離線結算 | 60% | 100% |

---

## 6. 震動回饋

### 6.1 震動模式

| 事件 | 震動類型 | 時長 | 強度 |
|------|----------|------|------|
| 念經攻擊 | 輕震 | 10ms | Light |
| 怪物受擊 | 輕震 | 15ms | Light |
| 擊敗怪物 | 中震 | 50ms | Medium |
| 升級 | 長震 | 100ms | Medium |
| BOSS 受擊 | 中震 | 30ms | Heavy |
| BOSS 擊敗 | 連震 | 200ms | Heavy + Pattern |
| 錯誤提示 | 短震 | 20ms | Light |

### 6.2 震動實作

```javascript
// iOS Haptic
const hapticPatterns = {
  light: () => Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light),
  medium: () => Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium),
  heavy: () => Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy),
  success: () => Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success),
  warning: () => Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning),
  error: () => Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error)
};

// Android Vibration
const vibrationPatterns = {
  light: [0, 10],
  medium: [0, 50],
  heavy: [0, 100],
  levelUp: [0, 30, 50, 30, 50, 50]  // 連震模式
};
```

---

## 7. 音效取得建議

### 7.1 免費資源

| 來源 | 網址 | 授權 |
|------|------|------|
| Freesound | freesound.org | CC0 / CC BY |
| Pixabay | pixabay.com/sound-effects | 免費商用 |
| Mixkit | mixkit.co/free-sound-effects | 免費商用 |

### 7.2 付費資源

| 來源 | 網址 | 說明 |
|------|------|------|
| Epidemic Sound | epidemicsound.com | 月費制，高品質 |
| AudioJungle | audiojungle.net | 單曲購買 |
| Artlist | artlist.io | 年費制 |

### 7.3 自製建議

推薦自行錄製以確保獨特性：
- 木魚聲：實際敲擊木魚錄音
- 鈴聲：購買小銅鈴錄製
- 頌缽：使用頌缽 App 或實物錄製

---

## 8. 音效檔案結構

```
assets/
└── sounds/
    ├── attack/
    │   ├── muyu_1.mp3
    │   ├── muyu_2.mp3
    │   ├── muyu_3.mp3
    │   ├── bell_1.mp3
    │   ├── bell_2.mp3
    │   └── bell_3.mp3
    ├── battle/
    │   ├── hit.mp3
    │   ├── victory.mp3
    │   ├── monster_appear.mp3
    │   ├── boss_appear.mp3
    │   └── boss_victory.mp3
    ├── growth/
    │   ├── exp_gain.mp3
    │   ├── coin.mp3
    │   ├── level_up.mp3
    │   └── unlock.mp3
    ├── ui/
    │   ├── click.mp3
    │   ├── tab.mp3
    │   ├── modal_open.mp3
    │   ├── modal_close.mp3
    │   ├── purchase.mp3
    │   └── equip.mp3
    ├── notification/
    │   ├── achievement.mp3
    │   ├── task_complete.mp3
    │   ├── error.mp3
    │   └── warning.mp3
    └── bgm/
        ├── battle.mp3
        ├── shop.mp3
        ├── boss.mp3
        └── victory.mp3
```

---

## 9. 設定 UI 更新

需在設定頁面新增音效選擇：

```
┌─────────────────────────────────────┐
│  🔊 音效設定                        │
├─────────────────────────────────────┤
│  背景音樂              [═══○] ON   │
│  音效                  [═══○] ON   │
│  音量             [════○════════]  │
│                                     │
│  🎵 念經音效                        │ ← 新增
│  ┌───────────────────────────────┐ │
│  │ ○ 🪵 木魚聲 (預設)            │ │
│  │ ○ 🔔 鈴鐺聲                   │ │
│  │ ○ 🎐 風鈴聲                   │ │
│  │ ○ 🥁 頌缽聲                   │ │
│  └───────────────────────────────┘ │
│                                     │
│  📳 震動設定                        │
│  觸感回饋              [═══○] ON   │
└─────────────────────────────────────┘
```

---

*文件版本: 1.0*
*更新日期: 2025-01-02*
*作者: Claude (UI/UX)*
