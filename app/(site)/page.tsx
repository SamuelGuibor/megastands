import Link from "next/link";
import { getProjects } from "@/lib/content";
import { SERVICES } from "@/lib/services";
import { TEXTS } from "@/lib/texts";
import ProjectGallery from "@/components/ProjectGallery";
import ContactForm from "@/components/ContactForm";

export const dynamic = "force-dynamic";

export default async function Home() {
  const projects = await getProjects();

  return (
    <>
      <header className="hero">
        <div className="wrap">
          <div className="hero-grid">
            <div className="hero-copy">
              <span className="eyebrow">{TEXTS.hero_eyebrow}</span>
              <h1 className="display">
                {TEXTS.hero_title_a}
                <br />
                <em>{TEXTS.hero_title_b}</em>
              </h1>
              <p>{TEXTS.hero_sub}</p>
              <div className="hero-ctas">
                <Link className="btn" href="/#contato">
                  Falar com o comercial
                </Link>
                <Link className="btn ghost" href="/#projetos">
                  Ver projetos
                </Link>
              </div>
            </div>
            <div className="hero-photo">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/fotos/galeria/construidos-bierbaum-1.jpg" alt="Stand montado pela Mega Stands" />
            </div>
          </div>
        </div>
        <div className="stats">
          <div className="stat">
            <b>+5.000</b>
            <span>projetos</span>
          </div>
          <div className="stat">
            <b>+1.000</b>
            <span>eventos</span>
          </div>
          <div className="stat">
            <b>235.055 m²</b>
            <span>construídos</span>
          </div>
        </div>
      </header>

      <section id="servicos">
        <div className="wrap">
          <span className="eyebrow">Serviços</span>
          <h2 className="display">O stand certo para a sua marca</h2>
          <p className="sec-sub">{TEXTS.services_sub}</p>
          <div className="svc-cards">
            {SERVICES.map((s) => (
              <Link key={s.slug} className="svc-card" href={`/${s.slug}`}>
                <div className="thumb">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={s.fotoCard ?? s.foto} alt={s.fotoAlt} loading="lazy" />
                </div>
                <div className="txt">
                  <span className="num">{s.num}</span>
                  <h3>{s.titulo}</h3>
                  <p>{s.cardDesc}</p>
                  <span className="cta">Conhecer →</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section id="projetos" style={{ background: "var(--bg2)" }}>
        <div className="wrap">
          <span className="eyebrow">Destaques</span>
          <h2 className="display">Projetos já Realizados</h2>
          <p className="sec-sub">{TEXTS.portfolio_sub}</p>
          <ProjectGallery projects={projects} />
        </div>
      </section>

      <section id="contato">
        <div className="wrap">
          <span className="eyebrow">Contato</span>
          <h2 className="display">Vamos montar o seu próximo stand?</h2>
          <p className="sec-sub">{TEXTS.contact_sub}</p>
          <div className="contato-grid">
            <ContactForm />
            <div>
              <div className="c-item">
                <b>Comercial</b>Eduardo — +55 (41) 99590-0113
                comercial@megastandscuritiba.com.br
                <br />
              </div>
              <div className="c-item">
                Alexia — +55 (41) 99677-0109
                comercial1@megastandscuritiba.com.br
                <br />
              </div>
              <div className="c-item">
                <b>Endereço</b>Rua Nestor Pereira Habkost, 84
                <br />
                Barigui — Araucária/PR · CEP 83707-680
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
