import React, { useCallback, useEffect, useRef, useState } from 'react';

interface CompareSliderProps {
  antes: string;
  antesTexto: string;
  despues: string;
  alt: string;
}

/**
 * Comparador arrastrable. La capa "antes" se recorta por la izquierda con
 * clip-path, así que el rótulo amateur se recorta junto con su imagen.
 */
export function CompareSlider({ antes, antesTexto, despues, alt }: CompareSliderProps) {
  const [pos, setPos] = useState(50);
  const [dragging, setDragging] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  const move = useCallback((clientX: number) => {
    const el = ref.current;
    if (!el) return;
    const { left, width } = el.getBoundingClientRect();
    setPos(Math.min(100, Math.max(0, ((clientX - left) / width) * 100)));
  }, []);

  useEffect(() => {
    if (!dragging) return;
    const onMove = (e: PointerEvent) => move(e.clientX);
    const onUp = () => setDragging(false);
    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);
    return () => {
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
    };
  }, [dragging, move]);

  return (
    <div
      ref={ref}
      onPointerDown={(e) => {
        setDragging(true);
        move(e.clientX);
      }}
      className="relative aspect-video w-full select-none overflow-hidden rounded-2xl md:rounded-3xl border border-white/10 bg-black touch-none cursor-ew-resize"
    >
      {/* PRO — capa de fondo */}
      <img src={despues} alt={`${alt} — versión profesional`} className="absolute inset-0 h-full w-full object-cover" />

      {/* AMATEUR — capa recortada */}
      <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}>
        <img src={antes} alt={`${alt} — versión amateur`} className="absolute inset-0 h-full w-full object-cover" />
        <span
          className="absolute inset-x-[6%] bottom-[9%] text-center text-white/90 leading-tight"
          style={{ fontFamily: 'Arial, Helvetica, sans-serif', fontSize: 'clamp(9px, 1.6vw, 20px)' }}
        >
          {antesTexto}
        </span>
      </div>

      {/* Etiquetas */}
      <span className="pointer-events-none absolute left-3 top-3 rounded-full bg-black/70 px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-white/70 backdrop-blur">
        Miniatura mala
      </span>
      <span className="pointer-events-none absolute right-3 top-3 rounded-full bg-[#FF2D2D] px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-white">
        Miniatura pro
      </span>

      {/* Manija */}
      <div className="pointer-events-none absolute inset-y-0" style={{ left: `${pos}%` }}>
        <div className="absolute inset-y-0 -ml-px w-0.5 bg-white/90" />
        <div className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 grid h-11 w-11 place-items-center rounded-full bg-white text-[#0C0C0C] shadow-lg">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M9 6l-5 6 5 6M15 6l5 6-5 6" />
          </svg>
        </div>
      </div>
    </div>
  );
}
