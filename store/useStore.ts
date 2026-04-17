// store/useStore.ts
import { create } from 'zustand';
import type { Song, MoodCategory, MoodResults } from '@/types';

export type OrganizerStatus = 'idle' | 'fetching' | 'organizing' | 'done' | 'error';

interface LiveFeedItem {
  id: string;
  songName: string;
  artist: string;
  mood: MoodCategory;
  timestamp: number;
}

interface OrganizerStore {
  // State
  songs: Song[];
  status: OrganizerStatus;
  progress: number;
  totalBatches: number;
  currentBatch: number;
  sortedCount: number;
  moodCounts: Record<MoodCategory, number>;
  liveFeed: LiveFeedItem[];
  results: MoodResults | null;
  error: string | null;

  // Actions
  setSongs: (songs: Song[]) => void;
  setStatus: (status: OrganizerStatus) => void;
  setProgress: (progress: number) => void;
  setBatchInfo: (current: number, total: number) => void;
  incrementMoodCount: (mood: MoodCategory) => void;
  addFeedItem: (item: Omit<LiveFeedItem, 'id' | 'timestamp'>) => void;
  setResults: (results: MoodResults) => void;
  setError: (error: string) => void;
  reset: () => void;
}

const initialMoodCounts = (): Record<MoodCategory, number> => ({
  Party: 0, Sad: 0, Romantic: 0, Rap: 0, Chill: 0,
  Workout: 0, LateNight: 0, Rock: 0, Devotional: 0, Regional: 0,
});

export const useStore = create<OrganizerStore>((set) => ({
  songs: [],
  status: 'idle',
  progress: 0,
  totalBatches: 0,
  currentBatch: 0,
  sortedCount: 0,
  moodCounts: initialMoodCounts(),
  liveFeed: [],
  results: null,
  error: null,

  setSongs: (songs) => set({ songs }),
  setStatus: (status) => set({ status }),
  setProgress: (progress) => set({ progress }),
  setBatchInfo: (currentBatch, totalBatches) => set({ currentBatch, totalBatches }),

  incrementMoodCount: (mood) =>
    set((state) => ({
      moodCounts: {
        ...state.moodCounts,
        [mood]: state.moodCounts[mood] + 1,
      },
      sortedCount: state.sortedCount + 1,
    })),

  addFeedItem: (item) =>
    set((state) => ({
      liveFeed: [
        { ...item, id: Math.random().toString(36).slice(2), timestamp: Date.now() },
        ...state.liveFeed.slice(0, 19), // Keep last 20
      ],
    })),

  setResults: (results) => set({ results, status: 'done', progress: 100 }),
  setError: (error) => set({ error, status: 'error' }),

  reset: () =>
    set({
      songs: [],
      status: 'idle',
      progress: 0,
      totalBatches: 0,
      currentBatch: 0,
      sortedCount: 0,
      moodCounts: initialMoodCounts(),
      liveFeed: [],
      results: null,
      error: null,
    }),
}));
