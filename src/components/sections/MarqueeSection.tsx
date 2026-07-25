import React, { useEffect, useRef, useState } from 'react';
import { destacadas } from '../../data/work';

const fila1 = [...destacadas, ...destacadas, ...destacadas];
const fila2 = [...destacadas.slice(5), ...destacadas.slice(0, 5), ...destacadas.slice(5), ...destacadas.slice(0, 5), ...destacadas.slice(5)];

export function MarqueeSection() {
  const [offset, setOffset] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      if (!sectionRef.current) return;
      const sectionTop = sectionRef.current.offsetTop;
      setOffset((window.scrollY - sectionTop + window.innerHeight) * 0.3);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section ref={sectionRef} className="flex flex-col gap-3 overflow-hidden bg-[#0C0C0C] pb-10 pt-24 sm:pt-32 md:pt-40">
      <div className="flex w-max gap-3" style={{ transform: `translate3d(${offset - 200}px, 0, 0)`, willChange: 'transform' }}>
        {fila1.map((src, i) => (
          <img key={`r1-${i}`} src={src} loading="lazy" alt="Miniatura de YouTube" className="h-[236px] w-[420px] shrink-0 rounded-2xl object-cover" />
        ))}
      </div>
      <div className="flex w-max gap-3" style={{ transform: `translate3d(${-(offset - 200)}px, 0, 0)`, willChange: 'transform' }}>
        {fila2.map((src, i) => (
          <img key={`r2-${i}`} src={src} loading="lazy" alt="Miniatura de YouTube" className="h-[236px] w-[420px] shrink-0 rounded-2xl object-cover" />
        ))}
      </div>
    </section>
  );
}
