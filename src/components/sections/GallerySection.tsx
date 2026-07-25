import React, { useMemo, useState } from 'react';
import { FadeIn } from '../ui/FadeIn';
import { Lightbox } from '../ui/Lightbox';
import { OutlineButton } from '../ui/Buttons';
import { CATEGORIAS, DRIVE_DISENO, piezas, type Categoria } from '../../data/work';

type Filtro = 'Todo' | Categoria;

const filtros: Filtro[] = ['Todo', ...CATEGORIAS];

export function GallerySection() {
  const [filtro, setFiltro] = useState<Filtro>('Todo');
  const [abierta, setAbierta] = useState<number | null>(null);

  const visibles = useMemo(
    () => (filtro === 'Todo' ? piezas : piezas.filter((p) => p.categoria === filtro)),
    [filtro],
  );

  const mover = (delta: number) =>
    setAbierta((i) => (i === null ? null : (i + delta + visibles.length) % visibles.length));

  return (
    <section
      id="galeria"
      className="relative z-30 -mt-10 rounded-t-[40px] bg-[#0C0C0C] px-5 py-20 sm:-mt-12 sm:rounded-t-[50px] sm:px-8 sm:py-24 md:-mt-14 md:rounded-t-[60px] md:px-10 md:py-32"
    >
      <div className="mx-auto max-w-[1500px]">
        <FadeIn delay={0.1} y={30}>
          <h2 className="hero-heading text-center text-[clamp(3rem,12vw,160px)] font-black uppercase leading-none">
            Galería
          </h2>
        </FadeIn>

        <FadeIn delay={0.2} y={20}>
          <p className="mx-auto mt-6 max-w-2xl text-center text-sm font-light leading-relaxed text-[#D7E2EA] opacity-70 sm:text-base">
            {piezas.length} piezas entre miniaturas 16:9, portadas verticales para Shorts, identidad de marca y cartelería.
            Haz clic en cualquiera para verla a tamaño completo.
          </p>
        </FadeIn>

        {/* Filtros */}
        <FadeIn delay={0.25} y={20} className="mt-10 flex flex-wrap justify-center gap-2 sm:gap-3">
          {filtros.map((f) => {
            const total = f === 'Todo' ? piezas.length : piezas.filter((p) => p.categoria === f).length;
            return (
              <button
                key={f}
                onClick={() => {
                  setFiltro(f);
                  setAbierta(null);
                }}
                className={`rounded-full border px-4 py-2 text-xs uppercase tracking-widest transition-colors sm:px-5 sm:text-sm ${
                  f === filtro
                    ? 'border-[#FF2D2D] bg-[#FF2D2D] text-white'
                    : 'border-white/15 text-[#D7E2EA]/70 hover:border-white/40 hover:text-white'
                }`}
              >
                {f}
                <span className="ml-2 opacity-50">{total}</span>
              </button>
            );
          })}
        </FadeIn>

        {/* Rejilla estilo mosaico */}
        <div key={filtro} className="mt-12 columns-1 gap-4 sm:columns-2 lg:columns-3 xl:columns-4">
          {visibles.map((pieza, i) => (
            <button
              key={pieza.id}
              onClick={() => setAbierta(i)}
              style={{ animationDelay: `${Math.min(i, 12) * 40}ms` }}
              className="group mb-4 block w-full break-inside-avoid overflow-hidden rounded-2xl border border-white/10 bg-[#101010] text-left transition-colors duration-300 hover:border-[#FF2D2D]/60"
            >
              <div className="relative overflow-hidden" style={{ aspectRatio: pieza.ratio }}>
                <img
                  src={pieza.image}
                  alt={pieza.titulo}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.06]"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/10 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

                <span className="absolute left-3 top-3 rounded-full bg-[#FF2D2D] px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-white opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                  {pieza.categoria}
                </span>

                <div className="absolute inset-x-0 bottom-0 translate-y-3 p-4 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                  <p className="text-sm font-medium uppercase leading-tight text-white">{pieza.titulo}</p>
                  <p className="mt-1 text-[11px] uppercase tracking-widest text-white/60">{pieza.nicho}</p>
                </div>
              </div>
            </button>
          ))}
        </div>

        <div className="mt-14 flex justify-center">
          <OutlineButton href={DRIVE_DISENO}>Ver archivo completo</OutlineButton>
        </div>
      </div>

      <Lightbox
        pieza={abierta === null ? null : visibles[abierta]}
        onClose={() => setAbierta(null)}
        onPrev={() => mover(-1)}
        onNext={() => mover(1)}
      />
    </section>
  );
}
