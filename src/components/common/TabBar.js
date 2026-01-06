/**
 * 底部導航列組件
 */

import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import {
  colors,
  typography,
  spacing,
  componentSizes,
} from '../../constants/theme';

const tabs = [
  { key: 'battle', icon: '⚔️', label: '戰鬥' },
  { key: 'inventory', icon: '📦', label: '背包' },
  { key: 'achievements', icon: '🏆', label: '成就' },
  { key: 'shop', icon: '🏪', label: '商店' },
  { key: 'more', icon: '⋯', label: '更多' },
];

const TabBar = ({ activeTab = 'battle', onTabPress, badges = {} }) => {
  const insets = useSafeAreaInsets();

  return (
    <View style={[styles.container, { paddingBottom: insets.bottom }]}>
      {tabs.map((tab) => {
        const isActive = activeTab === tab.key;
        const badge = badges[tab.key];

        return (
          <TouchableOpacity
            key={tab.key}
            style={styles.tab}
            onPress={() => onTabPress && onTabPress(tab.key)}
            activeOpacity={0.7}
          >
            {/* 圖標 */}
            <View style={styles.iconContainer}>
              <Text style={[styles.icon, isActive && styles.iconActive]}>
                {tab.icon}
              </Text>
              {/* 紅點徽章 */}
              {badge && badge > 0 && (
                <View style={styles.badge}>
                  {badge > 99 ? (
                    <Text style={styles.badgeText}>99+</Text>
                  ) : badge > 1 ? (
                    <Text style={styles.badgeText}>{badge}</Text>
                  ) : null}
                </View>
              )}
            </View>

            {/* 標籤文字 */}
            <Text style={[styles.label, isActive && styles.labelActive]}>
              {tab.label}
            </Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    backgroundColor: colors.card,
    borderTopWidth: 1,
    borderTopColor: colors.divider,
    height: componentSizes.tabBar.height,
  },
  tab: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: spacing.xs,
  },
  iconContainer: {
    position: 'relative',
  },
  icon: {
    fontSize: 24,
    opacity: 0.5,
  },
  iconActive: {
    opacity: 1,
  },
  badge: {
    position: 'absolute',
    top: -4,
    right: -8,
    minWidth: 16,
    height: 16,
    backgroundColor: colors.danger,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 4,
  },
  badgeText: {
    fontSize: 10,
    fontWeight: typography.fontWeight.bold,
    color: colors.textInverse,
  },
  label: {
    fontSize: typography.fontSize.overline,
    color: colors.textHint,
    marginTop: 2,
  },
  labelActive: {
    color: colors.primary,
    fontWeight: typography.fontWeight.medium,
  },
});

export default TabBar;
