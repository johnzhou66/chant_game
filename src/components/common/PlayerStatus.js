/**
 * 玩家狀態組件
 * 顯示等級、稱號、金幣和經驗條
 */

import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import Animated, {
  useAnimatedStyle,
  withSpring,
} from 'react-native-reanimated';
import HealthBar from '../battle/HealthBar';
import {
  colors,
  typography,
  spacing,
  borderRadius,
  shadows,
  componentSizes,
} from '../../constants/theme';

const PlayerStatus = ({
  level,
  title,
  exp,
  requiredExp,
  gold,
  onGoldPress,
  onHelpPress,
  onEventPress,
  hasActiveEvent = false,
}) => {
  return (
    <View style={styles.container}>
      {/* 頂部狀態列 */}
      <View style={styles.topRow}>
        {/* 左側：等級和稱號 */}
        <View style={styles.levelContainer}>
          <Text style={styles.levelText}>Lv.{level}</Text>
          <Text style={styles.titleText}>{title}</Text>
        </View>

        {/* 右側：圖標和金幣 */}
        <View style={styles.rightContainer}>
          {/* 活動圖標 */}
          {hasActiveEvent && (
            <TouchableOpacity
              style={styles.iconButton}
              onPress={onEventPress}
              activeOpacity={0.7}
            >
              <Text style={styles.iconText}>🎉</Text>
            </TouchableOpacity>
          )}

          {/* 幫助圖標 */}
          <TouchableOpacity
            style={styles.iconButton}
            onPress={onHelpPress}
            activeOpacity={0.7}
          >
            <Text style={styles.iconText}>❓</Text>
          </TouchableOpacity>

          {/* 金幣顯示 */}
          <TouchableOpacity
            style={styles.goldContainer}
            onPress={onGoldPress}
            activeOpacity={0.7}
          >
            <Text style={styles.goldIcon}>💰</Text>
            <Text style={styles.goldText}>{formatNumber(gold)}</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* 經驗條 */}
      <View style={styles.expBarContainer}>
        <HealthBar
          current={exp}
          max={requiredExp}
          type="exp"
          showText={true}
          height={8}
        />
      </View>
    </View>
  );
};

// 格式化數字（加入千分位）
const formatNumber = (num) => {
  if (num >= 1000000) {
    return (num / 1000000).toFixed(1) + 'M';
  }
  if (num >= 1000) {
    return (num / 1000).toFixed(1) + 'K';
  }
  return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',');
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.card,
    paddingHorizontal: spacing.md,
    paddingTop: spacing.sm,
    paddingBottom: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.divider,
  },
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.sm,
  },
  levelContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  levelText: {
    fontSize: typography.fontSize.h3,
    fontWeight: typography.fontWeight.bold,
    color: colors.primary,
    marginRight: spacing.sm,
  },
  titleText: {
    fontSize: typography.fontSize.body,
    fontWeight: typography.fontWeight.medium,
    color: colors.textSecondary,
  },
  rightContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  iconButton: {
    width: 32,
    height: 32,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing.xs,
  },
  iconText: {
    fontSize: 20,
  },
  goldContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.background,
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    borderRadius: borderRadius.sm,
    borderWidth: 1,
    borderColor: colors.gold,
  },
  goldIcon: {
    fontSize: 16,
    marginRight: spacing.xs,
  },
  goldText: {
    fontSize: typography.fontSize.body,
    fontWeight: typography.fontWeight.bold,
    color: colors.goldDark,
  },
  expBarContainer: {
    width: '100%',
  },
});

export default PlayerStatus;
