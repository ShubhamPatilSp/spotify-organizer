'use client';
// components/dashboard/ResultsDashboard.tsx
import { motion } from 'framer-motion';
import { MOOD_CONFIG } from '@/types';
import type { MoodResults } from '@/types';

interface ResultsDashboardProps {
  results: MoodResults;
}

export default function ResultsDashboard({ results }: ResultsDashboardProps) {
  const totalSongs = Object.values(results).reduce(
    (acc, r) => acc + r.songs.length,
    0
  );

  return (
    <div>
      <div className="text-center mb-12">
        <div className="text-6xl mb-4">🎊</div>
        <h1 className="font-display text-4xl font-bold tracking-tight mb-3">
          Your playlists are ready!
        </h1>
        <p className="text-[var(--muted)] text-lg">
          {totalSongs.toLocaleString()} songs organized into{' '}
          {Object.keys(results).length} mood playlists in your Spotify
        </p>
      </div>

      <div className="grid grid-cols-5 gap-4">
        {Object.entries(results).map(([mood, data], i) => {
          const config = MOOD_CONFIG[mood as keyof typeof MOOD_CONFIG];
          if (!config) return null;

          return (
            <motion.div
              key={mood}
              initial={{ opacity: 0, y: 20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ delay: i * 0.08 }}
              className="p-5 rounded-2xl border border-[var(--border)] bg-[var(--surface2)] text-center group cursor-pointer transition-all"
              whileHover={{
                y: -4,
                scale: 1.03,
                borderColor: config.color + '66',
              }}
            >
              <div className="text-3xl mb-3">{config.emoji}</div>
              <div
                className="text-xs font-bold uppercase tracking-wider mb-1"
                style={{ color: 'var(--muted)' }}
              >
                {config.label}
              </div>
              <div className="text-3xl font-bold tracking-tight mb-0.5">
                {data.songs.length.toLocaleString()}
              </div>
              <div className="text-xs text-[var(--muted)]">songs</div>
              <a
                href={data.playlistUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="block mt-3 text-xs font-semibold transition-colors"
                style={{ color: config.color }}
                onClick={(e) => e.stopPropagation()}
              >
                Open in Spotify ↗
              </a>
            </motion.div>
          );
        })}
      </div>

      <div className="flex gap-3 justify-center mt-10">
        <button
          className="px-8 py-3.5 bg-[#1DB954] text-black font-bold rounded-full hover:scale-105 transition-transform"
          onClick={() => window.open('https://open.spotify.com', '_blank')}
        >
          Open Spotify →
        </button>
        <button
          className="px-8 py-3.5 rounded-full border border-[var(--border)] font-semibold hover:border-[rgba(255,255,255,0.3)] transition-colors"
          onClick={() => {
            const text = `Just organized ${totalSongs} songs into ${Object.keys(results).length} mood playlists with Moodify AI! 🎵`;
            navigator.clipboard.writeText(text);
          }}
        >
          Share Results
        </button>
      </div>
    </div>
  );
}
