"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

export default function AdminLogin() {
  const router = useRouter();
  const [err, setErr] = useState("");
  const [sending, setSending] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setErr("");
    setSending(true);
    const data = Object.fromEntries(new FormData(e.currentTarget).entries());
    try {
      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) {
        const j = await res.json().catch(() => ({}));
        setErr(j.error || "Falha no login");
        return;
      }
      router.push("/admin/dashboard");
      router.refresh();
    } finally {
      setSending(false);
    }
  }

  return (
    <div className="wrap">
      <div className="login-box">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/logo.png" alt="Mega Stands Curitiba" width={104} height={56} style={{ height: 56, width: "auto", margin: "0 auto 24px" }} />
        <div className="admin-card">
          <h1 className="display" style={{ fontSize: 20, margin: "0 0 4px" }}>
            Acesso restrito
          </h1>
          <p style={{ margin: "0 0 20px", fontSize: 13, color: "var(--ink-dim)" }}>
            Somente equipe Mega Stands — edição de fotos, textos e contatos
          </p>
          <form onSubmit={handleSubmit}>
            <div className="field">
              <label htmlFor="lg-email">E-mail</label>
              <input id="lg-email" name="email" type="email" required autoComplete="username" />
            </div>
            <div className="field">
              <label htmlFor="lg-pass">Senha</label>
              <input id="lg-pass" name="password" type="password" required autoComplete="current-password" />
            </div>
            <button className="btn" type="submit" disabled={sending} style={{ width: "100%" }}>
              {sending ? "Entrando..." : "Entrar"}
            </button>
            {err && <p className="form-err">{err}</p>}
          </form>
        </div>
      </div>
    </div>
  );
}
