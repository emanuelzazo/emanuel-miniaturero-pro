import React from 'react';
import { FadeIn } from '../ui/FadeIn';
import { ContactButton } from '../ui/Buttons';
import { piezas } from '../../data/work';

const nav = [
  { href: '#galeria', label: 'Galería' },
  { href: '#comparativa', label: 'Comparativa' },
  { href: '#animaciones', label: 'Animaciones' },
  { href: '#servicios', label: 'Servicios' },
  { href: '#contacto', label: 'Contacto' },
];

const abanico = ['isla', 'avion', 'robo'].map((id) => piezas.find((p) => p.id === id)!);

export function HeroSection() {
  return (
    <section className="relative flex min-h-screen flex-col overflow-x-clip">
      <FadeIn delay={0} y={-20} as="nav" className="z-20 flex w-full flex-wrap items-center justify-between gap-x-6 gap-y-2 px-6 pt-6 md:px-10 md:pt-8">
        {nav.map((item) => (
          <a
            key={item.href}
            href={item.href}
            className="text-xs font-medium uppercase tracking-wider text-[#D7E2EA] transition-opacity duration-200 hover:opacity-70 sm:text-sm md:text-lg lg:text-[1.3rem]"
          >
            {item.label}
          </a>
        ))}
      </FadeIn>

      <div className="flex flex-1 flex-col justify-between">
        <div className="relative z-20 mt-6 flex flex-col items-center overflow-hidden sm:mt-4 md:-mt-2">
          <FadeIn delay={0.15} y={40} className="w-full">
            <h1 className="fire-heading w-full whitespace-nowrap text-center text-[10vw] font-black uppercase leading-none tracking-tight sm:text-[11vw] md:text-[12vw] lg:text-[12.5vw]">
              Emanuel Villa
            </h1>
          </FadeIn>
          <FadeIn delay={0.25} y={20}>
            <h2 className="mt-3 text-center text-xs font-medium uppercase tracking-widest text-[#D7E2EA] opacity-80 sm:text-sm md:mt-4 md:text-lg lg:text-xl">
              Miniaturas para YouTube · Branding · Motion
            </h2>
          </FadeIn>
        </div>

        {/* Abanico de miniaturas reales */}
        <FadeIn delay={0.45} y={60} className="relative z-10 flex justify-center px-4">
          <div className="flex items-center justify-center">
            {abanico.map((pieza, i) => (
              <div
                key={pieza.id}
                className="group relative -mx-4 w-[38vw] max-w-[400px] sm:-mx-6 md:-mx-8"
                style={{
                  transform: `rotate(${(i - 1) * 7}deg) translateY(${i === 1 ? -18 : 12}px)`,
                  zIndex: i === 1 ? 3 : 1,
                }}
              >
                <img
                  src={pieza.image}
                  alt={pieza.titulo}
                  className="aspect-video w-full rounded-xl border border-white/10 object-cover shadow-[0_25px_60px_-15px_rgba(0,0,0,0.9)] transition-transform duration-500 group-hover:scale-105 md:rounded-2xl"
                />
              </div>
            ))}
          </div>
        </FadeIn>

        <div className="relative z-20 flex items-end justify-between gap-6 px-6 pb-7 sm:pb-8 md:px-10 md:pb-10">
          <FadeIn delay={0.35} y={20}>
            <p className="max-w-[190px] text-[clamp(0.75rem,1.4vw,1.5rem)] font-light uppercase leading-snug tracking-wide text-[#D7E2EA] sm:max-w-[260px] md:max-w-[320px]">
              Diseño miniaturas que ganan el clic en el primer segundo. Portadas, packs de canal, branding y animación de logos.
            </p>
          </FadeIn>

          <FadeIn delay={0.5} y={20}>
            <ContactButton />
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
