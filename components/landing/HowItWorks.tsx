'use client';
// components/landing/HowItWorks.tsx
import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

const STEPS = [
  {
    num: '01',
    emoji: '🔌',
    title: 'Connect Spotify',
    desc: 'Sign in with your Spotify account via secure OAuth. We request only the permissions we need — read liked songs and create playlists.',
  },
  {
    num: '02',
    emoji: '🤖',
    title: 'AI Analyzes',
    desc: "Claude AI processes your entire library in batches of 20, understanding the mood and energy of each song with deep musical knowledge.",
  },
  {
    num: '03',
    emoji: '🎉',
    title: 'Playlists Created',
    desc: '10 perfectly curated mood playlists appear directly in your Spotify, ready to play instantly. No manual sorting ever again.',
  },
];

export function HowItWorks() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });

  return (
    <section id="how-it-works" ref={ref} className="max-w-6xl mx-auto px-6 py-20">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        className="text-center mb-16"
      >
        <div className="text-xs font-bold uppercase tracking-widest text-[#1DB954] mb-4">
          How It Works
        </div>
        <h2 className="font-display text-[clamp(36px,5vw,58px)] font-bold tracking-tight">
          Three steps to musical bliss
        </h2>
      </motion.div>

      <div className="grid grid-cols-3 gap-4 relative">
        {/* Connector line */}
        <div
          className="absolute top-[52px] left-[20%] right-[20%] h-px opacity-30"
          style={{ background: 'linear-gradient(90deg, transparent, #1DB954, #1DB954, transparent)' }}
        />

        {STEPS.map((step, i) => (
          <motion.div
            key={step.num}
            initial={{ opacity: 0, y: 24 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: i * 0.12 }}
            className="p-10 rounded-2xl border border-[var(--border)] bg-[var(--surface)] text-center"
          >
            <div
              className="w-14 h-14 rounded-full mx-auto mb-6 flex items-center justify-center text-[#1DB954] font-display font-bold text-xl relative z-10"
              style={{
                background: 'rgba(29,185,84,0.1)',
                border: '1px solid rgba(29,185,84,0.25)',
              }}
            >
              {step.num}
            </div>
            <div className="text-3xl mb-4">{step.emoji}</div>
            <h3 className="font-display text-xl font-bold mb-3">{step.title}</h3>
            <p className="text-[var(--muted)] text-sm leading-relaxed">{step.desc}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

export default HowItWorks;
