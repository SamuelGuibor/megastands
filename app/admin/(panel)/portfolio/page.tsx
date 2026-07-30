"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import ConfirmDialog from "@/components/ConfirmDialog";

type Project = {
  id: number;
  title: string;
  local: string;
  tipo: string;
  area: string;
  prazo: string;
  desc: string;
  imageIds: number[];
};

const EMPTY = { title: "", local: "", tipo: "", area: "", prazo: "", desc: "" };

export default function PortfolioAdmin() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [form, setForm] = useState<typeof EMPTY>(EMPTY);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [status, setStatus] = useState<"idle" | "saving" | "err">("idle");
  const [confirmAction, setConfirmAction] = useState<{ title: string; desc: string; run: () => Promise<void> } | null>(null);
  const fileRef = useRef<HTMLInputElement>(null);

  const load = useCallback(async () => {
    const res = await fetch("/api/admin/projects", { cache: "no-store" });
    if (res.ok) setProjects(await res.json());
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  async function save(e: React.FormEvent) {
    e.preventDefault();
    setStatus("saving");
    const fd = new FormData();
    Object.entries(form).forEach(([k, v]) => fd.append(k, v));
    Array.from(fileRef.current?.files ?? []).forEach((file) => fd.append("images", file));

    const url = editingId ? `/api/admin/projects/${editingId}` : "/api/admin/projects";
    const res = await fetch(url, { method: editingId ? "PUT" : "POST", body: fd });
    if (!res.ok) {
      setStatus("err");
      return;
    }
    setForm(EMPTY);
    setEditingId(null);
    if (fileRef.current) fileRef.current.value = "";
    setStatus("idle");
    load();
  }

  function removeProject(p: Project) {
    setConfirmAction({
      title: `Excluir "${p.title}"?`,
      desc: "O projeto e todas as fotos dele saem do site na hora. Essa ação não pode ser desfeita.",
      run: async () => {
        await fetch(`/api/admin/projects/${p.id}`, { method: "DELETE" });
        if (editingId === p.id) {
          setEditingId(null);
          setForm(EMPTY);
        }
        load();
      },
    });
  }

  function removePhoto(imageId: number) {
    setConfirmAction({
      title: "Excluir esta foto?",
      desc: "Ela sai do projeto e do site na hora.",
      run: async () => {
        await fetch(`/api/admin/images/${imageId}`, { method: "DELETE" });
        load();
      },
    });
  }

  return (
    <>
      <span className="eyebrow">Painel</span>
      <h1 className="display" style={{ fontSize: 30, margin: "8px 0 4px" }}>
        Portfólio
      </h1>
      <p style={{ margin: 0, color: "var(--ink-dim)", fontSize: 14 }}>
        Adicione projetos com quantas fotos quiser — elas são comprimidas automaticamente para o site carregar rápido.
      </p>

      <div className="admin-card">
        <h3 style={{ margin: "0 0 16px", fontSize: 15, textTransform: "uppercase", letterSpacing: ".05em" }}>
          {editingId ? `Editando: projeto #${editingId}` : "Adicionar novo projeto"}
        </h3>
        <form onSubmit={save}>
          <div className="field-row">
            <div className="field">
              <label htmlFor="pj-title">Título *</label>
              <input id="pj-title" required value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} />
            </div>
            <div className="field">
              <label htmlFor="pj-local">Local (feira/cidade)</label>
              <input id="pj-local" value={form.local} onChange={(e) => setForm({ ...form, local: e.target.value })} />
            </div>
          </div>
          <div className="field-row">
            <div className="field">
              <label htmlFor="pj-tipo">Tipo (construído, misto...)</label>
              <input id="pj-tipo" value={form.tipo} onChange={(e) => setForm({ ...form, tipo: e.target.value })} />
            </div>
            <div className="field">
              <label htmlFor="pj-area">Metragem</label>
              <input id="pj-area" value={form.area} onChange={(e) => setForm({ ...form, area: e.target.value })} placeholder="ex.: 96 m²" />
            </div>
          </div>
          <div className="field-row">
            <div className="field">
              <label htmlFor="pj-prazo">Prazo de montagem</label>
              <input id="pj-prazo" value={form.prazo} onChange={(e) => setForm({ ...form, prazo: e.target.value })} placeholder="ex.: 4 dias" />
            </div>
            <div className="field">
              <label htmlFor="pj-img">Fotos {editingId ? "(as novas são adicionadas às existentes)" : "(pode selecionar várias)"}</label>
              <input id="pj-img" type="file" accept="image/*" multiple ref={fileRef} />
            </div>
          </div>
          <div className="field">
            <label htmlFor="pj-desc">Descrição (o que foi feito)</label>
            <textarea id="pj-desc" value={form.desc} onChange={(e) => setForm({ ...form, desc: e.target.value })} />
          </div>
          <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
            <button className="btn" type="submit" disabled={status === "saving"}>
              {status === "saving" ? "Salvando..." : editingId ? "Salvar alterações" : "Adicionar projeto"}
            </button>
            {editingId && (
              <button
                type="button"
                className="mini-btn"
                onClick={() => {
                  setEditingId(null);
                  setForm(EMPTY);
                  if (fileRef.current) fileRef.current.value = "";
                }}
              >
                Cancelar edição
              </button>
            )}
          </div>
          {status === "err" && <p className="form-err">Não foi possível salvar. Verifique os campos e tente de novo.</p>}
        </form>
      </div>

      <div className="admin-card">
        {projects.length === 0 && <p style={{ margin: 0, color: "var(--ink-dim)" }}>Nenhum projeto cadastrado.</p>}
        {projects.map((p) => (
          <div className="admin-list-item" key={p.id}>
            <div className="grow">
              <h4>{p.title}</h4>
              <p>{[p.tipo, p.local, p.area, p.prazo].filter(Boolean).join(" · ") || "sem detalhes"}</p>
              <div className="thumb-strip">
                {p.imageIds.map((id) => (
                  <div className="t" key={id}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={`/api/images/${id}`} alt="" loading="lazy" />
                    <button className="x" onClick={() => removePhoto(id)} aria-label="Excluir foto" title="Excluir foto">
                      ×
                    </button>
                  </div>
                ))}
                {p.imageIds.length === 0 && <p style={{ fontSize: 12, color: "var(--ink-dim)", margin: 0 }}>sem fotos</p>}
              </div>
            </div>
            <div style={{ display: "flex", gap: 8 }}>
              <button
                className="mini-btn"
                onClick={() => {
                  setEditingId(p.id);
                  setForm({ title: p.title, local: p.local, tipo: p.tipo, area: p.area, prazo: p.prazo, desc: p.desc });
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }}
              >
                Editar
              </button>
              <button className="mini-btn danger" onClick={() => removeProject(p)}>
                Excluir
              </button>
            </div>
          </div>
        ))}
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
