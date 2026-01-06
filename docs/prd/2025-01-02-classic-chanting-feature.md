# 經典引導念誦功能規格
## 念經打怪 App - Chanting Quest

---

## 文件資訊

| 項目 | 內容 |
|------|------|
| 版本 | 1.0 |
| 日期 | 2025-01-02 |
| 狀態 | 草稿 |
| 作者 | Claude (Product) |

---

## 1. 功能概述

### 1.1 功能定位

將經典念誦融入遊戲機制，以「節奏遊戲」形式引導玩家跟隨經文節奏點擊，達成：
- 🎮 **遊戲性**：節奏挑戰、Combo 加成、成就解鎖
- 🙏 **修行感**：實際經文內容、引導式念誦體驗
- 📈 **成長感**：完成經典獲得特殊獎勵

### 1.2 核心玩法

```
經文顯示 → 節奏提示 → 玩家點擊 → 判定回饋 → 獎勵結算
```

### 1.3 解鎖條件

| 條件 | 說明 |
|------|------|
| 等級限制 | Lv.20 以上 |
| 首次開啟 | 需同意「宗教內容提示」 |
| 位置 | 主畫面「更多」>「經典修煉」 |

---

## 2. 經典內容規劃

### 2.1 經典列表

| 經典 | 時長 | 難度 | 解鎖條件 | 獎勵 |
|------|------|------|----------|------|
| 🕉️ 六字大明咒 | ~1 分鐘 | ⭐ | Lv.20 | 200 金幣 + 100 EXP |
| 🙏 阿彌陀佛聖號 | ~2 分鐘 | ⭐ | Lv.20 | 300 金幣 + 150 EXP |
| 📿 心經 | ~5 分鐘 | ⭐⭐ | Lv.30 | 800 金幣 + 500 EXP |
| 📜 大悲咒 | ~7 分鐘 | ⭐⭐⭐ | Lv.40 | 1,500 金幣 + 1,000 EXP |

### 2.2 經典詳細內容

#### 2.2.1 六字大明咒（唵嘛呢叭咪吽）

```
經文：唵嘛呢叭咪吽（Om Mani Padme Hum）
念誦次數：108 遍（可選 21/54/108）
預估時長：1-5 分鐘（依次數）
節奏：每遍約 3 秒
```

**經文內容：**
```
唵（ōng）
嘛（ma）
呢（nī）
叭（bā）
咪（mī）
吽（hōng）
```

#### 2.2.2 阿彌陀佛聖號

```
經文：南無阿彌陀佛
念誦次數：108 遍（可選 21/54/108）
預估時長：2-6 分鐘
節奏：每遍約 3 秒
```

**經文內容：**
```
南（ná）
無（mó）
阿（ē）
彌（mí）
陀（tuó）
佛（fó）
```

#### 2.2.3 心經（般若波羅蜜多心經）

```
經文：全文 260 字
預估時長：5 分鐘
節奏：每句 2-4 秒
```

**經文內容（分段）：**
```
【開經】
觀自在菩薩，行深般若波羅蜜多時，照見五蘊皆空，度一切苦厄。

【色空】
舍利子，色不異空，空不異色，色即是空，空即是色，受想行識，亦復如是。

【諸法空相】
舍利子，是諸法空相，不生不滅，不垢不淨，不增不減。

【無所得】
是故空中無色，無受想行識，無眼耳鼻舌身意，無色聲香味觸法，
無眼界，乃至無意識界，無無明，亦無無明盡，乃至無老死，亦無老死盡，
無苦集滅道，無智亦無得。

【菩薩境界】
以無所得故，菩提薩埵，依般若波羅蜜多故，心無罣礙，無罣礙故，無有恐怖，
遠離顛倒夢想，究竟涅槃。

【三世諸佛】
三世諸佛，依般若波羅蜜多故，得阿耨多羅三藐三菩提。

【咒語】
故知般若波羅蜜多，是大神咒，是大明咒，是無上咒，是無等等咒，
能除一切苦，真實不虛。

【結尾咒】
故說般若波羅蜜多咒，即說咒曰：
揭諦揭諦，波羅揭諦，波羅僧揭諦，菩提薩婆訶。
```

#### 2.2.4 大悲咒（千手千眼觀世音菩薩廣大圓滿無礙大悲心陀羅尼）

