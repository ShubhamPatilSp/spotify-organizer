'use client';
// app/dashboard/page.tsx
import { useEffect, useState } from 'react';
import { useSession, signOut } from 'next-auth/react';
import { redirect } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { useStore } from '@/store/useStore';
import { MOOD_CONFIG } from '@/types';
import type { MoodCategory } from '@/types';
import ProgressBar from '@/components/dashboard/ProgressBar';
import MoodCard from '@/components/dashboard/MoodCard';
import ResultsDashboard from '@/components/dashboard/ResultsDashboard';
import SongCounter from '@/components/dashboard/SongCounter';

export default function DashboardPage() {
  const { data: session, status } = useSession();
  const [isStarting, setIsStarting] = useState(false);
  const {
    songs, status: orgStatus, progress, currentBatch, totalBatches,
    sortedCount, moodCounts, liveFeed, results,
    setSongs, setStatus, setProgress, setBatchInfo,
    incrementMoodCount, addFeedItem, setResults, setError, reset,
  } = useStore();

  useEffect(() => {
    if (status === 'unauthenticated') redirect('/');
  }, [status]);

  async function fetchSongs() {
    setStatus('fetching');
    try {
      const res = await fetch('/api/songs');
      const data = await res.json();
      setSongs(data.songs);
      setStatus('idle');
    } catch {
      setError('Failed to fetch songs');
    }
  }

  useEffect(() => {
    if (session) fetchSongs();
  }, [session]);

  async function startOrganizing() {
    if (!songs.length || isStarting) return;
    setIsStarting(true);
    setStatus('organizing');
    reset();
    setSongs(songs); // re-set after reset

    try {
      const res = await fetch('/api/organize', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ songs }),
      });

      if (!res.body) throw new Error('No response body');

      const reader = res.body.getReader();
      const decoder = new TextDecoder();

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        const text = decoder.decode(value);
        const lines = text.split('\n');

        for (const line of lines) {
          if (!line.startsWith('data: ')) continue;
          try {
            const event = JSON.parse(line.slice(6));
            handleSSEEvent(event);
          } catch { /* ignore parse errors */ }
        }
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unknown error');
    } finally {
      setIsStarting(false);
    }
  }

  function handleSSEEvent(event: Record<string, unknown>) {
    switch (event.type) {
      case 'progress':
        if (typeof event.batch === 'number' && typeof event.totalBatches === 'number') {
          setBatchInfo(event.batch, event.totalBatches);
        }
        if (typeof event.progress === 'number') {
          setProgress(event.progress);
        }
        break;
      case 'song':
        incrementMoodCount(event.mood as MoodCategory);
        addFeedItem({
          songName: event.songName as string,
          artist: event.artist as string,
          mood: event.mood as MoodCategory,
        });
        break;
      case 'complete':
        setResults(event.results as Parameters<typeof setResults>[0]);
        triggerConfetti();
        break;
      case 'error':
        setError(event.message as string);
        break;
    }
  }

  function triggerConfetti() {
    import('canvas-confetti').then(({ default: confetti }) => {
      confetti({
        particleCount: 200,
        spread: 100,
        origin: { y: 0.5 },
        colors: ['#1DB954', '#a855f7', '#f43f5e', '#f59e0b', '#22d3ee'],
      });
    });
  }

  if (status === 'loading') {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="w-8 h-8 border-2 border-[#1DB954] border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[var(--black)]">
      {/* Navbar */}
      <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-10 py-5 border-b border-[var(--border)] bg-[rgba(8,8,8,0.8)] backdrop-blur-xl">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-[#1DB954] rounded-full flex items-center justify-center glow-pulse">
            <SpotifyIcon />
          </div>
          <span className="font-display font-bold text-lg">Moodify</span>
        </div>
        <div className="flex items-center gap-4">
          {session?.user?.image && (
            <img
              src={session.user.image}
              alt="avatar"
              className="w-8 h-8 rounded-full border border-[var(--border)]"
            />
          )}
          <span className="text-sm text-[var(--muted)]">{session?.user?.name}</span>
          <button
            onClick={() => signOut({ callbackUrl: '/' })}
            className="text-sm text-[var(--muted)] hover:text-white transition-colors"
          >
            Sign out
          </button>
        </div>
      </nav>

      <div className="max-w-5xl mx-auto px-6 pt-28 pb-20">
        <AnimatePresence mode="wait">
          {/* IDLE / READY STATE */}
          {(orgStatus === 'idle' || orgStatus === 'fetching') && (
            <motion.div
              key="idle"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
            >
              <div className="text-center mb-14">
                <div className="text-6xl mb-4">🎵</div>
                <h1 className="font-display text-4xl font-bold tracking-tight mb-3">
                  Welcome back, {session?.user?.name?.split(' ')[0]} 👋
                </h1>
                <p className="text-[var(--muted)] text-lg">
                  {orgStatus === 'fetching' ? (
                    'Fetching your library...'
                  ) : (
                    <>
                      <SongCounter count={songs.length} /> liked songs ready to organize
                    </>
                  )}
                </p>
              </div>

              {orgStatus === 'idle' && songs.length > 0 && (
                <div className="text-center mb-16">
                  <motion.button
                    onClick={startOrganizing}
                    whileHover={{ scale: 1.04, y: -2 }}
                    whileTap={{ scale: 0.97 }}
                    className="px-12 py-5 bg-[#1DB954] text-black font-bold text-lg rounded-full"
                    style={{ boxShadow: '0 0 40px rgba(29,185,84,0.4)' }}
                  >
                    ⚡ Start Organizing
                  </motion.button>
                  <p className="text-[var(--muted)] text-sm mt-3">
                    Takes ~{Math.ceil(songs.length / 60 * 2)} minutes for {songs.length.toLocaleString()} songs
                  </p>
                </div>
              )}

              {/* Mood preview grid */}
              <div className="grid grid-cols-5 gap-3">
                {Object.values(MOOD_CONFIG).map((config, i) => (
                  <motion.div
                    key={config.key}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.06 }}
                    className="p-4 rounded-2xl border border-[var(--border)] bg-[var(--surface)] text-center"
                  >
                    <div className="text-2xl mb-2">{config.emoji}</div>
                    <div className="text-xs font-bold uppercase tracking-wide text-[var(--muted)]">
                      {config.label.split('&')[0].trim()}
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}

          {/* ORGANIZING STATE */}
          {orgStatus === 'organizing' && (
            <motion.div
              key="organizing"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
            >
              <div className="mb-8">
                <div className="flex items-center justify-between mb-2">
                  <h2 className="font-display text-2xl font-bold">
                    Organizing your library...
                  </h2>
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-[#1DB954] rounded-full animate-pulse" />
                    <span className="text-sm text-[#1DB954] font-semibold">Live</span>
                  </div>
                </div>
                <p className="text-[var(--muted)] text-sm">
                  Analyzing batch {currentBatch} of {totalBatches}...
                  · {sortedCount.toLocaleString()} songs sorted
                </p>
              </div>

              <ProgressBar progress={progress} />

              <div className="grid grid-cols-5 gap-3 mt-8">
                {Object.values(MOOD_CONFIG).map((config) => (
                  <MoodCard
                    key={config.key}
                    config={config}
                    count={moodCounts[config.key]}
                    total={sortedCount}
                  />
                ))}
              </div>

              {/* Live feed */}
              <div
                className="mt-6 rounded-2xl border border-[var(--border)] bg-[var(--surface2)] p-4 h-44 overflow-hidden relative"
              >
                <div className="text-xs font-bold uppercase tracking-wider text-[var(--muted)] mb-3">
                  Live categorization
                </div>
                <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-[var(--surface2)] to-transparent z-10 pointer-events-none" />
                <AnimatePresence initial={false}>
                  {liveFeed.slice(0, 8).map((item) => (
                    <motion.div
                      key={item.id}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      className="flex items-center gap-3 py-2 border-b border-[rgba(255,255,255,0.04)] text-sm"
                    >
                      <div
                        className="w-2 h-2 rounded-full flex-shrink-0"
                        style={{ background: MOOD_CONFIG[item.mood]?.color }}
                      />
                      <span className="font-medium flex-1 truncate">
                        {item.songName}
                        <span className="text-[var(--muted)] font-normal"> — {item.artist}</span>
                      </span>
                      <span className="text-lg">{MOOD_CONFIG[item.mood]?.emoji}</span>
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>
            </motion.div>
          )}

          {/* DONE STATE */}
          {orgStatus === 'done' && results && (
            <motion.div
              key="done"
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
            >
              <ResultsDashboard results={results} />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

function SpotifyIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="#000">
      <path d="M12 0C5.4 0 0 5.4 0 12s5.4 12 12 12 12-5.4 12-12S18.66 0 12 0zm5.521 17.34c-.24.359-.66.48-1.021.24-2.82-1.74-6.36-2.101-10.561-1.141-.418.122-.779-.179-.899-.539-.12-.421.18-.78.54-.9 4.56-1.021 8.52-.6 11.64 1.32.42.18.479.659.301 1.02zm1.44-3.3c-.301.42-.841.6-1.262.3-3.239-1.98-8.159-2.58-11.939-1.38-.479.12-1.02-.12-1.14-.6-.12-.48.12-1.021.6-1.141C9.6 9.9 15 10.561 18.72 12.84c.361.181.54.78.241 1.2zm.12-3.36C15.24 8.4 8.82 8.16 5.16 9.301c-.6.179-1.2-.181-1.38-.721-.18-.601.18-1.2.72-1.381 4.26-1.26 11.28-1.02 15.721 1.621.539.3.719 1.02.419 1.56-.299.421-1.02.599-1.559.3z"/>
    </svg>
  );
}
