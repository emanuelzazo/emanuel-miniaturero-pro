import React from 'react';
import { FadeIn } from '../ui/FadeIn';

const servicios = [
  {
    num: '01',
    name: 'Miniaturas para YouTube',
    description: 'Portadas 16:9 diseñadas para el feed: recorte del sujeto, contraste alto, rotulación legible a tamaño mínimo y una única idea por imagen.',
  },
  {
    num: '02',
    name: 'Packs de canal',
    description: 'Series de miniaturas con sistema visual propio: paleta, tipografía y tratamiento consistentes para que tu canal se reconozca de un vistazo.',
  },
  {
    num: '03',
    name: 'Portadas verticales',
    description: 'Covers 9:16 para Shorts, Reels y TikTok, con la composición pensada para que el texto sobreviva a la interfaz y a los pulgares.',
  },
  {
    num: '04',
    name: 'Identidad de canal',
    description: 'Logotipo, avatar, banner, pantallas finales y plantillas editables. Todo el paquete gráfico que sostiene el canal fuera de la miniatura.',
  },
  {
    num: '05',
    name: 'Animación de logos',
    description: 'Intros, cierres y stingers en movimiento para abrir y cerrar cada vídeo con la marca puesta.',
  },
  {
    num: '06',
    name: 'Cartelería y flyers',
    description: 'Piezas para eventos, campañas y redes: carteles, flyers, tarjetas y gráfica promocional impresa o digital.',
  },
];

export function ServicesSection() {
  return (
    <section
      id="servicios"
      className="relative z-20 rounded-t-[40px] bg-white px-5 py-20 sm:rounded-t-[50px] sm:px-8 sm:py-24 md:rounded-t-[60px] md:px-10 md:py-32"
    >
      <h2 className="mb-16 text-center text-[clamp(3rem,10vw,140px)] font-black uppercase leading-none text-[#0C0C0C] sm:mb-20 md:mb-28">
        Lo que hago
      </h2>

      <div className="mx-auto flex max-w-5xl flex-col">
        {servicios.map((servicio, idx) => (
          <FadeIn
            key={servicio.num}
            delay={idx * 0.08}
            y={30}
            className={`flex flex-col gap-6 border-b border-[rgba(12,12,12,0.15)] py-8 sm:py-10 md:flex-row md:items-center md:gap-16 md:py-12 ${idx === 0 ? 'border-t' : ''}`}
          >
            <span className="shrink-0 text-[clamp(3rem,10vw,140px)] font-black leading-none text-[#0C0C0C] md:w-1/3">
              {servicio.num}
            </span>
            <div className="flex flex-col gap-2 sm:gap-4 md:w-2/3">
              <h3 className="text-[clamp(1rem,2.2vw,2.1rem)] font-medium uppercase text-[#0C0C0C]">{servicio.name}</h3>
              <p className="max-w-2xl text-[clamp(0.85rem,1.6vw,1.25rem)] font-light leading-relaxed text-[#0C0C0C] opacity-60">
                {servicio.description}
              </p>
            </div>
          </FadeIn>
        ))}
      </div>
    </section>
  );
}
