import { useEffect, useState } from 'react';

function getInitialVisibleCount(totalItems, active) {
  if (typeof window === 'undefined') return totalItems;
  if (!active) return 0;
  if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return totalItems;
  return Math.min(1, totalItems);
}

export default function useStaggeredCount(itemCount, active = true, interval = 80, resetKey = itemCount) {
  const totalItems = Math.max(0, itemCount);
  const initialVisibleCount = getInitialVisibleCount(totalItems, active);
  const [visibleCount, setVisibleCount] = useState(() => {
    return { key: resetKey, count: initialVisibleCount };
  });
  const currentVisibleCount = visibleCount.key === resetKey
    ? (active ? Math.max(1, visibleCount.count) : 0)
    : initialVisibleCount;

  useEffect(() => {
    if (!active) {
      setVisibleCount({ key: resetKey, count: 0 });
      return undefined;
    }

    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
      setVisibleCount({ key: resetKey, count: totalItems });
      return undefined;
    }

    setVisibleCount({ key: resetKey, count: Math.min(1, totalItems) });
    if (totalItems <= 1) return undefined;

    let nextCount = 1;
    const timerId = window.setInterval(() => {
      nextCount += 1;
      setVisibleCount({ key: resetKey, count: Math.min(nextCount, totalItems) });

      if (nextCount >= totalItems) {
        window.clearInterval(timerId);
      }
    }, interval);

    return () => window.clearInterval(timerId);
  }, [active, interval, resetKey, totalItems]);

  return Math.min(currentVisibleCount, totalItems);
}
