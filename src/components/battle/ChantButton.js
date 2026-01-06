/**
 * 念經按鈕組件
 * 核心互動元件，點擊觸發攻擊
 */

import React from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  withTiming,
} from 'react-native-reanimated';
import * as Haptics from 'expo-haptics';
import {
  colors,
  typography,
  spacing,
  borderRadius,
  shadows,
  componentSizes,
} from '../../constants/theme';

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

const ChantButton = ({ attackPower, onPress, disabled = false }) => {
  const scale = useSharedValue(1);
  const translateY = useSharedValue(0);
  const shadowOpacity = useSharedValue(1);

  const handlePressIn = () => {
    scale.value = withSpring(0.95, { damping: 15, stiffness: 150 });
    translateY.value = withTiming(4, { duration: 100 });
    shadowOpacity.value = withTiming(0.5, { duration: 100 });
  };

  const handlePressOut = () => {
    scale.value = withSpring(1, { damping: 15, stiffness: 150 });
    translateY.value = withTiming(0, { duration: 100 });
    shadowOpacity.value = withTiming(1, { duration: 100 });
  };

  const handlePress = () => {
    if (disabled) return;

    // 觸覺反饋
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);

    if (onPress) {
      onPress();
    }
  };

  const animatedButtonStyle = useAnimatedStyle(() => ({
    transform: [
      { scale: scale.value },
      { translateY: translateY.value },
    ],
  }));

  const animatedShadowStyle = useAnimatedStyle(() => ({
    opacity: shadowOpacity.value,
  }));

  return (
    <View style={styles.container}>
      {/* 按鈕陰影 */}
      <Animated.View style={[styles.shadow, animatedShadowStyle]} />

      {/* 主按鈕 */}
      <AnimatedPressable
        onPressIn={handlePressIn}
        onPressOut={handlePressOut}
        onPress={handlePress}
        disabled={disabled}
        style={[
          styles.button,
          animatedButtonStyle,
          disabled && styles.buttonDisabled,
        ]}
      >
        {/* 按鈕內容 */}
        <Text style={styles.icon}>🔔</Text>
        <Text style={styles.text}>念 經</Text>
        <View style={styles.attackContainer}>
          <Text style={styles.attackIcon}>⚔️</Text>
          <Text style={styles.attackText}>-{attackPower} HP</Text>
        </View>
      </AnimatedPressable>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  shadow: {
    position: 'absolute',
    width: componentSizes.chantButton.width,
    height: componentSizes.chantButton.height,
    backgroundColor: colors.primaryDark,
    borderRadius: borderRadius.xl,
    top: 4,
  },
  button: {
    width: componentSizes.chantButton.width,
    height: componentSizes.chantButton.height,
    backgroundColor: colors.primary,
    borderRadius: borderRadius.xl,
    borderWidth: 4,
    borderColor: colors.primaryDark,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: spacing.md,
  },
  buttonDisabled: {
    backgroundColor: colors.disabled,
    borderColor: '#7a7a7a',
  },
  icon: {
    fontSize: 48,
    marginBottom: spacing.xs,
  },
  text: {
    fontSize: typography.fontSize.h1,
    fontWeight: typography.fontWeight.bold,
    color: colors.textInverse,
    letterSpacing: 4,
    marginBottom: spacing.xs,
  },
  attackContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  attackIcon: {
    fontSize: 16,
    marginRight: spacing.xs,
  },
  attackText: {
    fontSize: typography.fontSize.body,
    color: colors.textInverse,
    fontWeight: typography.fontWeight.medium,
  },
});

export default ChantButton;
