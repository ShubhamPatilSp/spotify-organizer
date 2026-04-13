'use client';
// components/landing/CTASection.tsx
import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { signIn } from 'next-auth/react';

export default function CTASection() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });

  return (
    <div className="px-6 py-10 max-w-6xl mx-auto">
      <motion.div
        ref={ref}
        initial={{ opacity: 0, y: 24 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.7 }}
        className="relative rounded-3xl overflow-hidden text-center px-12 py-24"
        style={{
          background:
            'linear-gradient(135deg, rgba(29,185,84,0.12) 0%, rgba(124,58,237,0.08) 50%, rgba(37,99,235,0.08) 100%)',
          border: '1px solid rgba(29,185,84,0.18)',
        }}
      >
        {/* Aurora glow */}
        <div
          className="absolute -top-1/2 left-1/2 -translate-x-1/2 w-[600px] h-[600px] rounded-full pointer-events-none"
          style={{
            background:
              'radial-gradient(circle, rgba(29,185,84,0.12) 0%, transparent 70%)',
          }}
        />

        <div className="relative z-10">
          <div className="text-xs font-bold uppercase tracking-widest text-[#1DB954] mb-6">
            Start Free
          </div>
          <h2 className="font-display text-[clamp(36px,5vw,64px)] font-bold tracking-tight leading-tight mb-4">
            Ready to meet your<br />music in a new way?
          </h2>
          <p className="text-[var(--muted)] text-lg mb-10">
            No credit card. No subscription. Just your music, perfectly organized.
          </p>
          <motion.button
            onClick={() => signIn('spotify', { callbackUrl: '/dashboard' })}
            whileHover={{ scale: 1.04, y: -2 }}
            whileTap={{ scale: 0.97 }}
            className="px-12 py-5 bg-[#1DB954] text-black font-bold text-lg rounded-full"
            style={{ boxShadow: '0 0 50px rgba(29,185,84,0.4)' }}
          >
            Connect Spotify — It's Free
          </motion.button>
        </div>
      </motion.div>
    </div>
  );
}
