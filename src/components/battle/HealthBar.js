/**
 * 血條組件
 * 用於顯示怪物 HP 或玩家經驗條
 */

import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Animated, {
  useAnimatedStyle,
  withTiming,
  Easing,
} from 'react-native-reanimated';
import { colors, borderRadius, typography, animation } from '../../constants/theme';

const HealthBar = ({
  current,
  max,
  type = 'hp', // 'hp' | 'exp'
  showText = true,
  height = 12,
  style,
}) => {
  const percentage = Math.max(0, Math.min((current / max) * 100, 100));

  const isHp = type === 'hp';
  const barColor = isHp ? colors.danger : colors.info;
  const barColorLight = isHp ? '#FF6B6B' : '#64B5F6';

  const animatedStyle = useAnimatedStyle(() => {
    return {
      width: withTiming(`${percentage}%`, {
        duration: animation.duration.normal,
        easing: Easing.out(Easing.ease),
      }),
    };
  }, [percentage]);

  return (
    <View style={[styles.container, { height }, style]}>
      <View style={[styles.background, { height, borderRadius: height / 2 }]}>
        <Animated.View
          style={[
            styles.fill,
            {
              backgroundColor: barColor,
              borderRadius: height / 2,
            },
            animatedStyle,
          ]}
        >
          <View
            style={[
              styles.gradient,
              { backgroundColor: barColorLight, borderRadius: height / 2 },
            ]}
          />
        </Animated.View>
      </View>
      {showText && (
        <Text style={styles.text}>
          {isHp ? `HP: ${current}/${max}` : `${current}/${max} EXP`}
        </Text>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: '100%',
    alignItems: 'center',
  },
  background: {
    width: '100%',
    backgroundColor: '#E0E0E0',
    overflow: 'hidden',
  },
  fill: {
    height: '100%',
    position: 'relative',
  },
  gradient: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: '50%',
    opacity: 0.3,
  },
  text: {
    marginTop: 4,
    fontSize: typography.fontSize.caption,
    color: colors.textSecondary,
    fontWeight: typography.fontWeight.medium,
  },
});

export default HealthBar;
