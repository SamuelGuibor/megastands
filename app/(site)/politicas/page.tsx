import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Políticas Gerais",
  description: "Termos de uso, orçamentos, direitos autorais e condições gerais da Mega Stands Curitiba.",
};

export default function Politicas() {
  return (
    <div className="wrap page-top" style={{ paddingBottom: 64 }}>
      <span className="eyebrow">Institucional</span>
      <div className="prose">
        <h1 className="display">Políticas Gerais</h1>

        <h2 className="display">Termos de uso do site</h2>
        <p>
          O conteúdo deste site (textos, fotos de projetos, logotipo e identidade visual) pertence à Mega Stands
          Curitiba e não pode ser reproduzido sem autorização. As fotos de portfólio retratam projetos reais executados
          pela empresa.
        </p>

        <h2 className="display">Orçamentos</h2>
        <p>
          Os orçamentos solicitados pelo site ou WhatsApp são gratuitos e não geram compromisso. Valores e prazos são
          confirmados somente em proposta comercial formal, após análise da planta da feira, metragem e requisitos do
          projeto.
        </p>

        <h2 className="display">Projetos e aprovação</h2>
        <p>
          Todo stand é apresentado em projeto 3D para aprovação do cliente antes da fabricação. Alterações após a
          aprovação podem impactar prazo e valor, sempre comunicadas antes da execução.
        </p>

        <h2 className="display">Montagem e desmontagem</h2>
        <p>
          A montagem segue o cronograma oficial do evento/pavilhão e as normas do promotor da feira. A desmontagem e a
          retirada dos materiais são de responsabilidade da Mega Stands, dentro dos horários estabelecidos pela
          organização.
        </p>

        <h2 className="display">Atendimento</h2>
        <p>
          Nosso atendimento comercial funciona em horário comercial, de segunda a sexta. Os canais oficiais são os
          telefones, e-mails e WhatsApp listados no rodapé deste site.
        </p>

        <p>Última atualização: julho de 2026.</p>
      </div>
    </div>
  );
}
