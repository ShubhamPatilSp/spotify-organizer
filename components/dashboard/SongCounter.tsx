'use client';
// components/dashboard/SongCounter.tsx
import { useEffect, useRef, useState } from 'react';

export default function SongCounter({ count }: { count: number }) {
  const [displayed, setDisplayed] = useState(0);
  const frameRef = useRef<number | null>(null);

  useEffect(() => {
    if (!count) return;
    const start = performance.now();
    const duration = 1200;

    function step(now: number) {
      const t = Math.min((now - start) / duration, 1);
      const ease = 1 - Math.pow(1 - t, 3);
      setDisplayed(Math.round(ease * count));
      if (t < 1) frameRef.current = requestAnimationFrame(step);
    }

    frameRef.current = requestAnimationFrame(step);
    return () => { if (frameRef.current) cancelAnimationFrame(frameRef.current); };
  }, [count]);

  return <span className="font-bold text-white">{displayed.toLocaleString()}</span>;
}
