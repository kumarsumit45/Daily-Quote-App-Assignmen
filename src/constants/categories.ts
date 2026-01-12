// Quote categories
export const CATEGORIES = [
  { id: 'motivation', name: 'Motivation', icon: '🔥' },
  { id: 'love', name: 'Love', icon: '❤️' },
  { id: 'success', name: 'Success', icon: '🏆' },
  { id: 'wisdom', name: 'Wisdom', icon: '🧠' },
  { id: 'humor', name: 'Humor', icon: '😄' },
  { id: 'life', name: 'Life', icon: '🌟' },
  { id: 'inspirational', name: 'Inspirational', icon: '✨' },
  { id: 'happiness', name: 'Happiness', icon: '😊' },
] as const;

export type CategoryId = typeof CATEGORIES[number]['id'];
