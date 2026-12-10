"use client";

import { useEffect, useRef, useState } from "react";

export function CountUp({ value }: { value: string }) {
  const match = value.match(/^(\D*)([\d,]+)(.*)$/);
  const target = match ? Number(match[2].replaceAll(",", "")) : null;
  const elementRef = useRef<HTMLSpanElement>(null);
  const [count, setCount] = useState<number | null>(null);

  useEffect(() => {
    const node = elementRef.current;
    if (!node || target === null || !Number.isFinite(target) || !("IntersectionObserver" in window)) return;

    let frame = 0;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

      const start = performance.now();
      const step = (now: number) => {
        const progress = Math.min((now - start) / 1100, 1);
        const eased = 1 - Math.pow(1 - progress, 4);
        setCount(Math.round(target * eased));
        if (progress < 1) frame = requestAnimationFrame(step);
      };
      frame = requestAnimationFrame(step);
    }, { threshold: 0.55 });

    observer.observe(node);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [target]);

  return (
    <span ref={elementRef}>
      <span className="sr-only">{value}</span>
      <span aria-hidden="true">{match && count !== null ? `${match[1]}${count.toLocaleString("en-SG")}${match[3]}` : value}</span>
    </span>
  );
}
