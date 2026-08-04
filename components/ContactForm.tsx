"use client";

import { useState } from "react";

const FORMATS = ["Modular", "Misto", "Construído"];

// Formata o telefone enquanto a pessoa digita: (41) 99590-0113 no celular,
// (41) 3029-2900 no fixo. Aceita colar número com +55 na frente.
function formatPhone(value: string) {
  let digits = value.replace(/\D/g, "");
  if (digits.length > 11 && digits.startsWith("55")) digits = digits.slice(2);
  digits = digits.slice(0, 11);

  if (digits.length <= 2) return digits ? `(${digits}` : "";

  const ddd = digits.slice(0, 2);
  const rest = digits.slice(2);
  // celular tem 9 dígitos (quebra em 5+4); fixo tem 8 (quebra em 4+4)
  const cut = rest.length > 8 ? 5 : 4;
  if (rest.length <= cut) return `(${ddd}) ${rest}`;
  return `(${ddd}) ${rest.slice(0, cut)}-${rest.slice(cut)}`;
}

export default function ContactForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "ok" | "err">("idle");
  const [phone, setPhone] = useState("");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());
    setStatus("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error();
      setStatus("ok");
      form.reset();
      setPhone("");
    } catch {
      setStatus("err");
    }
  }

  return (
    <form className="form-card" onSubmit={handleSubmit}>
      <div className="field-row">
        <div className="field">
          <label htmlFor="ct-name">Qual seu nome? *</label>
          <input id="ct-name" name="name" required maxLength={120} autoComplete="name" />
        </div>
        <div className="field">
          <label htmlFor="ct-phone">Telefone *</label>
          <input
            id="ct-phone"
            name="phone"
            type="tel"
            inputMode="tel"
            required
            maxLength={15}
            autoComplete="tel"
            placeholder="(41) 99999-9999"
            value={phone}
            onChange={(e) => setPhone(formatPhone(e.target.value))}
          />
        </div>
      </div>
      <div className="field">
        <label htmlFor="ct-company">Empresa</label>
        <input id="ct-company" name="company" maxLength={120} autoComplete="organization" />
      </div>
      <div className="field-row">
        <div className="field">
          <label htmlFor="ct-fair">Qual feira irá participar?</label>
          <input id="ct-fair" name="fair" maxLength={160} />
        </div>
        <div className="field">
          <label htmlFor="ct-size">Qual é a metragem  do estande?</label>
          <input id="ct-size" name="size" maxLength={60} placeholder="ex.: 6x4 m — 24 m²" />
        </div>
      </div>
      <div className="field" style={{ marginBottom: 0 }}>
        <label>Formato</label>
      </div>
      <div className="formats" role="radiogroup" aria-label="Formato do stand">
        {FORMATS.map((f) => (
          <label key={f} className="format-opt">
            <input type="radio" name="format" value={f} />
            <span>{f}</span>
          </label>
        ))}
      </div>
      <div className="field">
        <label htmlFor="ct-msg">Mensagem (opcional)</label>
        <textarea id="ct-msg" name="message" maxLength={2000} />
      </div>
      <button className="btn" type="submit" disabled={status === "sending"} style={{ width: "100%" }}>
        {status === "sending" ? "Enviando..." : "Enviar pedido de orçamento"}
      </button>
      {status === "ok" && (
        <p className="form-ok">Recebemos seu pedido! O comercial entra em contato ainda hoje. Obrigado!</p>
      )}
      {status === "err" && (
        <p className="form-err">
          Não conseguimos enviar agora. Tente novamente ou chame no WhatsApp (41) 99590-0113.
        </p>
      )}
    </form>
  );
}
