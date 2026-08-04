"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import ConfirmDialog from "@/components/ConfirmDialog";
import { SERVICES } from "@/lib/services";

// Galerias das páginas de especialidade (Construídos, Octanorm, Mistos,
// Camarins e quiosques). Upload múltiplo; cada foto é comprimida em duas
// resoluções no servidor. Excluir tira do site na hora.

type Photo = { id: number; alt: string; sortOrder: number };

export default function GaleriasAdmin() {
  const [category, setCategory] = useState(SERVICES[0].slug);
  const [photos, setPhotos] = useState<Photo[]>([]);
  const [status, setStatus] = useState<"idle" | "saving" | "err">("idle");
  const [confirmAction, setConfirmAction] = useState<{ title: string; desc: string; run: () => Promise<void> } | null>(null);
  const fileRef = useRef<HTMLInputElement>(null);

  const load = useCallback(async () => {
    const res = await fetch(`/api/admin/service-photos?category=${category}`, { cache: "no-store" });
    if (res.ok) setPhotos(await res.json());
  }, [category]);

  useEffect(() => {
    load();
  }, [load]);

  async function upload(e: React.FormEvent) {
    e.preventDefault();
    const files = Array.from(fileRef.current?.files ?? []);
    if (files.length === 0) return;
    setStatus("saving");
    const fd = new FormData();
    fd.append("category", category);
    files.forEach((f) => fd.append("images", f));
    const res = await fetch("/api/admin/service-photos", { method: "POST", body: fd });
    if (!res.ok) {
      setStatus("err");
      return;
    }
    if (fileRef.current) fileRef.current.value = "";
    setStatus("idle");
    load();
  }

  function removePhoto(p: Photo) {
    setConfirmAction({
      title: "Excluir esta foto?",
      desc: "Ela sai da galeria e do site na hora. Essa ação não pode ser desfeita.",
      run: async () => {
        await fetch(`/api/admin/service-photos/${p.id}`, { method: "DELETE" });
        load();
      },
    });
  }

  const current = SERVICES.find((s) => s.slug === category)!;

  return (
    <>
      <span className="eyebrow">Painel</span>
      <h1 className="display" style={{ fontSize: 30, margin: "8px 0 4px" }}>
        Galerias
      </h1>
      <p style={{ margin: 0, color: "var(--ink-dim)", fontSize: 14 }}>
        Fotos que aparecem na galeria de cada página de especialidade. São comprimidas automaticamente
        (versão de card + versão ampliada do lightbox).
      </p>

      <div className="admin-card">
        <div className="gal-tabs">
          {SERVICES.map((s) => (
            <button
              key={s.slug}
              type="button"
              className={`mini-btn ${s.slug === category ? "active" : ""}`}
              onClick={() => setCategory(s.slug)}
            >
              {s.num} · {s.titulo}
            </button>
          ))}
        </div>

        <form onSubmit={upload} style={{ marginTop: 18 }}>
          <div className="field">
            <label htmlFor="gal-img">Adicionar fotos em “{current.titulo}” (pode selecionar várias)</label>
            <input id="gal-img" type="file" accept="image/*" multiple ref={fileRef} />
          </div>
          <button className="btn" type="submit" disabled={status === "saving"}>
            {status === "saving" ? "Enviando..." : "Enviar fotos"}
          </button>
          {status === "err" && <p className="form-err">Não foi possível enviar. Tente de novo.</p>}
        </form>
      </div>

      <div className="admin-card">
        {photos.length === 0 && (
          <p style={{ margin: 0, color: "var(--ink-dim)" }}>
            Nenhuma foto no banco para esta categoria — a página está usando as fotos fixas do site.
            Ao enviar a primeira, a galeria passa a mostrar só o que estiver aqui.
          </p>
        )}
        <div className="thumb-strip" style={{ flexWrap: "wrap" }}>
          {photos.map((p) => (
            <div className="t" key={p.id}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={`/api/service-photos/${p.id}?size=thumb`} alt={p.alt} loading="lazy" />
              <button className="x" onClick={() => removePhoto(p)} aria-label="Excluir foto" title="Excluir foto">
                ×
              </button>
            </div>
          ))}
        </div>
      </div>

      <ConfirmDialog
        open={confirmAction !== null}
        title={confirmAction?.title ?? ""}
        description={confirmAction?.desc}
        onConfirm={async () => {
          const a = confirmAction;
          setConfirmAction(null);
          await a?.run();
        }}
        onCancel={() => setConfirmAction(null)}
      />
    </>
  );
}
