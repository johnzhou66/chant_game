/**
 * 玩家狀態管理
 * 使用 Zustand 進行狀態管理
 */

import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';

// 等級稱號對照
const levelTitles = {
  1: '初心者',
  5: '修行者',
  10: '念經人',
  20: '虔誠者',
  35: '覺悟者',
  50: '悟道者',
  99: '成佛',
};

// 計算升級所需經驗
const calculateRequiredExp = (level) => {
  const baseExp = 100;
  return Math.floor(baseExp * Math.pow(level, 1.5));
};

// 獲取當前稱號
const getTitle = (level) => {
  const levels = Object.keys(levelTitles)
    .map(Number)
    .sort((a, b) => b - a);

  for (const lvl of levels) {
    if (level >= lvl) {
      return levelTitles[lvl];
    }
  }
  return levelTitles[1];
};

// 獲取當前可解鎖區域
const getUnlockedArea = (level) => {
  if (level >= 50) return 6;
  if (level >= 35) return 5;
  if (level >= 20) return 4;
  if (level >= 10) return 3;
  if (level >= 5) return 2;
  return 1;
};

const initialState = {
  // 基礎資料
  level: 1,
  exp: 0,
  gold: 0,
  totalChants: 0,
  attackPower: 1,
  currentArea: 1,

  // 裝備
  equippedItems: [],
  equipmentAttackBonus: 0,

  // 成就
  achievements: [],
  unlockedAreas: [1],

  // 每日系統
  dailyTasks: {
    lastResetDate: null,
    tasks: [],
  },

  // 連續登入
  loginStreak: {
    currentStreak: 0,
    lastLoginDate: null,
    claimedDays: [],
  },

  // 時間戳記
  createdAt: null,
  lastPlayedAt: null,
  totalPlayTime: 0,
};

const usePlayerStore = create(
  persist(
    (set, get) => ({
      ...initialState,

      // 初始化玩家
      initPlayer: () => {
        const now = Date.now();
        set({
          createdAt: now,
          lastPlayedAt: now,
        });
      },

      // 增加經驗值
      addExp: (amount) => {
        const { level, exp } = get();
        let newExp = exp + amount;
        let newLevel = level;
        let leveledUp = false;

        // 檢查是否升級
        let requiredExp = calculateRequiredExp(newLevel);
        while (newExp >= requiredExp && newLevel < 99) {
          newExp -= requiredExp;
          newLevel += 1;
          leveledUp = true;
          requiredExp = calculateRequiredExp(newLevel);
        }

        // 更新解鎖區域
        const maxArea = getUnlockedArea(newLevel);
        const { unlockedAreas } = get();
        const newUnlockedAreas = [...unlockedAreas];
        for (let i = 1; i <= maxArea; i++) {
          if (!newUnlockedAreas.includes(i)) {
            newUnlockedAreas.push(i);
          }
        }

        set({
          level: newLevel,
          exp: newExp,
          unlockedAreas: newUnlockedAreas,
        });

        return { leveledUp, newLevel };
      },

      // 增加金幣
      addGold: (amount) => {
        set((state) => ({
          gold: state.gold + amount,
        }));
      },

      // 消費金幣
      spendGold: (amount) => {
        const { gold } = get();
        if (gold >= amount) {
          set({ gold: gold - amount });
          return true;
        }
        return false;
      },

      // 增加念經次數
      addChant: () => {
        set((state) => ({
          totalChants: state.totalChants + 1,
        }));
      },

      // 獲取當前稱號
      getTitle: () => {
        const { level } = get();
        return getTitle(level);
      },

      // 獲取總攻擊力
      getTotalAttack: () => {
        const { attackPower, equipmentAttackBonus } = get();
        return attackPower + equipmentAttackBonus;
      },

      // 獲取升級所需經驗
      getRequiredExp: () => {
        const { level } = get();
        return calculateRequiredExp(level);
      },

      // 獲取經驗進度百分比
      getExpProgress: () => {
        const { exp, level } = get();
        const required = calculateRequiredExp(level);
        return Math.min((exp / required) * 100, 100);
      },

      // 裝備道具
      equipItem: (item) => {
        const { equippedItems } = get();
        if (!equippedItems.find((i) => i.id === item.id)) {
          set({
            equippedItems: [...equippedItems, item],
            equipmentAttackBonus: get().equipmentAttackBonus + (item.attackBonus || 0),
          });
        }
      },

      // 卸下道具
      unequipItem: (itemId) => {
        const { equippedItems } = get();
        const item = equippedItems.find((i) => i.id === itemId);
        if (item) {
          set({
            equippedItems: equippedItems.filter((i) => i.id !== itemId),
            equipmentAttackBonus: get().equipmentAttackBonus - (item.attackBonus || 0),
          });
        }
      },

      // 切換區域
      changeArea: (area) => {
        const { unlockedAreas } = get();
        if (unlockedAreas.includes(area)) {
          set({ currentArea: area });
          return true;
        }
        return false;
      },

      // 更新最後遊玩時間
      updateLastPlayedAt: () => {
        set({ lastPlayedAt: Date.now() });
      },

      // 重置玩家數據
      resetPlayer: () => {
        set(initialState);
      },
    }),
    {
      name: 'player-storage',
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);

export default usePlayerStore;
