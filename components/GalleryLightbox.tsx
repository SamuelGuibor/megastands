"use client";

import { useCallback, useEffect, useState } from "react";

// Galeria de fotos das páginas de serviço, com lightbox próprio.
//
// Mobile primeiro: o grid vira coluna dupla, o lightbox ocupa a tela toda e
// troca de foto por deslize (touch) além das setas. No desktop, setas do
// teclado e Esc também funcionam.
//
// As fotos são servidas em duas resoluções geradas no build dos assets
// (ver scripts de otimização): o grid usa a versão de card e o lightbox a
// versão grande — assim a listagem carrega leve mesmo no 4G.

export type GalleryPhoto = {
  /** Versão grande (lightbox), ~1600px. */
  src: string;
  /** Versão de card (grid), ~640px. Se ausente, usa a grande. */
  thumb?: string;
  alt: string;
};

export default function GalleryLightbox({ photos, titulo }: { photos: GalleryPhoto[]; titulo: string }) {
  const [open, setOpen] = useState<number | null>(null);
  const [touchX, setTouchX] = useState<number | null>(null);

  const prev = useCallback(
    () => setOpen((i) => (i === null ? null : (i + photos.length - 1) % photos.length)),
    [photos.length],
  );
  const next = useCallback(
    () => setOpen((i) => (i === null ? null : (i + 1) % photos.length)),
    [photos.length],
  );

  // Teclado: Esc fecha, setas navegam. Só enquanto o lightbox está aberto.
  useEffect(() => {
    if (open === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(null);
      if (e.key === "ArrowLeft") prev();
      if (e.key === "ArrowRight") next();
    };
    window.addEventListener("keydown", onKey);
    // Trava o scroll da página atrás do lightbox.
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [open, prev, next]);

  if (photos.length === 0) return null;

  return (
    <section className="gal">
      <div className="wrap">
        <span className="eyebrow">Galeria</span>
        <h2 className="display">Projetos de {titulo}</h2>
        <div className="gal-grid">
          {photos.map((p, i) => (
            <button
              key={p.src}
              type="button"
              className="gal-item"
              onClick={() => setOpen(i)}
              aria-label={`Ampliar foto: ${p.alt}`}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={p.thumb ?? p.src} alt={p.alt} loading="lazy" decoding="async" />
            </button>
          ))}
        </div>
      </div>

      {open !== null && (
        <div
          className="gal-lb"
          role="dialog"
          aria-modal="true"
          aria-label={`Foto ${open + 1} de ${photos.length}`}
          onClick={() => setOpen(null)}
          onTouchStart={(e) => setTouchX(e.touches[0].clientX)}
          onTouchEnd={(e) => {
            if (touchX === null) return;
            const dx = e.changedTouches[0].clientX - touchX;
            if (dx > 48) prev();
            else if (dx < -48) next();
            setTouchX(null);
          }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={photos[open].src}
            alt={photos[open].alt}
            onClick={(e) => e.stopPropagation()}
          />

          <button type="button" className="gal-close" aria-label="Fechar" onClick={() => setOpen(null)}>
            ×
          </button>
          {photos.length > 1 && (
            <>
              <button
                type="button"
                className="gal-nav gal-prev"
                aria-label="Foto anterior"
                onClick={(e) => { e.stopPropagation(); prev(); }}
              >
                ‹
              </button>
              <button
                type="button"
                className="gal-nav gal-next"
                aria-label="Próxima foto"
                onClick={(e) => { e.stopPropagation(); next(); }}
              >
                ›
              </button>
            </>
          )}
          <span className="gal-count">{open + 1} / {photos.length}</span>
        </div>
      )}
    </section>
  );
}
