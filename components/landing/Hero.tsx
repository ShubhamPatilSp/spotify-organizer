'use client';
// components/landing/Hero.tsx
import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { signIn } from 'next-auth/react';

const WAVEFORM_COUNT = 42;

export default function Hero() {
  const waveRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!waveRef.current) return;
    const bars = waveRef.current.querySelectorAll('.wave-bar');
    bars.forEach((bar) => {
      const el = bar as HTMLElement;
      const h = Math.random() * 52 + 6;
      const d = (Math.random() * 1.5 + 0.4).toFixed(2);
      el.style.setProperty('--h', `${h}px`);
      el.style.setProperty('--d', `${d}s`);
    });
  }, []);

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center text-center px-6 pt-28 pb-20 overflow-hidden">
      {/* Floating music notes */}
      {['♪', '♫', '♩', '♬', '♪', '♫'].map((note, i) => (
        <span
          key={i}
          className="absolute text-spotify-green pointer-events-none select-none opacity-0"
          style={{
            left: `${[10, 20, 80, 75, 50, 35][i]}%`,
            top: `${[30, 60, 25, 70, 80, 15][i]}%`,
            fontSize: `${[24, 18, 28, 20, 16, 22][i]}px`,
            animationName: 'float-note',
            animationDuration: `${[8, 10, 9, 11, 7, 12][i]}s`,
            animationTimingFunction: 'ease-in-out',
            animationDelay: `${[0, 2, 1, 3, 4, 1.5][i]}s`,
            animationIterationCount: 'infinite',
          }}
        >
          {note}
        </span>
      ))}

      {/* Badge */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border mb-10"
        style={{
          background: 'rgba(29,185,84,0.08)',
          borderColor: 'rgba(29,185,84,0.25)',
          color: '#1DB954',
          fontSize: '13px',
          fontWeight: 500,
        }}
      >
        <span>✦</span>
        <span>AI-Powered Music Organization</span>
      </motion.div>

      {/* Title */}
      <motion.h1
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.1 }}
        className="font-display text-[clamp(52px,9vw,110px)] font-bold leading-[0.95] tracking-[-4px] mb-7"
      >
        <span className="block text-white">Your Music,</span>
        <span className="block aurora-text">Perfectly Sorted</span>
      </motion.h1>

      {/* Subtitle */}
      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.2 }}
        className="text-[var(--muted)] text-[clamp(16px,2vw,20px)] max-w-[540px] leading-relaxed mb-12 font-normal"
      >
        Connect Spotify, let Claude AI analyze your entire library, and get 10
        perfectly curated mood playlists — in under 2 minutes.
      </motion.p>

      {/* CTA Buttons */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.3 }}
        className="flex gap-4 items-center flex-wrap justify-center"
      >
        <motion.button
          onClick={() => signIn('spotify', { callbackUrl: '/dashboard' })}
          whileHover={{ scale: 1.04, y: -2 }}
          whileTap={{ scale: 0.97 }}
          className="relative px-9 py-4 bg-[#1DB954] text-black font-bold text-base rounded-full overflow-hidden transition-shadow"
          style={{ boxShadow: '0 0 0 rgba(29,185,84,0)' }}
          onMouseEnter={(e) => {
            (e.currentTarget as HTMLButtonElement).style.boxShadow =
              '0 20px 50px rgba(29,185,84,0.5)';
          }}
          onMouseLeave={(e) => {
            (e.currentTarget as HTMLButtonElement).style.boxShadow =
              '0 0 0 rgba(29,185,84,0)';
          }}
        >
          ⚡ Connect Spotify & Organize
        </motion.button>

        <motion.a
          href="#features"
          whileHover={{ scale: 1.02 }}
          className="px-9 py-4 rounded-full border font-semibold text-base text-white transition-all"
          style={{
            borderColor: 'var(--border)',
            backdropFilter: 'blur(10px)',
          }}
          onMouseEnter={(e) => {
            (e.currentTarget as HTMLAnchorElement).style.borderColor =
              'rgba(255,255,255,0.3)';
            (e.currentTarget as HTMLAnchorElement).style.background =
              'rgba(255,255,255,0.05)';
          }}
          onMouseLeave={(e) => {
            (e.currentTarget as HTMLAnchorElement).style.borderColor = 'var(--border)';
            (e.currentTarget as HTMLAnchorElement).style.background = '';
          }}
        >
          See how it works ↓
        </motion.a>
      </motion.div>

      {/* Waveform */}
      <motion.div
        ref={waveRef}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="flex items-center gap-1 mt-16"
      >
        {Array.from({ length: WAVEFORM_COUNT }).map((_, i) => (
          <div
            key={i}
            className="wave-bar w-[3px] rounded-sm bg-[#1DB954]"
            style={{
              height: '6px',
              opacity: 0.6,
              animationName: 'wave-bar',
              animationDuration: 'var(--d, 0.8s)',
              animationTimingFunction: 'ease-in-out',
              animationIterationCount: 'infinite',
              animationDirection: 'alternate',
              animationDelay: `${(i * 0.04).toFixed(2)}s`,
            }}
          />
        ))}
      </motion.div>

      {/* Scroll hint */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-[var(--muted)] text-xs"
        style={{
          animationName: 'bounce',
          animationDuration: '2s',
          animationTimingFunction: 'ease-in-out',
          animationIterationCount: 'infinite',
        }}
      >
        <span className="text-lg">↓</span>
        <span>Scroll to explore</span>
      </motion.div>
    </section>
  );
}
