"use client";

import { useCallback, useEffect, useState } from "react";
import ConfirmDialog from "@/components/ConfirmDialog";

type AdminUser = { id: number; name: string; email: string };

export default function EquipeAdmin() {
  const [users, setUsers] = useState<AdminUser[]>([]);
  const [me, setMe] = useState<string | null>(null);
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [status, setStatus] = useState<"idle" | "saving">("idle");
  const [error, setError] = useState("");
  const [toDelete, setToDelete] = useState<AdminUser | null>(null);

  const load = useCallback(async () => {
    const res = await fetch("/api/admin/users", { cache: "no-store" });
    if (res.ok) {
      const data = await res.json();
      setUsers(data.users);
      setMe(data.me);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  async function save(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setStatus("saving");
    const res = await fetch("/api/admin/users", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });
    setStatus("idle");
    if (!res.ok) {
      const j = await res.json().catch(() => ({}));
      setError(j.error || "Não foi possível criar o admin");
      return;
    }
    setForm({ name: "", email: "", password: "" });
    load();
  }

  async function remove(id: number) {
    setToDelete(null);
    const res = await fetch(`/api/admin/users/${id}`, { method: "DELETE" });
    if (!res.ok) {
      const j = await res.json().catch(() => ({}));
      setError(j.error || "Não foi possível excluir");
      return;
    }
    load();
  }

  return (
    <>
      <span className="eyebrow">Painel</span>
      <h1 className="display" style={{ fontSize: 30, margin: "8px 0 4px" }}>
        Equipe
      </h1>
      <p style={{ margin: 0, color: "var(--ink-dim)", fontSize: 14 }}>
        Quem pode acessar este painel. Cada pessoa entra com o próprio e-mail e senha.
      </p>

      <div className="admin-card">
        <h3 style={{ margin: "0 0 16px", fontSize: 15, textTransform: "uppercase", letterSpacing: ".05em" }}>
          Adicionar admin
        </h3>
        <form onSubmit={save}>
          <div className="field-row">
            <div className="field">
              <label htmlFor="us-name">Nome *</label>
              <input id="us-name" required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
            </div>
            <div className="field">
              <label htmlFor="us-email">E-mail *</label>
              <input id="us-email" type="email" required value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
            </div>
          </div>
          <div className="field">
            <label htmlFor="us-pass">Senha * (mínimo 8 caracteres)</label>
            <input id="us-pass" type="password" required minLength={8} value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} autoComplete="new-password" />
          </div>
          <button className="btn" type="submit" disabled={status === "saving"}>
            {status === "saving" ? "Criando..." : "Criar admin"}
          </button>
          {error && <p className="form-err">{error}</p>}
        </form>
      </div>

      <div className="admin-card">
        {users.map((u) => (
          <div className="admin-list-item" key={u.id}>
            <div className="grow">
              <h4>
                {u.name} {u.email === me && <span className="badge">você</span>}
              </h4>
              <p>{u.email}</p>
            </div>
            {u.email !== me && (
              <button className="mini-btn danger" onClick={() => setToDelete(u)}>
                Excluir
              </button>
            )}
          </div>
        ))}
      </div>

      <ConfirmDialog
        open={toDelete !== null}
        title={`Remover ${toDelete?.name ?? ""} da equipe?`}
        description="A pessoa perde o acesso ao painel imediatamente."
        confirmLabel="Remover"
        onConfirm={() => toDelete && remove(toDelete.id)}
        onCancel={() => setToDelete(null)}
      />
    </>
  );
}