```
經文：全文 84 句
預估時長：7 分鐘
節奏：每句 3-5 秒
```

**經文內容（84 句）：**
```
1. 南無喝囉怛那哆囉夜耶
2. 南無阿唎耶
3. 婆盧羯帝爍缽囉耶
4. 菩提薩埵婆耶
5. 摩訶薩埵婆耶
6. 摩訶迦盧尼迦耶
7. 唵
8. 薩皤囉罰曳
9. 數怛那怛寫
10. 南無悉吉慄埵伊蒙阿唎耶
11. 婆盧吉帝室佛囉楞馱婆
12. 南無那囉謹墀
13. 醯利摩訶皤哆沙咩
14. 薩婆阿他豆輸朋
15. 阿逝孕
16. 薩婆薩哆那摩婆薩哆那摩婆伽
17. 摩罰特豆
18. 怛姪他
19. 唵阿婆盧醯
20. 盧迦帝
21. 迦羅帝
22. 夷醯唎
23. 摩訶菩提薩埵
24. 薩婆薩婆
25. 摩囉摩囉
26. 摩醯摩醯唎馱孕
27. 俱盧俱盧羯蒙
28. 度盧度盧罰闍耶帝
29. 摩訶罰闍耶帝
30. 陀囉陀囉
31. 地唎尼
32. 室佛囉耶
33. 遮囉遮囉
34. 摩麼罰摩囉
35. 穆帝隸
36. 伊醯伊醯
37. 室那室那
38. 阿囉參佛囉舍利
39. 罰沙罰參
40. 佛囉舍耶
41. 呼嚧呼嚧摩囉
42. 呼嚧呼嚧醯利
43. 娑囉娑囉
44. 悉唎悉唎
45. 蘇嚧蘇嚧
46. 菩提夜菩提夜
47. 菩馱夜菩馱夜
48. 彌帝唎夜
49. 那囉謹墀
50. 地利瑟尼那
51. 婆夜摩那
52. 娑婆訶
53. 悉陀夜
54. 娑婆訶
55. 摩訶悉陀夜
56. 娑婆訶
57. 悉陀喻藝
58. 室皤囉耶
59. 娑婆訶
60. 那囉謹墀
61. 娑婆訶
62. 摩囉那囉
63. 娑婆訶
64. 悉囉僧阿穆佉耶
65. 娑婆訶
66. 娑婆摩訶阿悉陀夜
67. 娑婆訶
68. 者吉囉阿悉陀夜
69. 娑婆訶
70. 波陀摩羯悉陀夜
71. 娑婆訶
72. 那囉謹墀皤伽囉耶
73. 娑婆訶
74. 摩婆利勝羯囉夜
75. 娑婆訶
76. 南無喝囉怛那哆囉夜耶
77. 南無阿唎耶
78. 婆嚧吉帝
79. 爍皤囉夜
80. 娑婆訶
81. 唵悉殿都
82. 漫多囉
83. 跋陀耶
84. 娑婆訶
```

---

## 3. 遊戲機制設計

### 3.1 修煉流程

```mermaid
flowchart TD
    A[進入經典修煉] --> B[選擇經典]
    B --> C[選擇念誦次數/難度]
    C --> D[開始修煉]
    D --> E[經文顯示 + 節奏提示]
    E --> F{玩家點擊}
    F -->|Perfect| G[+3 分 + Combo 延續]
    F -->|Good| H[+2 分 + Combo 延續]
    F -->|Miss| I[+0 分 + Combo 中斷]
    G --> J{經文結束?}
    H --> J
    I --> J
    J -->|否| E
    J -->|是| K[結算畫面]
    K --> L[發放獎勵]
```

### 3.2 節奏點擊機制

#### 畫面佈局

```
┌─────────────────────────────────────┐
│  📿 心經修煉           ⏱️ 03:25     │
├─────────────────────────────────────┤
│                                     │
│      「觀自在菩薩」                  │  ← 當前經文（大字）
│                                     │
│    行深般若波羅蜜多時                │  ← 下一句（小字預覽）
│                                     │
│  ═══════════════════════════════    │
│                                     │
│         ○   ○   ●   ○   ○          │  ← 節奏軌道
│               ↑                     │
│            [判定線]                  │
│                                     │
│  ═══════════════════════════════    │
│                                     │
│  ┌─────────────────────────────┐   │
│  │                             │   │
│  │           🙏               │   │  ← 點擊區域
│  │          念誦               │   │
│  │                             │   │
│  └─────────────────────────────┘   │
│                                     │
│  🔥 Combo: 23    ⭐ Score: 1,280    │
│  ████████████░░░░░░ 68%            │  ← 進度條
│                                     │
└─────────────────────────────────────┘
```

