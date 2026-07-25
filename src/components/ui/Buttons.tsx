import React from 'react';
import { WHATSAPP } from '../../data/work';

export function ContactButton({ label = 'Quiero mis miniaturas' }: { label?: string }) {
  return (
    <a
      href={WHATSAPP}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-block text-center rounded-full uppercase tracking-widest font-medium text-white px-8 py-3 sm:px-10 sm:py-3.5 md:px-12 md:py-4 text-xs sm:text-sm md:text-base outline-2 outline-white outline-offset-[-3px] hover:opacity-90 transition-opacity"
      style={{
        background: 'linear-gradient(123deg, #1F0000 7%, #FF2D2D 42%, #FF6A00 78%, #FFB300 100%)',
        boxShadow: '0px 4px 4px rgba(255, 45, 45, 0.25), inset 4px 4px 12px #C21212',
      }}
    >
      {label}
    </a>
  );
}

export function OutlineButton({
  href,
  children,
  external = true,
}: {
  href: string;
  children: React.ReactNode;
  external?: boolean;
}) {
  return (
    <a
      href={href}
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      className="inline-flex items-center gap-2 rounded-full border-2 border-[#D7E2EA] text-[#D7E2EA] font-medium uppercase tracking-widest px-8 py-3 sm:px-10 sm:py-3.5 text-sm sm:text-base hover:bg-[#D7E2EA]/10 transition-colors whitespace-nowrap"
    >
      {children}
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M7 17L17 7M17 7H7M17 7V17" />
      </svg>
    </a>
  );
}
