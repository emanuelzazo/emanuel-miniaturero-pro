import React from 'react';

interface YouTubeCardProps {
  image: string;
  /** Rótulo amateur dibujado sobre la miniatura (solo en la versión mala). */
  overlayText?: string;
  title: string;
  channel: string;
  duration?: string;
  /** Marco de color + etiqueta de esquina. */
  tone?: 'bad' | 'good' | 'neutral';
  badge?: string;
}

/**
 * Réplica de una tarjeta de resultado de YouTube. Sirve para enseñar la
 * miniatura en su hábitat real: rodeada de competencia y a tamaño de feed.
 */
export function YouTubeCard({
  image,
  overlayText,
  title,
  channel,
  duration = '14:02',
  tone = 'neutral',
  badge,
}: YouTubeCardProps) {
  const ring =
    tone === 'good'
      ? 'ring-2 ring-[#FF2D2D]'
      : tone === 'bad'
        ? 'ring-1 ring-white/10'
        : 'ring-1 ring-white/5';

  return (
    <div className="w-full">
      <div className={`relative aspect-video overflow-hidden rounded-xl bg-black ${ring}`}>
        <img
          src={image}
          alt={title}
          loading="lazy"
          className={`h-full w-full object-cover ${tone === 'bad' ? 'opacity-90' : ''}`}
        />

        {overlayText && (
          <span
            className="absolute inset-x-4 bottom-6 text-center leading-tight text-white/90"
            style={{ fontFamily: 'Arial, Helvetica, sans-serif', fontSize: 'clamp(10px, 1.5vw, 17px)' }}
          >
            {overlayText}
          </span>
        )}

        <span className="yt-font absolute bottom-2 right-2 rounded bg-black/80 px-1.5 py-0.5 text-[11px] font-medium text-white">
          {duration}
        </span>

        {badge && (
          <span
            className={`absolute left-3 top-3 rounded-full px-3 py-1 text-[10px] font-bold uppercase tracking-widest ${
              tone === 'good' ? 'bg-[#FF2D2D] text-white' : 'bg-white/10 text-white/70 backdrop-blur'
            }`}
          >
            {badge}
          </span>
        )}
      </div>

      <div className="mt-3 flex gap-3">
        <div className="yt-font mt-0.5 grid h-9 w-9 shrink-0 place-items-center rounded-full bg-gradient-to-br from-[#FF2D2D] to-[#7A0000] text-[13px] font-bold text-white">
          {channel.slice(0, 1)}
        </div>
        <div className="min-w-0">
          <p className="yt-font line-clamp-2 text-[15px] font-medium leading-snug text-white">{title}</p>
          <p className="yt-font mt-1 text-[13px] text-white/50">{channel}</p>
        </div>
      </div>
    </div>
  );
}