#### 判定規則

| 判定 | 時間誤差 | 得分 | 視覺效果 |
|------|----------|------|----------|
| ✨ Perfect | ±50ms | 3 分 | 金色光芒 + 「完美」 |
| 👍 Good | ±150ms | 2 分 | 藍色光芒 + 「好」 |
| 😔 Miss | >150ms | 0 分 | 灰色 + Combo 歸零 |

#### Combo 加成

| Combo 數 | 加成倍率 | 視覺效果 |
|----------|----------|----------|
| 0-9 | 1.0x | 無 |
| 10-29 | 1.2x | 火焰特效 🔥 |
| 30-49 | 1.5x | 雷電特效 ⚡ |
| 50-99 | 2.0x | 光環特效 ✨ |
| 100+ | 3.0x | 佛光特效 🌟 + 螢幕震動 |

### 3.3 難度設計

| 難度 | 節奏速度 | 判定寬容 | 獎勵倍率 |
|------|----------|----------|----------|
| 🟢 簡單 | 0.8x | ±200ms | 0.8x |
| 🟡 普通 | 1.0x | ±150ms | 1.0x |
| 🔴 困難 | 1.2x | ±100ms | 1.5x |
| 🟣 大師 | 1.5x | ±50ms | 2.0x |

### 3.4 獎勵結算

```
┌─────────────────────────────────────┐
│        ✨ 修煉完成 ✨                │
├─────────────────────────────────────┤
│                                     │
│     📿 心經                         │
│     難度：普通                       │
│                                     │
│  ───────────────────────────────   │
│                                     │
│     ⭐ 總分：12,580                 │
│     🎯 Perfect: 89%                │
│     🔥 最高 Combo: 156              │
│     📊 評價：S                      │
│                                     │
│  ───────────────────────────────   │
│                                     │
│     💰 金幣：+800 (×1.5 = 1,200)   │
│     ⭐ 經驗：+500 (×1.5 = 750)     │
│     🏆 成就：心經初修 ✓             │
│                                     │
│  ───────────────────────────────   │
│                                     │
│     📺 [觀看廣告 雙倍獎勵]          │
│                                     │
│     [再來一次]      [返回]          │
│                                     │
└─────────────────────────────────────┘
```

#### 評價標準

| 評價 | Perfect 率 | 獎勵加成 |
|------|------------|----------|
| SSS | 100% | +100% |
| SS | ≥95% | +80% |
| S | ≥90% | +50% |
| A | ≥80% | +30% |
| B | ≥70% | +10% |
| C | ≥60% | +0% |
| D | <60% | -20% |

### 3.5 每日限制

| 限制項目 | 數值 | 說明 |
|----------|------|------|
| 每日修煉次數 | 3 次 | 免費次數 |
| 額外次數（廣告） | +2 次 | 觀看廣告獲得 |
| 額外次數（付費） | 無限 | VIP 用戶 |
| 重置時間 | 每日 00:00 | 依用戶時區 |

---

## 4. AI 音檔產出方案

### 4.1 技術選型比較

| 平台 | 中文品質 | 價格 | 特色 | 推薦度 |
|------|----------|------|------|--------|
| **ElevenLabs** | ⭐⭐⭐⭐ | $5/月起 | 最自然、可 Clone 聲音 | ⭐⭐⭐⭐⭐ |
| **Azure TTS** | ⭐⭐⭐⭐⭐ | $4/100萬字 | 中文最佳、多方言 | ⭐⭐⭐⭐⭐ |
| **Google Cloud TTS** | ⭐⭐⭐⭐ | $4/100萬字 | 穩定、整合方便 | ⭐⭐⭐⭐ |
| **OpenAI TTS** | ⭐⭐⭐ | $15/100萬字 | 簡單易用 | ⭐⭐⭐ |
| **訊飛 TTS** | ⭐⭐⭐⭐⭐ | 免費額度 | 中文專精 | ⭐⭐⭐⭐ |

