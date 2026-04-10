'use client';
// components/dashboard/ProgressBar.tsx
import { motion } from 'framer-motion';

export default function ProgressBar({ progress }: { progress: number }) {
  return (
    <div className="w-full">
      <div className="flex justify-between text-sm text-[var(--muted)] mb-2">
        <span>{progress}% complete</span>
        <span>{Math.round(progress)}%</span>
      </div>
      <div className="h-1.5 rounded-full bg-[rgba(255,255,255,0.07)] overflow-hidden">
        <motion.div
          className="h-full rounded-full shimmer"
          style={{
            background: 'linear-gradient(90deg, #1DB954, #00ff88)',
          }}
          initial={{ width: 0 }}
          animate={{ width: `${progress}%` }}
          transition={{ duration: 0.4, ease: 'easeOut' }}
        />
      </div>
    </div>
  );
}
