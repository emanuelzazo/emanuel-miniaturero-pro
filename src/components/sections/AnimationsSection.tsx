import React, { useRef } from 'react';
import { FadeIn } from '../ui/FadeIn';
import { OutlineButton } from '../ui/Buttons';
import { animaciones, DRIVE_ANIMACIONES, type Animacion } from '../../data/work';

export function AnimationsSection() {
  return (
    <section id="animaciones" className="relative z-20 bg-[#0C0C0C] px-5 py-20 sm:px-8 sm:py-24 md:px-10 md:py-32">
      <div className="mx-auto max-w-6xl">
        <FadeIn delay={0.1} y={30} className="text-center">
          <span className="rounded-full bg-[#FF2D2D]/10 px-4 py-2 font-mono text-xs font-semibold uppercase tracking-widest text-[#FF2D2D]">
            Motion
          </span>
        </FadeIn>

        <FadeIn delay={0.2} y={30}>
          <h2 className="hero-heading mt-6 text-center text-[clamp(2.5rem,9vw,120px)] font-black uppercase leading-none">
            Logos en movimiento
          </h2>
        </FadeIn>

        <FadeIn delay={0.3} y={30}>
          <p className="mx-auto mt-6 max-w-2xl text-center text-sm font-light leading-relaxed text-[#D7E2EA] opacity-80 sm:text-base md:text-lg">
            Intros, cierres y stingers de marca listos para pegar al principio de cada vídeo.
            Pasa el cursor por encima para reproducir.
          </p>
        </FadeIn>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {animaciones.map((animacion, i) => (
            <FadeIn key={animacion.id} delay={0.05 * (i % 3)} y={30}>
              <AnimacionCard animacion={animacion} />
            </FadeIn>
          ))}
        </div>

        <div className="mt-14 flex justify-center">
          <OutlineButton href={DRIVE_ANIMACIONES}>Ver todas las animaciones</OutlineButton>
        </div>
      </div>
    </section>
  );
}

function AnimacionCard({ animacion }: { animacion: Animacion }) {
  const videoRef = useRef<HTMLVideoElement>(null);

  const play = () => {
    const v = videoRef.current;
    if (v) void v.play().catch(() => undefined);
  };

  const pause = () => {
    const v = videoRef.current;
    if (!v) return;
    v.pause();
    v.currentTime = 0;
  };

  return (
    <div
      onMouseEnter={play}
      onMouseLeave={pause}
      onFocus={play}
      onBlur={pause}
      tabIndex={0}
      className="group relative overflow-hidden rounded-2xl border border-white/10 bg-black transition-colors duration-300 hover:border-[#FF2D2D]/60 focus:outline-none focus-visible:border-[#FF2D2D]"
    >
      <video
        ref={videoRef}
        src={animacion.video}
        poster={animacion.poster}
        muted
        loop
        playsInline
        preload="none"
        className="aspect-video w-full object-cover"
      />

      <div className="pointer-events-none absolute inset-0 grid place-items-center transition-opacity duration-300 group-hover:opacity-0">
        <span className="grid h-14 w-14 place-items-center rounded-full bg-[#FF2D2D] text-white shadow-lg" style={{ animation: 'pulse-red 2.4s ease-out infinite' }}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
            <path d="M8 5v14l11-7z" />
          </svg>
        </span>
      </div>

      <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 to-transparent p-4">
        <p className="text-sm font-medium uppercase text-white">{animacion.titulo}</p>
        <p className="text-[11px] uppercase tracking-widest text-white/50">{animacion.cliente}</p>
      </div>
    </div>
  );
}