### 4.2 推薦方案：Azure TTS

#### 推薦理由

1. **中文發音最準確**：支援多種中文語音，包含宗教風格
2. **SSML 支援完整**：可精細控制語速、停頓、語調
3. **價格實惠**：免費額度 50 萬字/月
4. **穩定可靠**：企業級服務

#### 推薦語音

| 語音 ID | 名稱 | 風格 | 適用經典 |
|---------|------|------|----------|
| `zh-TW-HsiaoChenNeural` | 曉臻 | 溫柔女聲 | 心經、六字大明咒 |
| `zh-TW-YunJheNeural` | 雲哲 | 沉穩男聲 | 大悲咒、阿彌陀佛 |
| `zh-CN-XiaoxiaoNeural` | 曉曉 | 清晰女聲 | 通用 |
| `zh-CN-YunyangNeural` | 雲揚 | 新聞播報 | 經文朗讀 |

### 4.3 SSML 範本

#### 六字大明咒 SSML

```xml
<speak version="1.0" xmlns="http://www.w3.org/2001/10/synthesis" xml:lang="zh-TW">
    <voice name="zh-TW-HsiaoChenNeural">
        <prosody rate="0.8" pitch="-2st">
            <break time="500ms"/>

            <!-- 第 1 遍 -->
            <s>
                <phoneme alphabet="x-microsoft-pinyin" ph="ong1">唵</phoneme>
                <break time="200ms"/>
                <phoneme alphabet="x-microsoft-pinyin" ph="ma1">嘛</phoneme>
                <break time="200ms"/>
                <phoneme alphabet="x-microsoft-pinyin" ph="ni1">呢</phoneme>
                <break time="200ms"/>
                <phoneme alphabet="x-microsoft-pinyin" ph="ba1">叭</phoneme>
                <break time="200ms"/>
                <phoneme alphabet="x-microsoft-pinyin" ph="mi1">咪</phoneme>
                <break time="200ms"/>
                <phoneme alphabet="x-microsoft-pinyin" ph="hong1">吽</phoneme>
            </s>
            <break time="800ms"/>

            <!-- 重複 107 遍... -->

        </prosody>
    </voice>
</speak>
```

#### 心經 SSML（節選）

```xml
<speak version="1.0" xmlns="http://www.w3.org/2001/10/synthesis" xml:lang="zh-TW">
    <voice name="zh-TW-HsiaoChenNeural">
        <prosody rate="0.75" pitch="-1st">

            <!-- 開經 -->
            <p>
                <s>觀自在菩薩<break time="300ms"/></s>
                <s>行深般若波羅蜜多時<break time="300ms"/></s>
                <s>照見五蘊皆空<break time="300ms"/></s>
                <s>度一切苦厄<break time="500ms"/></s>
            </p>

            <!-- 色空 -->
            <p>
                <s>舍利子<break time="300ms"/></s>
                <s>色不異空<break time="200ms"/>空不異色<break time="300ms"/></s>
                <s>色即是空<break time="200ms"/>空即是色<break time="300ms"/></s>
                <s>受想行識<break time="200ms"/>亦復如是<break time="500ms"/></s>
            </p>

            <!-- 繼續... -->

        </prosody>
    </voice>
</speak>
```

### 4.4 產出腳本（Node.js）

