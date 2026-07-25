import React, { useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import type { Pieza } from '../../data/work';

interface LightboxProps {
  pieza: Pieza | null;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
}

export function Lightbox({ pieza, onClose, onPrev, onNext }: LightboxProps) {
  useEffect(() => {
    if (!pieza) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') onPrev();
      if (e.key === 'ArrowRight') onNext();
    };
    window.addEventListener('keydown', onKey);
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = previous;
    };
  }, [pieza, onClose, onPrev, onNext]);

  return (
    <AnimatePresence>
      {pieza && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-black/92 backdrop-blur-sm p-4 sm:p-8"
        >
          <button
            onClick={onClose}
            aria-label="Cerrar"
            className="absolute top-5 right-5 grid h-11 w-11 place-items-center rounded-full border border-white/20 text-white/80 hover:bg-white/10 transition-colors"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>

          <NavArrow side="left" onClick={onPrev} />
          <NavArrow side="right" onClick={onNext} />

          <motion.img
            key={pieza.id}
            initial={{ scale: 0.96, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.25, ease: [0.25, 0.1, 0.25, 1] }}
            src={pieza.image}
            alt={pieza.titulo}
            onClick={(e) => e.stopPropagation()}
            className="max-h-[75vh] max-w-[92vw] rounded-xl object-contain shadow-2xl"
          />

          <div className="mt-6 text-center" onClick={(e) => e.stopPropagation()}>
            <h3 className="text-white font-medium uppercase tracking-wide text-lg sm:text-2xl">{pieza.titulo}</h3>
            <p className="mt-1 text-sm uppercase tracking-widest text-white/50">
              {pieza.nicho} · {pieza.categoria}
            </p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function NavArrow({ side, onClick }: { side: 'left' | 'right'; onClick: () => void }) {
  return (
    <button
      onClick={(e) => {
        e.stopPropagation();
        onClick();
      }}
      aria-label={side === 'left' ? 'Anterior' : 'Siguiente'}
      className={`absolute top-1/2 -translate-y-1/2 ${side === 'left' ? 'left-3 sm:left-8' : 'right-3 sm:right-8'} grid h-12 w-12 place-items-center rounded-full border border-white/20 text-white/80 hover:bg-white/10 transition-colors`}
    >
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
        <path d={side === 'left' ? 'M15 6l-6 6 6 6' : 'M9 6l6 6-6 6'} />
      </svg>
    </button>
  );
}
