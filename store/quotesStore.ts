import { create } from 'zustand';

export interface Quote {
  id: string;
  text: string;
  author: string;
  bio: string;
}

interface QuotesStore {
  currentQuote: Quote | null;
  favorites: Quote[];
  addToFavorites: (quote: Quote) => void;
  removeFromFavorites: (quoteId: string) => void;
  isFavorite: (quoteId: string) => boolean;
  setCurrentQuote: (quote: Quote) => void;
}

export const useQuotesStore = create<QuotesStore>((set, get) => ({
  currentQuote: null,
  favorites: [],

  addToFavorites: (quote) => {
    const { favorites } = get();
    if (!favorites.find(fav => fav.id === quote.id)) {
      set({ favorites: [...favorites, quote] });
    }
  },

  removeFromFavorites: (quoteId) => {
    const { favorites } = get();
    set({ favorites: favorites.filter(fav => fav.id !== quoteId) });
  },

  isFavorite: (quoteId) => {
    const { favorites } = get();
    return favorites.some(fav => fav.id === quoteId);
  },

  setCurrentQuote: (quote) => {
    set({ currentQuote: quote });
  },
}));