```javascript
// generate-chanting-audio.js
const sdk = require('microsoft-cognitiveservices-speech-sdk');
const fs = require('fs');

const speechConfig = sdk.SpeechConfig.fromSubscription(
    process.env.AZURE_SPEECH_KEY,
    process.env.AZURE_SPEECH_REGION
);

// 經典內容定義
const scriptures = {
    sixSyllable: {
        name: '六字大明咒',
        text: '唵嘛呢叭咪吽',
        repeat: 108,
        voice: 'zh-TW-HsiaoChenNeural',
        rate: '0.8',
        pitch: '-2st',
        pauseBetween: 800  // ms
    },
    amitabha: {
        name: '阿彌陀佛聖號',
        text: '南無阿彌陀佛',
        repeat: 108,
        voice: 'zh-TW-YunJheNeural',
        rate: '0.75',
        pitch: '-1st',
        pauseBetween: 600
    },
    heartSutra: {
        name: '心經',
        segments: [
            { text: '觀自在菩薩', pause: 300 },
            { text: '行深般若波羅蜜多時', pause: 300 },
            { text: '照見五蘊皆空', pause: 300 },
            { text: '度一切苦厄', pause: 500 },
            // ... 完整經文
        ],
        voice: 'zh-TW-HsiaoChenNeural',
        rate: '0.75',
        pitch: '-1st'
    },
    greatCompassion: {
        name: '大悲咒',
        segments: [
            { text: '南無喝囉怛那哆囉夜耶', pause: 400 },
            { text: '南無阿唎耶', pause: 300 },
            // ... 84 句
        ],
        voice: 'zh-TW-YunJheNeural',
        rate: '0.7',
        pitch: '-2st'
    }
};

// 生成 SSML
function generateSSML(scripture) {
    let ssml = `<speak version="1.0" xmlns="http://www.w3.org/2001/10/synthesis" xml:lang="zh-TW">
    <voice name="${scripture.voice}">
        <prosody rate="${scripture.rate}" pitch="${scripture.pitch}">
            <break time="1000ms"/>`;

    if (scripture.repeat) {
        // 重複型經文（咒語）
        for (let i = 0; i < scripture.repeat; i++) {
            ssml += `
            <s>${scripture.text}</s>
            <break time="${scripture.pauseBetween}ms"/>`;
        }
    } else if (scripture.segments) {
        // 分段型經文
        for (const seg of scripture.segments) {
            ssml += `
            <s>${seg.text}</s>
            <break time="${seg.pause}ms"/>`;
        }
    }

    ssml += `
            <break time="2000ms"/>
        </prosody>
    </voice>
</speak>`;

    return ssml;
}

// 合成音檔
async function synthesize(scripture, outputPath) {
    const ssml = generateSSML(scripture);

    const audioConfig = sdk.AudioConfig.fromAudioFileOutput(outputPath);
    const synthesizer = new sdk.SpeechSynthesizer(speechConfig, audioConfig);

    return new Promise((resolve, reject) => {
        synthesizer.speakSsmlAsync(
            ssml,
            result => {
                if (result.reason === sdk.ResultReason.SynthesizingAudioCompleted) {
                    console.log(`✅ ${scripture.name} 音檔生成完成: ${outputPath}`);
                    resolve(result);
                } else {
                    console.error(`❌ 生成失敗: ${result.errorDetails}`);
                    reject(new Error(result.errorDetails));
                }
                synthesizer.close();
            },
            error => {
                console.error(`❌ 錯誤: ${error}`);
                synthesizer.close();
                reject(error);
            }
        );
    });
}

// 批次生成
async function generateAll() {
    const outputDir = './assets/sounds/chanting';

    if (!fs.existsSync(outputDir)) {
        fs.mkdirSync(outputDir, { recursive: true });
    }

    for (const [key, scripture] of Object.entries(scriptures)) {
        const outputPath = `${outputDir}/${key}.wav`;
        await synthesize(scripture, outputPath);
    }

    console.log('🎉 所有音檔生成完成！');
}

generateAll();
```

### 4.5 音檔後製處理

```bash
# 使用 FFmpeg 轉換格式並優化

# WAV → MP3 (128kbps，適合手機)
ffmpeg -i sixSyllable.wav -codec:a libmp3lame -b:a 128k sixSyllable.mp3

# 加入淡入淡出
ffmpeg -i heartSutra.mp3 -af "afade=t=in:st=0:d=2,afade=t=out:st=298:d=2" heartSutra_final.mp3

# 正規化音量
ffmpeg -i greatCompassion.mp3 -af "loudnorm=I=-16:TP=-1.5:LRA=11" greatCompassion_normalized.mp3

# 批次處理腳本
for f in *.wav; do
    ffmpeg -i "$f" \
        -codec:a libmp3lame -b:a 128k \
        -af "loudnorm=I=-16:TP=-1.5:LRA=11,afade=t=in:st=0:d=1,afade=t=out:st=$(ffprobe -v error -show_entries format=duration -of default=noprint_wrappers=1:nokey=1 "$f" | awk '{print $1-1}'):d=1" \
        "${f%.wav}.mp3"
done
```

