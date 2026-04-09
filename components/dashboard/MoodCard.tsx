'use client';
// components/dashboard/MoodCard.tsx
import { motion } from 'framer-motion';
import type { MoodConfig } from '@/types';

interface MoodCardProps {
  config: MoodConfig;
  count: number;
  total: number;
}

export default function MoodCard({ config, count, total }: MoodCardProps) {
  const pct = total > 0 ? (count / total) * 100 : 0;

  return (
    <motion.div
      layout
      className="p-4 rounded-2xl border border-[var(--border)] bg-[var(--surface2)] text-center transition-colors"
      whileHover={{ y: -2, borderColor: 'rgba(29,185,84,0.3)' }}
    >
      <div className="text-2xl mb-2">{config.emoji}</div>
      <div
        className="text-xs font-bold uppercase tracking-wider mb-1"
        style={{ color: 'var(--muted)' }}
      >
        {config.label.split(' ')[0]}
      </div>
      <motion.div
        className="text-2xl font-bold tracking-tight"
        key={count}
        initial={{ scale: 1.2, color: config.color }}
        animate={{ scale: 1, color: '#f5f5f5' }}
        transition={{ duration: 0.3 }}
      >
        {count.toLocaleString()}
      </motion.div>
      <div className="h-0.5 rounded-full bg-[rgba(255,255,255,0.07)] mt-2.5 overflow-hidden">
        <motion.div
          className="h-full rounded-full"
          style={{ background: config.color }}
          initial={{ width: 0 }}
          animate={{ width: `${pct}%` }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
        />
      </div>
    </motion.div>
  );
}
