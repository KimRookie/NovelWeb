import { MOCK_NOVELS } from './mock';
import type { Novel, Episode } from './mock';

// Utility to handle localStorage
export const getStorage = <T>(key: string, defaultValue: T): T => {
  try {
    const item = localStorage.getItem(key);
    return item ? JSON.parse(item) : defaultValue;
  } catch {
    return defaultValue;
  }
};

export const setStorage = <T>(key: string, value: T) => {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (e) {
    console.error('Error saving to localStorage', e);
  }
};

// Store definitions
export interface ReadingProgress {
  novelId: string;
  episodeId: string;
  episodeIndex: number;
  timestamp: number;
}

const FAVORITES_KEY = 'novel_favorites';
const THEME_KEY = 'app_theme';

export type ThemeType = 'dark' | 'comfort';

export const getTheme = (): ThemeType => {
  return (getStorage(THEME_KEY, 'dark') as ThemeType);
};

export const setTheme = (theme: ThemeType) => {
  setStorage(THEME_KEY, theme);
  document.documentElement.setAttribute('data-theme', theme);
};

export const getFavorites = (): string[] => getStorage(FAVORITES_KEY, []);
export const toggleFavorite = (novelId: string): boolean => {
  const current = getFavorites();
  const index = current.indexOf(novelId);
  let newFavorites;
  if (index > -1) {
    newFavorites = current.filter(id => id !== novelId);
  } else {
    newFavorites = [...current, novelId];
  }
  setStorage('novel_favorites', newFavorites);
  return index === -1;
};

// Writer (Author) Features
const MY_NOVELS_KEY = 'novelweb_my_novels';

export const getMyNovels = (): Novel[] => {
  return getStorage<Novel[]>(MY_NOVELS_KEY, []);
};

export const saveMyNovel = (novel: Novel) => {
  const current = getMyNovels();
  const existingIdx = current.findIndex(n => n.id === novel.id);
  
  if (existingIdx > -1) {
    current[existingIdx] = novel;
  } else {
    current.unshift(novel); // Prepend new novels
  }
  setStorage(MY_NOVELS_KEY, current);
};

export const deleteMyNovel = (novelId: string) => {
  const current = getMyNovels();
  const updated = current.filter(n => n.id !== novelId);
  setStorage(MY_NOVELS_KEY, updated);
};

export const deleteMyEpisode = (novelId: string, episodeId: string) => {
  const current = getMyNovels();
  const novel = current.find(n => n.id === novelId);
  if (!novel) return;

  novel.episodes = novel.episodes.filter(e => e.id !== episodeId);
  setStorage(MY_NOVELS_KEY, current);
};

export const saveMyEpisode = (novelId: string, episode: Episode) => {
  const current = getMyNovels();
  const novel = current.find(n => n.id === novelId);
  if (!novel) return;

  const existingIdx = novel.episodes.findIndex(e => e.id === episode.id);
  if (existingIdx > -1) {
    novel.episodes[existingIdx] = episode;
  } else {
    novel.episodes.push(episode);
  }
  
  // Sort episodes by publishedAt desc
  novel.episodes.sort((a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime());
  
  setStorage(MY_NOVELS_KEY, current);
};

export type ReadingHistoryMap = Record<string, ReadingProgress>;

export const getReadingHistory = (): ReadingHistoryMap => getStorage('novel_history_map', {});

export const getReadingHistoryArray = (): ReadingProgress[] => {
  const historyMap = getReadingHistory();
  return Object.values(historyMap).sort((a, b) => b.timestamp - a.timestamp);
};

export const updateReadingHistory = (novelId: string, episodeId: string, episodeIndex: number) => {
  const historyMap = getReadingHistory();
  historyMap[novelId] = { novelId, episodeId, episodeIndex, timestamp: Date.now() };
  setStorage('novel_history_map', historyMap);
};