### 4.6 音檔分段時間標記

為了配合節奏遊戲，需產出時間標記 JSON：

```javascript
// heart_sutra_segments.json
{
    "scripture": "heart_sutra",
    "name": "心經",
    "totalDuration": 300000,  // 5分鐘 (ms)
    "segments": [
        {
            "id": 1,
            "text": "觀自在菩薩",
            "start": 1000,
            "end": 3200,
            "beats": [1500, 2000, 2500, 3000]  // 節奏點
        },
        {
            "id": 2,
            "text": "行深般若波羅蜜多時",
            "start": 3500,
            "end": 7000,
            "beats": [4000, 4800, 5600, 6400]
        },
        // ... 完整分段
    ]
}
```

### 4.7 預估成本

| 經典 | 字數 | Azure 費用 | 說明 |
|------|------|------------|------|
| 六字大明咒 (108遍) | ~650 字 | ~$0.003 | 極低 |
| 阿彌陀佛 (108遍) | ~650 字 | ~$0.003 | 極低 |
| 心經 | ~260 字 | ~$0.001 | 極低 |
| 大悲咒 | ~420 字 | ~$0.002 | 極低 |
| **總計** | ~2,000 字 | **<$0.01** | 幾乎免費 |

> 💡 Azure 免費額度：50 萬字/月，足夠多次測試調整

---

## 5. 成就系統擴展

### 5.1 經典修煉成就

| 成就 | 條件 | 獎勵 |
|------|------|------|
| 🕉️ 六字初修 | 完成六字大明咒 1 次 | 100 金幣 |
| 🙏 淨土行者 | 完成阿彌陀佛聖號 10 次 | 500 金幣 + 稱號 |
| 📿 般若智慧 | 完成心經 SSS 評價 | 1,000 金幣 + 稱號 |
| 📜 大悲行者 | 完成大悲咒 10 次 | 2,000 金幣 + 稱號 |
| ⭐ 經典大師 | 所有經典達 S 評價 | 5,000 金幣 + 限定外觀 |
| 🔥 千遍修行 | 累計完成經典 1,000 次 | 特殊稱號「精進者」 |
| 💯 完美主義 | 任一經典 100% Perfect | 稀有道具 |

### 5.2 稱號系統

| 稱號 | 獲取條件 | 效果 |
|------|----------|------|
| 六字行者 | 六字大明咒 100 遍 | 攻擊 +5% |
| 淨土蓮友 | 阿彌陀佛 1,000 遍 | 金幣 +10% |
| 般若修士 | 心經 50 次 | 經驗 +10% |
| 大悲持誦者 | 大悲咒 30 次 | 所有加成 +5% |

---

## 6. UI/UX 補充規格

### 6.1 入口設計

```
┌─────────────────────────────────────┐
│  📦  │  🏆  │  ⚔️  │  🏪  │  ⋯   │
│ 背包 │ 成就 │ 戰鬥 │ 商店 │ 更多 │
└─────────────────────────────────────┘
                                  ↓
┌─────────────────────────────────────┐
│  更多功能                           │
├─────────────────────────────────────┤
│  📿 經典修煉                    NEW │  ← 新功能入口
│  📅 每日任務                        │
│  📊 排行榜                          │
│  ⚙️ 設定                           │
└─────────────────────────────────────┘
```

### 6.2 首次開啟提示

```
┌─────────────────────────────────────┐
│        📿 經典修煉                   │
├─────────────────────────────────────┤
│                                     │
│   此功能包含佛教經典念誦內容        │
│                                     │
│   • 六字大明咒                      │
│   • 阿彌陀佛聖號                    │
│   • 般若心經                        │
│   • 大悲咒                          │
│                                     │
│   ⚠️ 本功能僅供修行參考            │
│   如有任何不適請隨時關閉            │
│                                     │
│   ☐ 不再顯示此提示                  │
│                                     │
│   [取消]           [我了解，開始]   │
│                                     │
└─────────────────────────────────────┘
```

---

## 7. 開發優先級

| 階段 | 任務 | 預估時間 |
|------|------|----------|
| Phase 1 | 六字大明咒 + 阿彌陀佛（簡單模式） | 2 週 |
| Phase 2 | 心經 + 評分系統 | 2 週 |
| Phase 3 | 大悲咒 + 成就系統 | 2 週 |
| Phase 4 | 難度模式 + 排行榜 | 2 週 |

