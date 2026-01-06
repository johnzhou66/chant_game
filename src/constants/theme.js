/**
 * 設計系統 - Design Tokens
 * 念經打怪 App - Chanting Quest
 */

export const colors = {
  // 主要色彩
  primary: '#8B4513',
  primaryDark: '#5D2E0C',
  primaryLight: '#A0522D',

  // 功能色彩
  gold: '#FFD700',
  goldDark: '#DAA520',
  success: '#228B22',
  danger: '#DC143C',
  info: '#4A90D9',
  disabled: '#9E9E9E',

  // 背景色彩
  background: '#FFF8DC',
  card: '#FFFAF0',
  divider: '#F5DEB3',
  overlay: 'rgba(0, 0, 0, 0.5)',

  // 文字色彩
  textPrimary: '#333333',
  textSecondary: '#666666',
  textHint: '#999999',
  textInverse: '#FFFFFF',

  // 漸層色
  hpGradient: ['#DC143C', '#FF6B6B'],
  expGradient: ['#4A90D9', '#64B5F6'],
  buttonGradient: ['#8B4513', '#A0522D'],
};

export const typography = {
  fontFamily: {
    primary: 'System', // 會在 App 載入時替換為 Noto Sans TC
  },
  fontSize: {
    display: 32,
    h1: 24,
    h2: 20,
    h3: 18,
    bodyLarge: 16,
    body: 14,
    caption: 12,
    overline: 10,
  },
  fontWeight: {
    regular: '400',
    medium: '500',
    semiBold: '600',
    bold: '700',
  },
  lineHeight: {
    display: 40,
    h1: 32,
    h2: 28,
    h3: 24,
    bodyLarge: 24,
    body: 20,
    caption: 16,
    overline: 14,
  },
};

export const spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
};

export const borderRadius = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  full: 9999,
};

export const shadows = {
  sm: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 1,
  },
  md: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 4,
  },
  lg: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.2,
    shadowRadius: 16,
    elevation: 8,
  },
  button: {
    shadowColor: '#5D2E0C',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 1,
    shadowRadius: 0,
    elevation: 4,
  },
};

export const animation = {
  duration: {
    fast: 100,
    normal: 200,
    slow: 300,
    slower: 500,
    effect: 800,
  },
  easing: {
    easeOut: [0, 0, 0.2, 1],
    easeIn: [0.4, 0, 1, 1],
    easeInOut: [0.4, 0, 0.2, 1],
  },
};

// 元件尺寸
export const componentSizes = {
  chantButton: {
    width: 160,
    height: 160,
  },
  healthBar: {
    height: 12,
    expHeight: 8,
  },
  tabBar: {
    height: 56,
  },
  statusBar: {
    height: 56,
  },
  monsterImage: {
    width: 120,
    height: 120,
  },
  icon: {
    sm: 20,
    md: 24,
    lg: 48,
    xl: 80,
  },
};

export default {
  colors,
  typography,
  spacing,
  borderRadius,
  shadows,
  animation,
  componentSizes,
};
