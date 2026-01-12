// Color constants for the app
export const COLORS = {
  // Dark Theme (Primary)
  dark: {
    background: '#0F172A',
    surface: '#1E293B',
    card: '#334155',
    primary: '#38BDF8',
    secondary: '#818CF8',
    accent: '#F472B6',
    text: '#F8FAFC',
    textSecondary: '#94A3B8',
    border: '#475569',
    error: '#EF4444',
    success: '#10B981',
    favorite: '#EC4899',
  },

  // Light Theme
  light: {
    background: '#F8FAFC',
    surface: '#FFFFFF',
    card: '#F1F5F9',
    primary: '#0EA5E9',
    secondary: '#6366F1',
    accent: '#EC4899',
    text: '#0F172A',
    textSecondary: '#64748B',
    border: '#E2E8F0',
    error: '#DC2626',
    success: '#059669',
    favorite: '#EC4899',
  },

  // Additional theme variants
  ocean: {
    background: '#0C1B2E',
    surface: '#1A2F47',
    card: '#2A4560',
    primary: '#00D4FF',
    secondary: '#00A8CC',
    accent: '#FFB800',
    text: '#E8F4F8',
    textSecondary: '#8BA7BC',
    border: '#3A5570',
    error: '#FF6B6B',
    success: '#51CF66',
    favorite: '#FF6B9D',
  },

  purple: {
    background: '#1A0B2E',
    surface: '#2D1B4E',
    card: '#3F2C5F',
    primary: '#A78BFA',
    secondary: '#C084FC',
    accent: '#F0ABFC',
    text: '#F3E8FF',
    textSecondary: '#C4B5FD',
    border: '#4F3C6F',
    error: '#F87171',
    success: '#34D399',
    favorite: '#F472B6',
  },
};

export type ThemeName = keyof typeof COLORS;
export type ColorScheme = typeof COLORS[ThemeName];
