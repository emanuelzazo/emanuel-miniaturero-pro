import React from 'react';
import { FadeIn } from '../ui/FadeIn';
import { MessageSquare, Lightbulb, Layers, MousePointerClick, Sparkles, Wand2, Film, PenTool } from 'lucide-react';

const pasos = [
  {
    icon: MessageSquare,
    titulo: 'Briefing',
    texto: 'Tema del vídeo, público, competencia directa y qué promete el título. Sin eso no hay portada que funcione.',
  },
  {
    icon: Lightbulb,
    titulo: 'Concepto',
    texto: 'Dos o tres ideas de imagen distintas. Elegimos la que se entiende sin leer y sin explicaciones.',
  },
  {
    icon: Layers,
    titulo: 'Diseño',
    texto: 'Composición, retoque, iluminación y rotulación. Todo revisado al tamaño real del feed, no al 100%.',
  },
  {
    icon: MousePointerClick,
    titulo: 'Variantes',
    texto: 'Versiones alternativas para probar en tu canal y quedarte con la que mejor responda.',
  },
];

const herramientas = [
  { nombre: 'Photoshop', rol: 'Retoque y composición', icon: Wand2, glow: 'rgba(49, 168, 255, 0.14)' },
  { nombre: 'Illustrator', rol: 'Logotipos y vectores', icon: PenTool, glow: 'rgba(255, 154, 0, 0.14)' },
  { nombre: 'After Effects', rol: 'Animación de marca', icon: Film, glow: 'rgba(157, 108, 255, 0.16)' },
  { nombre: 'IA generativa', rol: 'Escenas imposibles', icon: Sparkles, glow: 'rgba(255, 45, 45, 0.16)' },
];

export function ProcessSection() {
  return (
    <section id="proceso" className="relative z-20 bg-[#0C0C0C] px-5 py-20 sm:px-8 sm:py-24 md:px-10 md:py-32">
      <div className="mx-auto max-w-6xl">
        <div className="mb-16 text-center sm:mb-20 md:mb-24">
          <FadeIn delay={0.1} y={30}>
            <span className="rounded-full bg-[#FF2D2D]/10 px-4 py-2 font-mono text-xs font-semibold uppercase tracking-widest text-[#FF2D2D]">
              Cómo trabajo
            </span>
          </FadeIn>
          <FadeIn delay={0.2} y={30}>
            <h2 className="hero-heading mt-6 text-center text-[clamp(2.5rem,8vw,100px)] font-black uppercase leading-none">
              El proceso
            </h2>
          </FadeIn>
          <FadeIn delay={0.3} y={30}>
            <p className="mx-auto mt-6 max-w-2xl text-sm font-light text-[#D7E2EA] opacity-80 sm:text-base md:text-lg">
              Del briefing a la entrega, con revisiones hasta que la miniatura esté lista para publicar.
            </p>
          </FadeIn>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {pasos.map((paso, index) => {
            const Icon = paso.icon;
            return (
              <FadeIn
                key={paso.titulo}
                delay={0.1 + index * 0.1}
                y={40}
                className="group relative flex h-full flex-col justify-between overflow-hidden rounded-[24px] border border-white/5 bg-[#0F0F0F] p-6 transition-all duration-300 hover:-translate-y-1.5 hover:border-white/20"
              >
                <div className="relative z-10 flex items-start justify-between">
                  <div className="rounded-xl border border-white/5 bg-white/5 p-3 text-[#D7E2EA] transition-colors group-hover:border-white/10 group-hover:text-white">
                    <Icon className="h-6 w-6" />
                  </div>
                  <span className="font-mono text-[10px] uppercase tracking-wider text-[#D7E2EA]/30">
                    0{index + 1}
                  </span>
                </div>

                <div className="relative z-10 mt-6">
                  <h3 className="text-lg font-semibold leading-tight text-[#D7E2EA] transition-colors group-hover:text-white">
                    {paso.titulo}
                  </h3>
                  <p className="mt-2 text-sm font-light leading-relaxed text-[#D7E2EA]/50 transition-colors group-hover:text-[#D7E2EA]/80">
                    {paso.texto}
                  </p>
                </div>
              </FadeIn>
            );
          })}
        </div>

        <div className="mt-20">
          <FadeIn delay={0.1} y={20}>
            <p className="text-center text-xs uppercase tracking-widest text-[#D7E2EA]/40">Herramientas</p>
          </FadeIn>

          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {herramientas.map((herramienta, index) => {
              const Icon = herramienta.icon;
              return (
                <FadeIn
                  key={herramienta.nombre}
                  delay={0.1 + index * 0.08}
                  y={30}
                  className="group relative flex h-[150px] flex-col justify-between overflow-hidden rounded-[24px] border border-white/5 bg-[#0F0F0F] p-6 transition-all duration-300 hover:-translate-y-1.5 hover:border-white/20"
                >
                  <div
                    className="pointer-events-none absolute inset-0 opacity-0 blur-xl transition-opacity duration-300 group-hover:opacity-100"
                    style={{ background: `radial-gradient(circle at 50% 50%, ${herramienta.glow} 0%, transparent 70%)` }}
                  />
                  <div className="relative z-10 w-fit rounded-xl border border-white/5 bg-white/5 p-3 text-[#D7E2EA] transition-colors group-hover:text-white">
                    <Icon className="h-6 w-6" />
                  </div>
                  <div className="relative z-10">
                    <h3 className="text-lg font-semibold leading-tight text-[#D7E2EA] transition-colors group-hover:text-white">
                      {herramienta.nombre}
                    </h3>
                    <p className="mt-1 font-mono text-xs text-[#D7E2EA]/50 transition-colors group-hover:text-[#D7E2EA]/80">
                      {herramienta.rol}
                    </p>
                  </div>
                </FadeIn>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
