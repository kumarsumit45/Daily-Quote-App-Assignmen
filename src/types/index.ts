import { CategoryId } from '../constants/categories';
import { ThemeName, FontSizeName } from '../constants/config';

// User types
export interface User {
  id: string;
  email: string;
  name?: string;
  avatar_url?: string;
  created_at: string;
}

// Quote types
export interface Quote {
  id: string;
  text: string;
  author: string;
  category: CategoryId;
  bio?: string;
  created_at: string;
}

// Favorite types
export interface Favorite {
  id: string;
  user_id: string;
  quote_id: string;
  created_at: string;
  quote?: Quote;
}

// Collection types
export interface Collection {
  id: string;
  user_id: string;
  name: string;
  description?: string;
  created_at: string;
  updated_at: string;
}

export interface CollectionQuote {
  id: string;
  collection_id: string;
  quote_id: string;
  created_at: string;
  quote?: Quote;
}

// Settings types
export interface UserSettings {
  user_id: string;
  theme: ThemeName;
  font_size: FontSizeName;
  notification_enabled: boolean;
  notification_time: string; // Format: "HH:MM"
  updated_at: string;
}

// Quote of the Day types
export interface QuoteOfTheDay {
  id: string;
  quote_id: string;
  date: string;
  quote?: Quote;
}

// Auth types
export interface AuthState {
  user: User | null;
  session: any | null;
  loading: boolean;
}

// API Response types
export interface ApiResponse<T> {
  data: T | null;
  error: Error | null;
}

// Pagination types
export interface PaginatedResponse<T> {
  data: T[];
  count: number;
  page: number;
  hasMore: boolean;
}
