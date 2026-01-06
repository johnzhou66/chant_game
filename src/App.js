/**
 * 念經打怪 App - Chanting Quest
 * 主入口文件
 */

import React, { useEffect, useState } from 'react';
import { StatusBar, View, Text, StyleSheet, ActivityIndicator } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { GestureHandlerRootView } from 'react-native-gesture-handler';

// 畫面
import BattleScreen from './screens/BattleScreen';

// 狀態管理
import usePlayerStore from './stores/usePlayerStore';

// 主題
import { colors, typography } from './constants/theme';

const App = () => {
  const [isReady, setIsReady] = useState(false);
  const initPlayer = usePlayerStore((state) => state.initPlayer);

  useEffect(() => {
    const initialize = async () => {
      try {
        // 初始化玩家數據
        initPlayer();

        // 模擬載入資源
        await new Promise((resolve) => setTimeout(resolve, 500));

        setIsReady(true);
      } catch (error) {
        console.error('初始化失敗:', error);
        setIsReady(true);
      }
    };

    initialize();
  }, []);

  if (!isReady) {
    return (
      <View style={styles.loadingContainer}>
        <Text style={styles.loadingEmoji}>🙏</Text>
        <Text style={styles.loadingTitle}>念經打怪</Text>
        <Text style={styles.loadingSubtitle}>Chanting Quest</Text>
        <ActivityIndicator
          size="large"
          color={colors.primary}
          style={styles.loadingIndicator}
        />
      </View>
    );
  }

  return (
    <GestureHandlerRootView style={styles.container}>
      <SafeAreaProvider>
        <StatusBar
          barStyle="dark-content"
          backgroundColor={colors.background}
        />
        <BattleScreen />
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  loadingContainer: {
    flex: 1,
    backgroundColor: colors.background,
    alignItems: 'center',
    justifyContent: 'center',
  },
  loadingEmoji: {
    fontSize: 80,
    marginBottom: 16,
  },
  loadingTitle: {
    fontSize: typography.fontSize.h1,
    fontWeight: typography.fontWeight.bold,
    color: colors.primary,
    marginBottom: 8,
  },
  loadingSubtitle: {
    fontSize: typography.fontSize.body,
    color: colors.textSecondary,
    marginBottom: 32,
  },
  loadingIndicator: {
    marginTop: 16,
  },
});

export default App;
