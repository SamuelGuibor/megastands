"use client";

import { useCallback, useEffect, useState } from "react";
import ConfirmDialog from "@/components/ConfirmDialog";

type Lead = {
  id: number;
  name: string;
  phone: string;
  company: string | null;
  fair: string | null;
  size: string | null;
  format: string | null;
  message: string | null;
  createdAt: string;
};

const REFRESH_MS = 12_000;

export default function Dashboard() {
  const [leads, setLeads] = useState<Lead[] | null>(null);
  const [lastSync, setLastSync] = useState<Date | null>(null);
  const [toDelete, setToDelete] = useState<Lead | null>(null);

  const load = useCallback(async () => {
    try {
      const res = await fetch("/api/admin/leads", { cache: "no-store" });
      if (!res.ok) return;
      setLeads(await res.json());
      setLastSync(new Date());
    } catch {
      /* mantém a lista atual se a rede falhar */
    }
  }, []);

  useEffect(() => {
    load();
    const t = setInterval(load, REFRESH_MS);
    return () => clearInterval(t);
  }, [load]);

  async function remove(id: number) {
    await fetch(`/api/admin/leads/${id}`, { method: "DELETE" });
    setLeads((prev) => (prev ? prev.filter((l) => l.id !== id) : prev));
    setToDelete(null);
  }

  const now = new Date();
  const isToday = (d: string) => new Date(d).toDateString() === now.toDateString();
  const isThisWeek = (d: string) => now.getTime() - new Date(d).getTime() < 7 * 24 * 60 * 60 * 1000;
  const fmtDate = new Intl.DateTimeFormat("pt-BR", { day: "2-digit", month: "short", timeZone: "America/Sao_Paulo" });
  const fmtTime = new Intl.DateTimeFormat("pt-BR", { hour: "2-digit", minute: "2-digit", timeZone: "America/Sao_Paulo" });

  return (
    <>
      <span className="eyebrow">Painel</span>
      <h1 className="display" style={{ fontSize: 30, margin: "8px 0 4px" }}>
        Contatos recebidos
      </h1>
      <p style={{ margin: 0, color: "var(--ink-dim)", fontSize: 14 }}>
        Clientes que preencheram o formulário do site. Cada contato também é enviado por e-mail ao comercial.
      </p>

      <div className="dash-stats">
        <div className="dash-stat">
          <b>{leads ? leads.length : "—"}</b>
          <span>no total</span>
        </div>
        <div className="dash-stat">
          <b>{leads ? leads.filter((l) => isToday(l.createdAt)).length : "—"}</b>
          <span>hoje</span>
        </div>
        <div className="dash-stat">
          <b>{leads ? leads.filter((l) => isThisWeek(l.createdAt)).length : "—"}</b>
          <span>últimos 7 dias</span>
        </div>
      </div>

      <div className="dash-toolbar">
        <span className="sync">
          <span className="dot" aria-hidden="true"></span>
          Atualiza sozinho a cada {REFRESH_MS / 1000}s
          {lastSync && ` · última atualização ${fmtTime.format(lastSync)}`}
        </span>
        <button className="mini-btn" onClick={load}>
          Atualizar agora
        </button>
      </div>

      {leads && leads.length === 0 && (
        <div className="empty-state">
          <b>Nenhum contato por enquanto</b>
          Quando um cliente preencher o formulário do site, ele aparece aqui na hora — sem precisar recarregar.
        </div>
      )}

      <div className="lead-list">
        {(leads ?? []).map((l) => (
          <article className="lead-card" key={l.id}>
            <div className="lead-head">
              <h3>{l.name}</h3>
              {l.format && <span className="badge">{l.format}</span>}
              <time dateTime={l.createdAt}>
                {fmtDate.format(new Date(l.createdAt))} · {fmtTime.format(new Date(l.createdAt))}
              </time>
            </div>
            <div className="lead-info">
              <span>
                <b>Tel:</b> {l.phone}
              </span>
              {l.company && (
                <span>
                  <b>Empresa:</b> {l.company}
                </span>
              )}
              {l.fair && (
                <span>
                  <b>Feira:</b> {l.fair}
                </span>
              )}
              {l.size && (
                <span>
                  <b>Metragem:</b> {l.size}
                </span>
              )}
            </div>
            {l.message && <p className="lead-msg">{l.message}</p>}
            <div className="lead-actions">
              <a
                className="wa"
                href={`https://wa.me/55${l.phone.replace(/\D/g, "")}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                <svg viewBox="0 0 32 32" aria-hidden="true">
                  <path d="M16 3C9.4 3 4 8.4 4 15c0 2.1.6 4.2 1.7 6L4 29l8.2-1.6c1.2.6 2.5.9 3.8.9 6.6 0 12-5.4 12-12S22.6 3 16 3zm5.3 14.5c-.3-.1-1.7-.8-2-.9-.3-.1-.5-.1-.7.1-.2.3-.8.9-.9 1.1-.2.2-.3.2-.6.1-.3-.1-1.2-.4-2.3-1.4-.9-.8-1.4-1.7-1.6-2-.2-.3 0-.4.1-.6l.4-.5c.1-.2.2-.3.3-.5.1-.2 0-.4 0-.5l-.9-2.2c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.5s1.1 2.9 1.2 3.1c.1.2 2.1 3.2 5.1 4.5.7.3 1.3.5 1.7.6.7.2 1.4.2 1.9.1.6-.1 1.7-.7 2-1.4.2-.7.2-1.3.2-1.4-.1-.1-.3-.2-.6-.4z" />
                </svg>
                Chamar no WhatsApp
              </a>
              <button className="mini-btn danger" onClick={() => setToDelete(l)}>
                Excluir
              </button>
            </div>
          </article>
        ))}
      </div>

      <ConfirmDialog
        open={toDelete !== null}
        title={`Excluir o contato de ${toDelete?.name ?? ""}?`}
        description="Use quando o cliente já foi atendido ou for spam. Essa ação não pode ser desfeita."
        onConfirm={() => toDelete && remove(toDelete.id)}
        onCancel={() => setToDelete(null)}
      />
    </>
  );
}
