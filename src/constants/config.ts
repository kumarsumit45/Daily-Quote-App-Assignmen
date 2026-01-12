// App configuration
export const APP_CONFIG = {
  name: 'QuoteVault',
  version: '1.0.0',
  quotesPerPage: 10,
  maxCollectionNameLength: 50,
  maxCollections: 20,
  notificationTime: { hour: 9, minute: 0 }, // Default notification time
  cacheExpiration: 24 * 60 * 60 * 1000, // 24 hours in milliseconds
};

// Font sizes
export const FONT_SIZES = {
  small: {
    quote: 16,
    author: 12,
    body: 14,
  },
  medium: {
    quote: 20,
    author: 14,
    body: 16,
  },
  large: {
    quote: 24,
    author: 16,
    body: 18,
  },
};

export type FontSizeName = keyof typeof FONT_SIZES;
