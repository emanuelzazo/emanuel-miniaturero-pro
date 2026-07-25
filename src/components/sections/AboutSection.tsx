import React from 'react';
import { FadeIn } from '../ui/FadeIn';
import { AnimatedText } from '../ui/AnimatedText';
import { ContactButton } from '../ui/Buttons';
import { piezas } from '../../data/work';

const flotantes = ['therians', 'v-ciudad', 'worth-it', 'v-cerebro'].map(
  (id) => piezas.find((p) => p.id === id)!,
);

const posiciones = [
  'top-[4%] left-[1%] sm:left-[2%] md:left-[4%] w-[130px] sm:w-[180px] md:w-[240px] -rotate-6',
  'bottom-[8%] left-[3%] sm:left-[6%] md:left-[10%] w-[90px] sm:w-[110px] md:w-[140px] rotate-3',
  'top-[4%] right-[1%] sm:right-[2%] md:right-[4%] w-[130px] sm:w-[180px] md:w-[240px] rotate-6',
  'bottom-[8%] right-[3%] sm:right-[6%] md:right-[10%] w-[90px] sm:w-[110px] md:w-[140px] -rotate-3',
];

export function AboutSection() {
  return (
    <section id="sobre-mi" className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-5 py-20 sm:px-8 md:px-10">
      {flotantes.map((pieza, i) => (
        <FadeIn
          key={pieza.id}
          delay={0.1 + i * 0.08}
          duration={0.9}
          x={i % 2 === 0 ? -80 : 80}
          y={0}
          className={`absolute ${posiciones[i]}`}
        >
          <img
            src={pieza.image}
            alt={pieza.titulo}
            loading="lazy"
            className="h-auto w-full rounded-lg border border-white/10 object-cover opacity-70 shadow-[0_20px_50px_-20px_rgba(0,0,0,1)] md:rounded-xl"
          />
        </FadeIn>
      ))}

      <FadeIn delay={0} y={40} className="flex flex-col items-center">
        <h2 className="hero-heading relative z-10 text-center text-[clamp(3rem,12vw,160px)] font-black uppercase leading-none tracking-tight">
          Sobre mí
        </h2>
      </FadeIn>

      <div className="relative z-10 mt-10 flex max-w-[700px] flex-col items-center sm:mt-14 md:mt-16">
        <AnimatedText
          text="Soy diseñador gráfico especializado en miniaturas para YouTube. Trabajo el clic como se trabaja una portada: jerarquía, contraste, una sola idea y una emoción que se lea en miniatura. Combino retoque fotográfico, composición 3D y rotulación con carácter para que un vídeo bueno no muera por una portada floja. También construyo la identidad completa del canal: logotipo, banner, plantillas y animación de marca."
          className="text-center text-[clamp(1rem,2vw,1.35rem)] font-medium leading-relaxed text-[#D7E2EA]"
        />

        <div className="mt-16 sm:mt-20 md:mt-24">
          <ContactButton label="Hablemos de tu canal" />
        </div>
      </div>
    </section>
  );
}
