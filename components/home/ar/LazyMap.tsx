'use client';

import { useEffect, useRef, useState } from 'react';

// Native loading="lazy" still fetched the maps during page load, so mount the iframe only when it is near the screen.
export function LazyMap({ title, src }: { title: string; src: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [near, setNear] = useState(false);

  useEffect(() => {
    if (!ref.current) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setNear(true);
          observer.disconnect();
        }
      },
      { rootMargin: '400px' }
    );
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className="aspect-video w-full bg-zinc-100">
      {near && <iframe title={title} src={src} className="h-full w-full border-0" />}
    </div>
  );
}
