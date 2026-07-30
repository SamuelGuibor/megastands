import type { Metadata } from "next";
import Link from "next/link";
import { TEXTS } from "@/lib/texts";

export const metadata: Metadata = {
  title: "Quem Somos",
  description: "Desde 2006 projetando e construindo stands em Curitiba: +5.000 projetos, +1.000 eventos, 235 mil m².",
};

export default function QuemSomos() {
  return (
    <>
      <div className="wrap page-top">
        <span className="eyebrow">Quem somos</span>
        <h1 className="display" style={{ fontSize: "clamp(30px,5.4vw,60px)", margin: "10px 0 16px" }}>
          Desde 2006 colocando marcas de pé
        </h1>
        <div className="prose">
          <p className="lead-text">{TEXTS.quem_somos}</p>
        </div>
        <div className="stats" style={{ marginTop: 40, border: "1px solid var(--line)", borderRadius: 8, overflow: "hidden" }}>
          <div className="stat">
            <b>+5.000</b>
            <span>projetos desenvolvidos</span>
          </div>
          <div className="stat">
            <b>+1.000</b>
            <span>eventos realizados</span>
          </div>
          <div className="stat">
            <b>235.055 m²</b>
            <span>construídos</span>
          </div>
        </div>
        <div className="quem-logo">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/logo.png" alt="Mega Stands Curitiba" width={681} height={366} loading="lazy" />
        </div>
      </div>
      <section className="cta-band">
        <div className="wrap">
          <span className="eyebrow">Orçamento gratuito</span>
          <h2 className="display">Vamos trabalhar juntos?</h2>
          <p className="cta-sub">Conte a ideia do seu stand — o comercial responde no mesmo dia.</p>
          <Link className="btn" href="/#contato">
            Pedir orçamento
          </Link>
        </div>
      </section>
    </>
  );
}
