export const COLORS = {
  primary: '#6C63FF',
  primaryDark: '#5A52D5',
  primaryLight: '#8B85FF',
  secondary: '#FF6B6B',
  accent: '#4ECDC4',
  success: '#2ED573',
  warning: '#FFA502',
  danger: '#FF4757',

  // Neutrals
  white: '#FFFFFF',
  background: '#F8F9FE',
  card: '#FFFFFF',
  text: '#1A1A2E',
  textSecondary: '#6B7280',
  textLight: '#9CA3AF',
  border: '#E5E7EB',
  shadow: '#000000',

  // Gradients
  gradientStart: '#6C63FF',
  gradientEnd: '#4ECDC4',

  // Categories
  food: '#FF6B6B',
  transport: '#4ECDC4',
  shopping: '#FFA502',
  entertainment: '#A855F7',
  bills: '#3B82F6',
  health: '#2ED573',
  education: '#F97316',
  other: '#6B7280',

  income: '#2ED573',
  expense: '#FF4757',
};

export const SIZES = {
  // Global sizes
  base: 8,
  font: 14,
  radius: 16,
  radiusSmall: 8,
  radiusLarge: 24,
  padding: 16,
  paddingSmall: 8,
  paddingLarge: 24,

  // Font sizes
  h1: 32,
  h2: 24,
  h3: 20,
  h4: 16,
  body: 14,
  caption: 12,
  small: 10,
};

export const FONTS = {
  h1: { fontSize: SIZES.h1, fontWeight: '700', color: COLORS.text },
  h2: { fontSize: SIZES.h2, fontWeight: '700', color: COLORS.text },
  h3: { fontSize: SIZES.h3, fontWeight: '600', color: COLORS.text },
  h4: { fontSize: SIZES.h4, fontWeight: '600', color: COLORS.text },
  body: { fontSize: SIZES.body, fontWeight: '400', color: COLORS.text },
  caption: { fontSize: SIZES.caption, fontWeight: '400', color: COLORS.textSecondary },
  small: { fontSize: SIZES.small, fontWeight: '400', color: COLORS.textLight },
};

export const SHADOWS = {
  small: {
    shadowColor: COLORS.shadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 2,
  },
  medium: {
    shadowColor: COLORS.shadow,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.12,
    shadowRadius: 8,
    elevation: 4,
  },
  large: {
    shadowColor: COLORS.shadow,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.16,
    shadowRadius: 16,
    elevation: 8,
  },
};

export const CATEGORIES = [
  { id: 'food', name: 'Food & Dining', icon: 'restaurant', color: COLORS.food },
  { id: 'transport', name: 'Transport', icon: 'car', color: COLORS.transport },
  { id: 'shopping', name: 'Shopping', icon: 'cart', color: COLORS.shopping },
  { id: 'entertainment', name: 'Entertainment', icon: 'game-controller', color: COLORS.entertainment },
  { id: 'bills', name: 'Bills & Utilities', icon: 'receipt', color: COLORS.bills },
  { id: 'health', name: 'Health', icon: 'fitness', color: COLORS.health },
  { id: 'education', name: 'Education', icon: 'school', color: COLORS.education },
  { id: 'other', name: 'Other', icon: 'ellipsis-horizontal', color: COLORS.other },
];
