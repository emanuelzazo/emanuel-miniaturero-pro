import React from 'react';
import { FadeIn } from '../ui/FadeIn';
import { ContactButton } from '../ui/Buttons';
import { DRIVE_ANIMACIONES, DRIVE_DISENO, WHATSAPP } from '../../data/work';

const enlaces = [
  { href: WHATSAPP, label: 'WhatsApp' },
  { href: DRIVE_DISENO, label: 'Archivo de diseño' },
  { href: DRIVE_ANIMACIONES, label: 'Animaciones' },
];

export function FooterSection() {
  return (
    <section id="contacto" className="relative z-20 flex flex-col items-center justify-center bg-[#0C0C0C] pb-10 pt-20 sm:pt-24 md:pt-32">
      <FadeIn delay={0.1} y={30} className="flex max-w-4xl flex-col items-center px-5 text-center">
        <h2 className="fire-heading mb-6 text-[clamp(2.5rem,6vw,80px)] font-black uppercase leading-none tracking-tight">
          ¿Tu próximo vídeo merece una portada mejor?
        </h2>
        <p className="mb-12 max-w-2xl text-[clamp(1rem,1.5vw,1.25rem)] font-light leading-relaxed text-[#D7E2EA]">
          Cuéntame de qué va el vídeo y a quién quieres llegar. Te devuelvo propuestas de miniatura para elegir,
          con variantes listas para probar en tu canal.
        </p>
        <ContactButton label="Escríbeme por WhatsApp" />
      </FadeIn>

      <FadeIn delay={0.3} y={20} className="mt-24 w-full px-5">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 border-t border-[rgba(215,226,234,0.1)] pt-8 md:flex-row">
          <p className="text-sm text-[#D7E2EA] opacity-60">
            © {new Date().getFullYear()} Emanuel Villa. Todos los derechos reservados.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-6">
            {enlaces.map((enlace) => (
              <a
                key={enlace.label}
                href={enlace.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm font-medium uppercase tracking-wider text-[#D7E2EA] opacity-60 transition-opacity hover:opacity-100"
              >
                {enlace.label}
              </a>
            ))}
          </div>
        </div>
      </FadeIn>
    </section>
  );
}
