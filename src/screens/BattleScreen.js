/**
 * 戰鬥主畫面
 * 遊戲首頁，包含怪物、念經按鈕和玩家狀態
 */

import React, { useEffect, useCallback, useState } from 'react';
import { View, Text, StyleSheet, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import * as Haptics from 'expo-haptics';

// 組件
import PlayerStatus from '../components/common/PlayerStatus';
import TabBar from '../components/common/TabBar';
import MonsterCard from '../components/battle/MonsterCard';
import ChantButton from '../components/battle/ChantButton';

// 狀態管理
import usePlayerStore from '../stores/usePlayerStore';
import useBattleStore from '../stores/useBattleStore';

// 主題
import { colors, typography, spacing } from '../constants/theme';

const BattleScreen = () => {
  const [activeTab, setActiveTab] = useState('battle');

  // 玩家狀態
  const {
    level,
    exp,
    gold,
    totalChants,
    currentArea,
    getTitle,
    getTotalAttack,
    getRequiredExp,
    addExp,
    addGold,
    addChant,
  } = usePlayerStore();

  // 戰鬥狀態
  const {
    currentMonster,
    isInBattle,
    damageNumbers,
    isMonsterHit,
    isMonsterDefeated,
    isMonsterSpawning,
    spawnMonster,
    attackMonster,
    defeatMonster,
  } = useBattleStore();

  // 初始化：生成第一隻怪物
  useEffect(() => {
    if (!currentMonster) {
      spawnMonster(currentArea);
    }
  }, []);

  // 處理念經攻擊
  const handleChant = useCallback(() => {
    if (!isInBattle || !currentMonster) return;

    // 增加念經次數
    addChant();

    // 計算傷害
    const damage = getTotalAttack();

    // 攻擊怪物
    const result = attackMonster(damage);

    if (result && result.defeated) {
      // 怪物被擊敗
      defeatMonster();

      // 觸覺反饋 - 勝利
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);

      // 獲得獎勵
      const { leveledUp, newLevel } = addExp(result.expReward);
      addGold(result.goldReward);

      // 檢查是否升級
      if (leveledUp) {
        setTimeout(() => {
          Alert.alert(
            '🎉 恭喜升級！',
            `你已達到 Lv.${newLevel} ${getTitle()}`,
            [{ text: '繼續修行', onPress: () => {} }]
          );
        }, 500);
      }

      // 1 秒後生成新怪物
      setTimeout(() => {
        spawnMonster(currentArea);
      }, 1000);
    }
  }, [
    isInBattle,
    currentMonster,
    currentArea,
    getTotalAttack,
    attackMonster,
    defeatMonster,
    addChant,
    addExp,
    addGold,
    getTitle,
    spawnMonster,
  ]);

  // 處理 Tab 切換
  const handleTabPress = (tab) => {
    setActiveTab(tab);
    // TODO: 實現頁面導航
    if (tab !== 'battle') {
      Alert.alert('提示', `${tab} 頁面開發中...`);
    }
  };

  // 處理金幣點擊
  const handleGoldPress = () => {
    Alert.alert('商店', '商店功能開發中...');
  };

  // 處理幫助點擊
  const handleHelpPress = () => {
    Alert.alert(
      '遊戲說明',
      '點擊「念經」按鈕攻擊怪物\n\n' +
        '擊敗怪物可獲得經驗和金幣\n\n' +
        '累積經驗升級，解鎖更多區域！',
      [{ text: '我知道了' }]
    );
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      {/* 頂部玩家狀態 */}
      <PlayerStatus
        level={level}
        title={getTitle()}
        exp={exp}
        requiredExp={getRequiredExp()}
        gold={gold}
        onGoldPress={handleGoldPress}
        onHelpPress={handleHelpPress}
      />

      {/* 主要內容區域 */}
      <View style={styles.content}>
        {/* 怪物區域 */}
        <View style={styles.monsterArea}>
          <MonsterCard
            monster={currentMonster}
            isHit={isMonsterHit}
            isDefeated={isMonsterDefeated}
            isSpawning={isMonsterSpawning}
            damageNumbers={damageNumbers}
          />
        </View>

        {/* 念經按鈕區域 */}
        <View style={styles.buttonArea}>
          <ChantButton
            attackPower={getTotalAttack()}
            onPress={handleChant}
            disabled={!isInBattle || isMonsterDefeated}
          />

          {/* 累計念經次數 */}
          <Text style={styles.chantCount}>
            累計念經：{formatNumber(totalChants)} 次
          </Text>
        </View>
      </View>

      {/* 底部導航 */}
      <TabBar
        activeTab={activeTab}
        onTabPress={handleTabPress}
      />
    </SafeAreaView>
  );
};

// 格式化數字
const formatNumber = (num) => {
  return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',');
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    flex: 1,
    justifyContent: 'space-between',
  },
  monsterArea: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: spacing.md,
  },
  buttonArea: {
    alignItems: 'center',
    paddingVertical: spacing.xl,
    paddingHorizontal: spacing.md,
  },
  chantCount: {
    marginTop: spacing.md,
    fontSize: typography.fontSize.body,
    color: colors.textSecondary,
  },
});

export default BattleScreen;
