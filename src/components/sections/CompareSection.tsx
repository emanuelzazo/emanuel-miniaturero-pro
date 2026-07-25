import React, { useState } from 'react';
import { FadeIn } from '../ui/FadeIn';
import { CompareSlider } from '../ui/CompareSlider';
import { YouTubeCard } from '../ui/YouTubeCard';
import { comparativas } from '../../data/work';

export function CompareSection() {
  const [activa, setActiva] = useState(0);
  const c = comparativas[activa];

  return (
    <section id="comparativa" className="relative z-20 bg-[#0C0C0C] px-5 py-20 sm:px-8 sm:py-24 md:px-10 md:py-32">
      <div className="mx-auto max-w-6xl">
        <FadeIn delay={0.1} y={30} className="text-center">
          <span className="rounded-full bg-[#FF2D2D]/10 px-4 py-2 font-mono text-xs font-semibold uppercase tracking-widest text-[#FF2D2D]">
            Antes / Después
          </span>
        </FadeIn>

        <FadeIn delay={0.2} y={30}>
          <h2 className="fire-heading mt-6 text-center text-[clamp(2.5rem,10vw,140px)] font-black uppercase leading-none">
            El clic se gana
          </h2>
        </FadeIn>

        <FadeIn delay={0.3} y={30}>
          <p className="mx-auto mt-6 max-w-2xl text-center text-sm font-light leading-relaxed text-[#D7E2EA] opacity-80 sm:text-base md:text-lg">
            El espectador decide de un vistazo, con la miniatura diminuta y rodeada de competencia.
            Arrastra la barra y compara una portada improvisada con una diseñada para ese instante.
          </p>
        </FadeIn>

        {/* Selector de caso */}
        <FadeIn delay={0.35} y={20} className="mt-10 flex flex-wrap justify-center gap-2 sm:gap-3">
          {comparativas.map((item, i) => (
            <button
              key={item.id}
              onClick={() => setActiva(i)}
              className={`rounded-full border px-4 py-2 text-xs uppercase tracking-widest transition-colors sm:px-5 sm:text-sm ${
                i === activa
                  ? 'border-[#FF2D2D] bg-[#FF2D2D] text-white'
                  : 'border-white/15 text-[#D7E2EA]/70 hover:border-white/40 hover:text-white'
              }`}
            >
              {item.etiqueta}
            </button>
          ))}
        </FadeIn>

        <div key={c.id} className="mt-8 md:mt-12">
          <CompareSlider antes={c.antes} antesTexto={c.antesTexto} despues={c.despues} alt={c.tituloVideo} />
        </div>

        <FadeIn delay={0.1} y={20} className="mt-8 text-center">
          <h3 className="text-lg font-medium uppercase tracking-wide text-white sm:text-2xl">{c.tituloVideo}</h3>
          <p className="mt-1 text-xs uppercase tracking-widest text-[#D7E2EA]/50">{c.etiqueta}</p>
        </FadeIn>

        {/* Qué falla / qué resuelve */}
        <div className="mt-12 grid gap-10 md:grid-cols-2 md:gap-16">
          <Columna titulo="Qué falla" acento="neutro" puntos={c.problemas} />
          <Columna titulo="Qué resuelve el diseño" acento="rojo" puntos={c.porQue} />
        </div>

        {/* Cómo se ve en el feed */}
        <FadeIn delay={0.1} y={40} className="mt-20 rounded-[32px] border border-white/10 bg-[#0F0F0F] p-5 sm:p-8 md:p-10">
          <p className="text-center text-xs uppercase tracking-widest text-[#D7E2EA]/50">
            Así compiten las dos en la página de inicio
          </p>
          <div className="mt-8 grid gap-8 sm:grid-cols-2 md:gap-12">
            <YouTubeCard
              image={c.antes}
              overlayText={c.antesTexto}
              title={c.tituloVideo}
              channel="Tu canal"
              tone="bad"
              badge="Sin diseño"
            />
            <YouTubeCard
              image={c.despues}
              title={c.tituloVideo}
              channel="Tu canal"
              tone="good"
              badge="Diseño de Emanuel"
            />
          </div>
        </FadeIn>
      </div>
    </section>
  );
}

function Columna({
  titulo,
  puntos,
  acento,
}: {
  titulo: string;
  puntos: string[];
  acento: 'rojo' | 'neutro';
}) {
  const rojo = acento === 'rojo';
  return (
    <div>
      <h4 className={`text-xs font-semibold uppercase tracking-widest ${rojo ? 'text-[#FF2D2D]' : 'text-[#D7E2EA]/40'}`}>
        {titulo}
      </h4>
      <ul className="mt-5 flex flex-col gap-4">
        {puntos.map((linea) => (
          <li
            key={linea}
            className={`flex gap-3 text-sm font-light leading-relaxed sm:text-base ${rojo ? 'text-[#D7E2EA]/85' : 'text-[#D7E2EA]/55'}`}
          >
            <span className={`mt-2 h-1.5 w-1.5 shrink-0 rounded-full ${rojo ? 'bg-[#FF2D2D]' : 'bg-white/25'}`} />
            {linea}
          </li>
        ))}
      </ul>
    </div>
  );
}
