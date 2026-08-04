import Link from "next/link";
import { SERVICES, type ServiceDef } from "@/lib/services";
import GalleryLightbox from "@/components/GalleryLightbox";

export default function ServicePage({ svc }: { svc: ServiceDef }) {
  const others = SERVICES.filter((s) => s.slug !== svc.slug);
  return (
    <>
      {/* abertura: título, texto e foto grande */}
      <header className="svc-top">
        <div className="wrap">
          <Link className="back" href="/">
            ← Voltar ao início
          </Link>
          <h1 className="display">{svc.titulo}</h1>
          <p className="lead">{svc.lead}</p>
        </div>
        <div className="wrap">
          <div className="svc-photo">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={svc.foto} alt={svc.fotoAlt} />
          </div>
        </div>
      </header>

      {/* o que entregamos */}
      <section className="svc-detail">
        <div className="wrap">
          <div className="duo">
            <div>
              <h2 className="display">O que entregamos</h2>
              <ul className="feat">
                {svc.feats.map((f) => (
                  <li key={f.t}>
                    <b>{f.t}</b>
                    <span>{f.d}</span>
                  </li>
                ))}
              </ul>
            </div>
            <aside className="svc-aside">
              <h3 className="display">Materiais e detalhes</h3>
              <p>{svc.aside}</p>
              <div className="mats">
                {svc.mats.map((m) => (
                  <span key={m}>{m}</span>
                ))}
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* galeria de projetos reais desta especialidade */}
      <GalleryLightbox photos={svc.galeria} titulo={svc.titulo} />

      {/* outros serviços */}
      <section className="svc-others">
        <div className="wrap">
          <span className="eyebrow">Outros serviços</span>
          <h2 className="display">Veja também</h2>
          <div className="svc-cards">
            {others.map((o) => (
              <Link key={o.slug} className="svc-card" href={`/${o.slug}`}>
                <div className="thumb">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={o.fotoCard ?? o.foto} alt={o.fotoAlt} loading="lazy" />
                </div>
                <div className="txt">
                  <span className="num">{o.num}</span>
                  <h3>{o.titulo}</h3>
                  <p>{o.cardDesc}</p>
                  <span className="cta">Conhecer →</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="cta-band">
        <div className="wrap">
          <span className="eyebrow">Orçamento gratuito</span>
          <h2 className="display">Faça seu orçamento</h2>
          <p className="cta-sub">Envie a planta da feira ou só a ideia inicial — o comercial responde no mesmo dia.</p>
          <Link className="btn" href="/#contato">
            Falar com o comercial
          </Link>
        </div>
      </section>
    </>
  );
}
