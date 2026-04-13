'use client';
// components/landing/Features.tsx
import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { MOOD_CONFIG } from '@/types';

function BentoCard({
  children,
  className = '',
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });

  function handleMouseMove(e: React.MouseEvent<HTMLDivElement>) {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    e.currentTarget.style.setProperty('--mx', `${x}%`);
    e.currentTarget.style.setProperty('--my', `${y}%`);
  }

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 24 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay }}
      onMouseMove={handleMouseMove}
      whileHover={{ y: -4 }}
      className={`relative p-9 rounded-2xl border border-[var(--border)] bg-[var(--surface)] overflow-hidden group transition-all duration-300 hover:border-[rgba(29,185,84,0.3)] hover:shadow-[0_20px_60px_rgba(0,0,0,0.5),0_0_30px_rgba(29,185,84,0.08)] ${className}`}
    >
      {/* Mouse-follow glow */}
      <div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
        style={{
          background:
            'radial-gradient(circle at var(--mx, 50%) var(--my, 50%), rgba(29,185,84,0.07) 0%, transparent 60%)',
        }}
      />
      {children}
    </motion.div>
  );
}

export default function Features() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });

  return (
    <section id="features" ref={ref} className="max-w-6xl mx-auto px-6 py-20">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        className="mb-16"
      >
        <div className="text-xs font-bold uppercase tracking-widest text-[#1DB954] mb-4">
          ⚡ Features
        </div>
        <h2 className="font-display text-[clamp(36px,5vw,58px)] font-bold tracking-tight leading-tight mb-4">
          Everything you need.<br />Nothing you don't.
        </h2>
        <p className="text-[var(--muted)] text-lg max-w-md leading-relaxed">
          Moodify uses Claude AI to deeply understand your music and create playlists that actually match how you feel.
        </p>
      </motion.div>

      {/* Bento grid */}
      <div className="grid grid-cols-3 gap-4">
        {/* Wide card — AI */}
        <BentoCard className="col-span-2" delay={0}>
          <div className="w-12 h-12 rounded-xl bg-[rgba(29,185,84,0.12)] border border-[rgba(29,185,84,0.2)] flex items-center justify-center text-2xl mb-6">
            🤖
          </div>
          <h3 className="font-display text-xl font-bold mb-2">Claude AI Categorization</h3>
          <p className="text-[var(--muted)] text-sm leading-relaxed">
            Anthropic's Claude analyzes song names, artists, and musical context to understand the vibe — not just genre tags. Smarter than any rule-based system.
          </p>
          {/* Mini waveform */}
          <div className="flex items-end gap-[3px] h-10 mt-5">
            {Array.from({ length: 28 }).map((_, i) => {
              // Deterministic pseudo-random based on index to avoid hydration mismatch
              const height = ((Math.sin(i * 137.5) + 1) / 2) * 34 + 4;
              const duration = ((Math.cos(i * 73.3) + 1) / 2) * 0.8 + 0.4;
              return (
                <div
                  key={i}
                  className="w-[4px] rounded-sm bg-[#1DB954] opacity-60"
                  style={{
                    height: `${height.toFixed(2)}px`,
                    animationName: 'wave-bar',
                    animationDuration: `${duration.toFixed(2)}s`,
                    animationTimingFunction: 'ease-in-out',
                    animationIterationCount: 'infinite',
                    animationDirection: 'alternate',
                    animationDelay: `${(i * 0.04).toFixed(2)}s`,
                  }}
                />
              );
            })}
          </div>
        </BentoCard>

        {/* Fast */}
        <BentoCard delay={0.1}>
          <div className="w-12 h-12 rounded-xl bg-[rgba(29,185,84,0.12)] border border-[rgba(29,185,84,0.2)] flex items-center justify-center text-2xl mb-6">
            ⚡
          </div>
          <h3 className="font-display text-xl font-bold mb-2">Blazing Fast</h3>
          <p className="text-[var(--muted)] text-sm leading-relaxed">
            Process thousands of songs in batches. SSE real-time streaming shows live progress as playlists build before your eyes.
          </p>
        </BentoCard>

        {/* 10 Moods — wide */}
        <BentoCard className="col-span-2" delay={0.15}>
          <div className="w-12 h-12 rounded-xl bg-[rgba(29,185,84,0.12)] border border-[rgba(29,185,84,0.2)] flex items-center justify-center text-2xl mb-6">
            🎭
          </div>
          <h3 className="font-display text-xl font-bold mb-2">10 Mood Playlists</h3>
          <p className="text-[var(--muted)] text-sm leading-relaxed mb-4">
            Expertly curated mood categories covering every emotion and moment.
          </p>
          <div className="flex flex-wrap gap-2">
            {Object.values(MOOD_CONFIG).map((config) => (
              <span
                key={config.key}
                className="text-xs px-3 py-1 rounded-full border font-medium"
                style={{
                  color: config.color,
                  borderColor: config.color + '44',
                  background: config.color + '18',
                }}
              >
                {config.emoji} {config.label}
              </span>
            ))}
          </div>
        </BentoCard>

        {/* Secure */}
        <BentoCard delay={0.2}>
          <div className="w-12 h-12 rounded-xl bg-[rgba(29,185,84,0.12)] border border-[rgba(29,185,84,0.2)] flex items-center justify-center text-2xl mb-6">
            🔒
          </div>
          <h3 className="font-display text-xl font-bold mb-2">Private & Secure</h3>
          <p className="text-[var(--muted)] text-sm leading-relaxed">
            OAuth-only access. We never store your music data or credentials. Everything processed in real-time.
          </p>
        </BentoCard>

        {/* Native */}
        <BentoCard delay={0.25}>
          <div className="w-12 h-12 rounded-xl bg-[rgba(29,185,84,0.12)] border border-[rgba(29,185,84,0.2)] flex items-center justify-center text-2xl mb-6">
            🎧
          </div>
          <h3 className="font-display text-xl font-bold mb-2">Spotify Native</h3>
          <p className="text-[var(--muted)] text-sm leading-relaxed">
            Playlists created directly in your Spotify account. Open, share, and enjoy them instantly.
          </p>
        </BentoCard>

        {/* Live progress */}
        <BentoCard delay={0.3}>
          <div className="w-12 h-12 rounded-xl bg-[rgba(29,185,84,0.12)] border border-[rgba(29,185,84,0.2)] flex items-center justify-center text-2xl mb-6">
            📊
          </div>
          <h3 className="font-display text-xl font-bold mb-2">Live Progress</h3>
          <p className="text-[var(--muted)] text-sm leading-relaxed">
            Watch songs get sorted in real-time with Server-Sent Events. See your playlists building live.
          </p>
        </BentoCard>
      </div>
    </section>
  );
}