---

## 8. 決策記錄

| 項目 | 決策 | 說明 |
|------|------|------|
| 佛學顧問審核 | ❌ 不需要 | 直接使用標準經文發音 |
| 繁簡體切換 | ✅ 需要 | 支援繁體/簡體中文 |
| 離線模式支援 | ✅ 需要 | 音檔需本地快取 |
| 擴展更多經典 | ❌ 不需要 | 僅四部經典（六字大明咒、阿彌陀佛、心經、大悲咒） |

---

## 9. 繁簡體支援規格

### 9.1 經文對照表

| 經典 | 繁體版本 | 簡體版本 |
|------|----------|----------|
| 六字大明咒 | 唵嘛呢叭咪吽 | 唵嘛呢叭咪吽 |
| 阿彌陀佛 | 南無阿彌陀佛 | 南无阿弥陀佛 |
| 心經 | 觀自在菩薩... | 观自在菩萨... |
| 大悲咒 | 南無喝囉怛那... | 南无喝啰怛那... |

### 9.2 語音對應

| 語系 | Azure 語音 | 說明 |
|------|------------|------|
| 繁體中文 | `zh-TW-HsiaoChenNeural` | 台灣腔調 |
| 簡體中文 | `zh-CN-XiaoxiaoNeural` | 普通話 |

### 9.3 切換機制

```javascript
// 經典內容依語系載入
const getScriptureContent = (scriptureId, locale) => {
  return scriptures[scriptureId][locale]; // 'zh-TW' | 'zh-CN'
};

// 音檔依語系載入
const getAudioPath = (scriptureId, locale) => {
  return `assets/sounds/chanting/${scriptureId}_${locale}.mp3`;
};
```

---

## 10. 離線模式規格

### 10.1 資源快取策略

| 資源類型 | 快取方式 | 大小預估 |
|----------|----------|----------|
| 經文音檔 | 首次進入時下載 | ~20MB（4 經典 × 2 語系） |
| 經文文字 | App 內建 | ~50KB |
| 時間標記 JSON | App 內建 | ~100KB |

### 10.2 下載提示 UI

```
┌─────────────────────────────────────┐
│  📿 經典修煉                         │
├─────────────────────────────────────┤
│                                     │
│  首次使用需下載經典音檔              │
│                                     │
│  📦 總大小：約 20 MB                │
│                                     │
│  ☐ 僅在 Wi-Fi 下載                  │
│                                     │
│  [稍後下載]        [立即下載]        │
│                                     │
└─────────────────────────────────────┘
```

### 10.3 離線狀態處理

| 狀態 | 處理方式 |
|------|----------|
| 音檔已快取 | 正常遊玩 |
| 音檔未快取 + 離線 | 顯示「請連網下載」提示 |
| 部分快取 | 顯示已下載經典，其他標示「需下載」 |

---

## 11. 音檔資源規劃（更新）

### 11.1 檔案結構

```
assets/sounds/chanting/
├── zh-TW/                          # 繁體中文
│   ├── six_syllable.mp3            # 六字大明咒 (~2MB)
│   ├── six_syllable_segments.json
│   ├── amitabha.mp3                # 阿彌陀佛 (~3MB)
│   ├── amitabha_segments.json
│   ├── heart_sutra.mp3             # 心經 (~5MB)
│   ├── heart_sutra_segments.json
│   ├── great_compassion.mp3        # 大悲咒 (~7MB)
│   └── great_compassion_segments.json
└── zh-CN/                          # 簡體中文
    ├── six_syllable.mp3
    ├── six_syllable_segments.json
    ├── amitabha.mp3
    ├── amitabha_segments.json
    ├── heart_sutra.mp3
    ├── heart_sutra_segments.json
    ├── great_compassion.mp3
    └── great_compassion_segments.json
```

### 11.2 總資源大小

| 語系 | 大小 |
|------|------|
| 繁體中文 | ~17 MB |
| 簡體中文 | ~17 MB |
| **總計** | ~34 MB |

> 💡 用戶僅需下載所選語系，約 17MB

---

*文件版本: 1.1*
*更新日期: 2025-01-02*
*作者: Claude (Product)*
