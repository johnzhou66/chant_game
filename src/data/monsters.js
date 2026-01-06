/**
 * 怪物資料
 * 念經打怪 App - Chanting Quest
 */

export const monsters = [
  {
    id: 'monster_01',
    name: '煩惱蟲',
    emoji: '🐛',
    maxHp: 10,
    expReward: 5,
    goldReward: 3,
    dialogues: [
      '你念不完的～',
      '煩惱無處不在！',
      '放棄吧！',
    ],
    area: 1,
    isBoss: false,
    unlockLevel: 1,
  },
  {
    id: 'monster_02',
    name: '妄念鬼',
    emoji: '👻',
    maxHp: 30,
    expReward: 15,
    goldReward: 10,
    dialogues: [
      '放棄吧！',
      '你的心不夠堅定！',
      '妄念纏身，無法解脫～',
    ],
    area: 2,
    isBoss: false,
    unlockLevel: 5,
  },
  {
    id: 'monster_03',
    name: '貪念鬼',
    emoji: '👹',
    maxHp: 80,
    expReward: 40,
    goldReward: 30,
    dialogues: [
      '我要吃掉你的修行！',
      '貪婪使人墮落！',
      '更多！我要更多！',
    ],
    area: 3,
    isBoss: false,
    unlockLevel: 10,
  },
  {
    id: 'monster_04',
    name: '嗔怒魔',
    emoji: '👺',
    maxHp: 200,
    expReward: 100,
    goldReward: 80,
    dialogues: [
      '你惹怒我了！',
      '怒火焚燒一切！',
      '讓憤怒吞噬你！',
    ],
    area: 4,
    isBoss: false,
    unlockLevel: 20,
  },
  {
    id: 'monster_05',
    name: '業障龍',
    emoji: '🐲',
    maxHp: 500,
    expReward: 250,
    goldReward: 200,
    dialogues: [
      '千年業障，豈能輕易消除？',
      '業力深重，難以超脫！',
      '因果循環，永無止境！',
    ],
    area: 5,
    isBoss: false,
    unlockLevel: 35,
  },
  {
    id: 'boss_01',
    name: '心魔王',
    emoji: '😈',
    maxHp: 9999,
    expReward: 5000,
    goldReward: 9999,
    dialogues: [
      '我就是你自己！',
      '面對你內心的黑暗吧！',
      '你永遠無法戰勝自己！',
    ],
    area: 6,
    isBoss: true,
    unlockLevel: 50,
    timeLimit: 180, // 3 分鐘
    healInterval: 30, // 每 30 秒回血
    healPercent: 10, // 回復 10% HP
  },
];

// 根據區域獲取怪物
export const getMonstersByArea = (area) => {
  return monsters.filter((monster) => monster.area === area && !monster.isBoss);
};

// 根據 ID 獲取怪物
export const getMonsterById = (id) => {
  return monsters.find((monster) => monster.id === id);
};

// 獲取區域的隨機怪物
export const getRandomMonsterByArea = (area) => {
  const areaMonsters = getMonstersByArea(area);
  if (areaMonsters.length === 0) return null;
  return areaMonsters[Math.floor(Math.random() * areaMonsters.length)];
};

// 獲取怪物的隨機台詞
export const getRandomDialogue = (monster) => {
  if (!monster || !monster.dialogues || monster.dialogues.length === 0) {
    return '';
  }
  return monster.dialogues[Math.floor(Math.random() * monster.dialogues.length)];
};

// 創建戰鬥中的怪物實例
export const createMonsterInstance = (monster) => {
  return {
    ...monster,
    currentHp: monster.maxHp,
    dialogue: getRandomDialogue(monster),
  };
};

export default monsters;
