"use client";

import { useEffect, useState } from "react";

export function useAnimatedCounter(
  target: number,
  inView: boolean,
  duration = 2000
) {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    if (!inView) return;

    let startTime: number | null = null;
    let raf: number;

    const animate = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const elapsed = timestamp - startTime;
      const progress = Math.min(elapsed / duration, 1);

      // ease-out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      setCurrent(Math.round(eased * target));

      if (progress < 1) {
        raf = requestAnimationFrame(animate);
      }
    };

    raf = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(raf);
  }, [target, inView, duration]);

  return current;
}
