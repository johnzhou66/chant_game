/**
 * 戰鬥狀態管理
 * 使用 Zustand 進行狀態管理
 */

import { create } from 'zustand';
import { monsters, createMonsterInstance, getRandomDialogue } from '../data/monsters';

const initialState = {
  // 當前怪物
  currentMonster: null,

  // 戰鬥狀態
  isInBattle: false,
  isBossBattle: false,
  bossTimeRemaining: 0,

  // 傷害顯示
  damageNumbers: [],
  damageIdCounter: 0,

  // 怪物動畫狀態
  isMonsterHit: false,
  isMonsterDefeated: false,
  isMonsterSpawning: false,

  // 統計
  monstersDefeated: 0,
  totalDamageDealt: 0,
};

const useBattleStore = create((set, get) => ({
  ...initialState,

  // 生成新怪物
  spawnMonster: (area = 1) => {
    // 根據區域找到對應怪物
    const areaMonster = monsters.find(
      (m) => m.area === area && !m.isBoss
    );

    if (!areaMonster) {
      // 如果找不到對應區域的怪物，使用第一隻
      const defaultMonster = monsters[0];
      const instance = createMonsterInstance(defaultMonster);
      set({
        currentMonster: instance,
        isInBattle: true,
        isBossBattle: false,
        isMonsterSpawning: true,
        isMonsterDefeated: false,
      });
    } else {
      const instance = createMonsterInstance(areaMonster);
      set({
        currentMonster: instance,
        isInBattle: true,
        isBossBattle: false,
        isMonsterSpawning: true,
        isMonsterDefeated: false,
      });
    }

    // 生成動畫結束
    setTimeout(() => {
      set({ isMonsterSpawning: false });
    }, 300);
  },

  // 生成 BOSS
  spawnBoss: () => {
    const boss = monsters.find((m) => m.isBoss);
    if (boss) {
      const instance = createMonsterInstance(boss);
      set({
        currentMonster: instance,
        isInBattle: true,
        isBossBattle: true,
        bossTimeRemaining: boss.timeLimit || 180,
        isMonsterSpawning: true,
        isMonsterDefeated: false,
      });

      setTimeout(() => {
        set({ isMonsterSpawning: false });
      }, 300);
    }
  },

  // 攻擊怪物
  attackMonster: (damage) => {
    const { currentMonster, damageIdCounter } = get();
    if (!currentMonster || currentMonster.currentHp <= 0) return null;

    const actualDamage = Math.min(damage, currentMonster.currentHp);
    const newHp = currentMonster.currentHp - actualDamage;

    // 添加傷害數字
    const newDamageNumber = {
      id: damageIdCounter,
      value: actualDamage,
      timestamp: Date.now(),
    };

    set({
      currentMonster: {
        ...currentMonster,
        currentHp: newHp,
      },
      damageNumbers: [...get().damageNumbers, newDamageNumber],
      damageIdCounter: damageIdCounter + 1,
      isMonsterHit: true,
      totalDamageDealt: get().totalDamageDealt + actualDamage,
    });

    // 怪物受擊動畫結束
    setTimeout(() => {
      set({ isMonsterHit: false });
    }, 100);

    // 清除過期的傷害數字
    setTimeout(() => {
      set((state) => ({
        damageNumbers: state.damageNumbers.filter(
          (d) => d.id !== newDamageNumber.id
        ),
      }));
    }, 500);

    // 檢查是否擊敗
    if (newHp <= 0) {
      return {
        defeated: true,
        expReward: currentMonster.expReward,
        goldReward: currentMonster.goldReward,
        isBoss: currentMonster.isBoss,
      };
    }

    return { defeated: false };
  },

  // 怪物被擊敗
  defeatMonster: () => {
    set({
      isMonsterDefeated: true,
      isInBattle: false,
      monstersDefeated: get().monstersDefeated + 1,
    });
  },

  // 更新怪物台詞
  updateMonsterDialogue: () => {
    const { currentMonster } = get();
    if (currentMonster) {
      set({
        currentMonster: {
          ...currentMonster,
          dialogue: getRandomDialogue(currentMonster),
        },
      });
    }
  },

  // BOSS 回血
  bossHeal: () => {
    const { currentMonster, isBossBattle } = get();
    if (!isBossBattle || !currentMonster) return;

    const healAmount = Math.floor(currentMonster.maxHp * 0.1);
    const newHp = Math.min(
      currentMonster.currentHp + healAmount,
      currentMonster.maxHp
    );

    set({
      currentMonster: {
        ...currentMonster,
        currentHp: newHp,
      },
    });
  },

  // 更新 BOSS 倒數
  updateBossTimer: (seconds) => {
    set({ bossTimeRemaining: seconds });
  },

  // 清除傷害數字
  clearDamageNumbers: () => {
    set({ damageNumbers: [] });
  },

  // 重置戰鬥
  resetBattle: () => {
    set({
      currentMonster: null,
      isInBattle: false,
      isBossBattle: false,
      bossTimeRemaining: 0,
      damageNumbers: [],
      isMonsterHit: false,
      isMonsterDefeated: false,
      isMonsterSpawning: false,
    });
  },

  // 完全重置
  fullReset: () => {
    set(initialState);
  },
}));

export default useBattleStore;
