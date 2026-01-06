/**
 * 怪物卡片組件
 * 顯示怪物圖像、名稱、血條和台詞
 */

import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Animated, {
  useAnimatedStyle,
  withSequence,
  withTiming,
  withSpring,
  Easing,
} from 'react-native-reanimated';
import HealthBar from './HealthBar';
import DamageNumber from './DamageNumber';
import {
  colors,
  typography,
  spacing,
  borderRadius,
  componentSizes,
} from '../../constants/theme';

const MonsterCard = ({
  monster,
  isHit,
  isDefeated,
  isSpawning,
  damageNumbers = [],
}) => {
  if (!monster) return null;

  // 受擊動畫
  const hitAnimatedStyle = useAnimatedStyle(() => {
    if (isHit) {
      return {
        transform: [
          {
            translateX: withSequence(
              withTiming(-5, { duration: 50 }),
              withTiming(5, { duration: 50 }),
              withTiming(0, { duration: 50 })
            ),
          },
        ],
      };
    }
    return { transform: [{ translateX: 0 }] };
  }, [isHit]);

  // 出場動畫
  const spawnAnimatedStyle = useAnimatedStyle(() => {
    if (isSpawning) {
      return {
        opacity: withTiming(1, { duration: 300, easing: Easing.out(Easing.ease) }),
        transform: [
          {
            scale: withSpring(1, { damping: 12, stiffness: 100 }),
          },
        ],
      };
    }
    return {
      opacity: 1,
      transform: [{ scale: 1 }],
    };
  }, [isSpawning]);

  // 擊敗動畫
  const defeatedAnimatedStyle = useAnimatedStyle(() => {
    if (isDefeated) {
      return {
        opacity: withSequence(
          withTiming(0, { duration: 100 }),
          withTiming(1, { duration: 100 }),
          withTiming(0, { duration: 100 })
        ),
      };
    }
    return { opacity: 1 };
  }, [isDefeated]);

  const isBoss = monster.isBoss;

  return (
    <View style={styles.container}>
      {/* 怪物區域 */}
      <Animated.View
        style={[
          styles.monsterContainer,
          hitAnimatedStyle,
          spawnAnimatedStyle,
          defeatedAnimatedStyle,
        ]}
      >
        {/* 怪物圖像 */}
        <View style={[styles.emojiContainer, isBoss && styles.bossEmojiContainer]}>
          <Text style={[styles.emoji, isBoss && styles.bossEmoji]}>
            {monster.emoji}
          </Text>
        </View>

        {/* 怪物名稱 */}
        <Text style={[styles.name, isBoss && styles.bossName]}>
          {monster.name}
        </Text>

        {/* 血條 */}
        <View style={styles.healthBarContainer}>
          <HealthBar
            current={monster.currentHp}
            max={monster.maxHp}
            type="hp"
            showText={true}
            height={isBoss ? 16 : 12}
          />
        </View>

        {/* 傷害數字 */}
        <View style={styles.damageContainer}>
          {damageNumbers.map((damage) => (
            <DamageNumber
              key={damage.id}
              value={damage.value}
            />
          ))}
        </View>
      </Animated.View>

      {/* 怪物台詞 */}
      {monster.dialogue && (
        <View style={styles.dialogueContainer}>
          <View style={styles.dialogueBubble}>
            <Text style={styles.dialogueText}>「{monster.dialogue}」</Text>
          </View>
          <View style={styles.dialogueTail} />
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    paddingVertical: spacing.lg,
  },
  monsterContainer: {
    alignItems: 'center',
    position: 'relative',
  },
  emojiContainer: {
    width: componentSizes.monsterImage.width,
    height: componentSizes.monsterImage.height,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.card,
    borderRadius: borderRadius.xl,
    marginBottom: spacing.sm,
  },
  bossEmojiContainer: {
    width: 150,
    height: 150,
    borderWidth: 3,
    borderColor: colors.danger,
  },
  emoji: {
    fontSize: 80,
  },
  bossEmoji: {
    fontSize: 100,
  },
  name: {
    fontSize: typography.fontSize.bodyLarge,
    fontWeight: typography.fontWeight.semiBold,
    color: colors.textPrimary,
    marginBottom: spacing.sm,
  },
  bossName: {
    fontSize: typography.fontSize.h2,
    color: colors.danger,
    fontWeight: typography.fontWeight.bold,
  },
  healthBarContainer: {
    width: '80%',
    maxWidth: 250,
  },
  damageContainer: {
    position: 'absolute',
    top: 0,
    left: '50%',
    alignItems: 'center',
  },
  dialogueContainer: {
    alignItems: 'center',
    marginTop: spacing.md,
  },
  dialogueBubble: {
    backgroundColor: colors.card,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: borderRadius.md,
    maxWidth: '85%',
    borderWidth: 1,
    borderColor: colors.divider,
  },
  dialogueText: {
    fontSize: typography.fontSize.body,
    color: colors.textSecondary,
    fontStyle: 'italic',
    textAlign: 'center',
  },
  dialogueTail: {
    width: 0,
    height: 0,
    borderLeftWidth: 8,
    borderRightWidth: 8,
    borderBottomWidth: 10,
    borderLeftColor: 'transparent',
    borderRightColor: 'transparent',
    borderBottomColor: colors.card,
    transform: [{ rotate: '180deg' }],
    marginTop: -1,
  },
});

export default MonsterCard;
