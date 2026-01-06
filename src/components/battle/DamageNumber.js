/**
 * 傷害數字組件
 * 顯示攻擊時的傷害數字動畫
 */

import React, { useEffect } from 'react';
import { StyleSheet } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  withSequence,
  Easing,
  runOnJS,
} from 'react-native-reanimated';
import { colors, typography } from '../../constants/theme';

const DamageNumber = ({ value, onComplete, style }) => {
  const translateY = useSharedValue(0);
  const opacity = useSharedValue(1);
  const scale = useSharedValue(0.5);

  useEffect(() => {
    // 進入動畫
    scale.value = withSequence(
      withTiming(1.2, { duration: 100, easing: Easing.out(Easing.ease) }),
      withTiming(1, { duration: 100 })
    );

    // 向上飄動
    translateY.value = withTiming(-60, {
      duration: 400,
      easing: Easing.out(Easing.ease),
    });

    // 淡出
    opacity.value = withTiming(0, {
      duration: 400,
      easing: Easing.in(Easing.ease),
    }, () => {
      if (onComplete) {
        runOnJS(onComplete)();
      }
    });
  }, []);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [
      { translateY: translateY.value },
      { scale: scale.value },
    ],
    opacity: opacity.value,
  }));

  return (
    <Animated.Text style={[styles.damageText, animatedStyle, style]}>
      -{value}
    </Animated.Text>
  );
};

const styles = StyleSheet.create({
  damageText: {
    position: 'absolute',
    fontSize: typography.fontSize.h1,
    fontWeight: typography.fontWeight.bold,
    color: colors.danger,
    textShadowColor: 'rgba(0, 0, 0, 0.3)',
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 2,
  },
});

export default DamageNumber;
