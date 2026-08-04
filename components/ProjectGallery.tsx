"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { ProjectWithImages } from "@/lib/content";

export default function ProjectGallery({ projects }: { projects: ProjectWithImages[] }) {
  const [open, setOpen] = useState<ProjectWithImages | null>(null);
  const [photo, setPhoto] = useState(0);
  const railRef = useRef<HTMLDivElement>(null);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(false);

  // controla a visibilidade das setas do carrossel.
  // Os setters usam a forma funcional com checagem de igualdade: no celular a barra
  // de endereço do navegador dispara "resize" em rajada durante a rolagem, e sem isso
  // cada evento causaria um re-render à toa, travando a rolagem da página.
  const updateArrows = useCallback(() => {
    const el = railRef.current;
    if (!el) return;
    const prev = el.scrollLeft > 8;
    const next = el.scrollLeft + el.clientWidth < el.scrollWidth - 8;
    setCanPrev((v) => (v === prev ? v : prev));
    setCanNext((v) => (v === next ? v : next));
  }, []);

  useEffect(() => {
    updateArrows();
    const el = railRef.current;
    if (!el) return;
    el.addEventListener("scroll", updateArrows, { passive: true });
    window.addEventListener("resize", updateArrows, { passive: true });
    return () => {
      el.removeEventListener("scroll", updateArrows);
      window.removeEventListener("resize", updateArrows);
    };
  }, [updateArrows, projects.length]);

  function slide(dir: 1 | -1) {
    const el = railRef.current;
    if (!el) return;
    // avança quase uma "tela" de cards, como nas prateleiras de streaming
    el.scrollBy({ left: dir * Math.max(el.clientWidth * 0.85, 260), behavior: "smooth" });
  }

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(null);
      if (e.key === "ArrowRight") setPhoto((p) => Math.min(p + 1, open.imageIds.length - 1));
      if (e.key === "ArrowLeft") setPhoto((p) => Math.max(p - 1, 0));
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  function show(p: ProjectWithImages) {
    setOpen(p);
    setPhoto(0);
  }

  const many = (open?.imageIds.length ?? 0) > 1;

  return (
    <>
      <div className="rail-wrap">
        <button className="rail-btn prev" onClick={() => slide(-1)} hidden={!canPrev} aria-label="Projetos anteriores">
          ‹
        </button>
        <button className="rail-btn next" onClick={() => slide(1)} hidden={!canNext} aria-label="Próximos projetos">
          ›
        </button>
        <div className="portfolio" ref={railRef}>
        {projects.map((p) => (
          <button key={p.id} className="ph" onClick={() => show(p)} aria-label={`Ver detalhes: ${p.title}`}>
            {p.imageIds[0] && (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={`/api/images/${p.imageIds[0]}`} alt={p.title} loading="lazy" />
            )}
            {p.imageIds.length > 1 && (
              <span className="count">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M4 6h2l1.5-2h9L18 6h2a2 2 0 012 2v11a2 2 0 01-2 2H4a2 2 0 01-2-2V8a2 2 0 012-2zm8 3a5 5 0 100 10 5 5 0 000-10zm0 2a3 3 0 110 6 3 3 0 010-6z" />
                </svg>
                {p.imageIds.length}
              </span>
            )}
            <span className="cap">
              <b>{p.title}</b>
              {/* <span>{[p.tipo, p.local].filter(Boolean).join(" · ")}</span> */}
            </span>
          </button>
        ))}
        </div>
        <p className="rail-hint">← Arraste para o lado para ver mais projetos</p>
      </div>

      {open && (
        <div className="pj-overlay" onClick={(e) => e.target === e.currentTarget && setOpen(null)}>
          <div className="pj-modal" role="dialog" aria-modal="true" aria-label={open.title}>
            <div className="pj-main">
              {open.imageIds.length > 0 && (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={`/api/images/${open.imageIds[photo]}`} alt={`${open.title} — foto ${photo + 1}`} />
              )}
              <button className="pj-close" onClick={() => setOpen(null)} aria-label="Fechar">
                ×
              </button>
              {many && photo > 0 && (
                <button className="pj-arrow prev" onClick={() => setPhoto(photo - 1)} aria-label="Foto anterior">
                  ‹
                </button>
              )}
              {many && photo < open.imageIds.length - 1 && (
                <button className="pj-arrow next" onClick={() => setPhoto(photo + 1)} aria-label="Próxima foto">
                  ›
                </button>
              )}
              {many && (
                <span className="pj-counter">
                  {photo + 1} / {open.imageIds.length}
                </span>
              )}
            </div>
            {many && (
              <div className="pj-thumbs">
                {open.imageIds.map((id, i) => (
                  <button key={id} className={i === photo ? "active" : ""} onClick={() => setPhoto(i)} aria-label={`Foto ${i + 1}`}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={`/api/images/${id}`} alt="" loading="lazy" />
                  </button>
                ))}
              </div>
            )}
            <div className="pj-body">
              <h4>{open.title}</h4>
              <div className="pj-chips">
                {open.local && <span>📍 {open.local}</span>}
                {open.tipo && <span>{open.tipo}</span>}
                {open.area && (
                  <span>
                    <b>{open.area}</b>
                  </span>
                )}
                {open.prazo && <span>montagem em {open.prazo}</span>}
              </div>
              {open.desc && <p className="pj-desc">{open.desc}</p>}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
