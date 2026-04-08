// types/index.ts

export interface Song {
  id: string;
  name: string;
  artist: string;
  album: string;
  image: string;
  uri: string;
}

export type MoodCategory =
  | 'Party'
  | 'Sad'
  | 'Romantic'
  | 'Rap'
  | 'Chill'
  | 'Workout'
  | 'LateNight'
  | 'Rock'
  | 'Devotional'
  | 'Regional';

export interface MoodConfig {
  key: MoodCategory;
  label: string;
  emoji: string;
  color: string;
  gradient: string;
  description: string;
}

export const MOOD_CONFIG: Record<MoodCategory, MoodConfig> = {
  Party: {
    key: 'Party',
    label: 'Party & Dance',
    emoji: '🎉',
    color: '#a855f7',
    gradient: 'from-purple-600 to-pink-600',
    description: 'High-energy anthems for the dance floor',
  },
  Sad: {
    key: 'Sad',
    label: 'Sad & Emotional',
    emoji: '😢',
    color: '#f43f5e',
    gradient: 'from-rose-600 to-red-600',
    description: 'Songs that feel every emotion deeply',
  },
  Romantic: {
    key: 'Romantic',
    label: 'Romantic & Love',
    emoji: '💕',
    color: '#ec4899',
    gradient: 'from-pink-600 to-rose-600',
    description: 'Tender melodies for love and connection',
  },
  Rap: {
    key: 'Rap',
    label: 'Rap & Hip-Hop',
    emoji: '🎤',
    color: '#f59e0b',
    gradient: 'from-amber-600 to-yellow-600',
    description: 'Bars, beats, and hip-hop culture',
  },
  Chill: {
    key: 'Chill',
    label: 'Chill & Relax',
    emoji: '😌',
    color: '#22d3ee',
    gradient: 'from-cyan-600 to-sky-600',
    description: 'Mellow vibes for unwinding',
  },
  Workout: {
    key: 'Workout',
    label: 'Workout & Energy',
    emoji: '💪',
    color: '#ef4444',
    gradient: 'from-red-600 to-orange-600',
    description: 'Maximum energy for peak performance',
  },
  LateNight: {
    key: 'LateNight',
    label: 'Late Night Vibes',
    emoji: '🌙',
    color: '#8b5cf6',
    gradient: 'from-violet-600 to-purple-600',
    description: 'Music for quiet, dark hours',
  },
  Rock: {
    key: 'Rock',
    label: 'Rock & Indie',
    emoji: '🎸',
    color: '#f97316',
    gradient: 'from-orange-600 to-amber-600',
    description: 'Guitar-driven raw energy',
  },
  Devotional: {
    key: 'Devotional',
    label: 'Devotional & Spiritual',
    emoji: '🕉️',
    color: '#84cc16',
    gradient: 'from-lime-600 to-green-600',
    description: 'Sacred music for the soul',
  },
  Regional: {
    key: 'Regional',
    label: 'Regional & Folk',
    emoji: '🌍',
    color: '#06b6d4',
    gradient: 'from-cyan-600 to-teal-600',
    description: 'Cultural roots and folk traditions',
  },
};

export interface MoodResults {
  [key: string]: {
    songs: Song[];
    playlistId: string;
    playlistUrl: string;
  };
}

export interface OrganizeProgress {
  type: 'progress' | 'song' | 'playlist' | 'complete' | 'error';
  batch?: number;
  totalBatches?: number;
  songName?: string;
  artist?: string;
  mood?: MoodCategory;
  playlistName?: string;
  playlistUrl?: string;
  moodCounts?: Record<MoodCategory, number>;
  results?: MoodResults;
  message?: string;
}

export interface SpotifySession {
  accessToken: string;
  user: {
    name: string;
    image: string;
    id: string;
  };
}
