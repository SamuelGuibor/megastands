import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Política de Privacidade",
  description: "Como a Mega Stands Curitiba coleta, usa e protege os seus dados pessoais (LGPD).",
};

export default function PoliticaPrivacidade() {
  return (
    <div className="wrap page-top" style={{ paddingBottom: 64 }}>
      <span className="eyebrow">Institucional</span>
      <div className="prose">
        <h1 className="display">Política de Privacidade</h1>
        <p>
          A Mega Stands Curitiba respeita a sua privacidade e trata os seus dados pessoais de acordo com a Lei Geral de
          Proteção de Dados (Lei nº 13.709/2018 — LGPD).
        </p>

        <h2 className="display">Dados que coletamos</h2>
        <p>
          Ao preencher o formulário de contato, coletamos: nome, telefone, empresa, feira em que irá participar,
          metragem e formato do estande, além da mensagem que você escrever. Não coletamos dados sensíveis.
        </p>

        <h2 className="display">Para que usamos</h2>
        <ul>
          <li>Responder ao seu pedido de orçamento e entrar em contato pelos canais informados;</li>
          <li>Elaborar propostas comerciais para o seu evento;</li>
          <li>Manter histórico de atendimento da nossa equipe comercial.</li>
        </ul>
        <p>Não vendemos, alugamos ou compartilhamos seus dados com terceiros para fins de marketing.</p>

        <h2 className="display">Armazenamento e segurança</h2>
        <p>
          Os dados ficam armazenados em banco de dados de acesso restrito à equipe da Mega Stands, protegido por login e
          senha. O envio de notificações internas por e-mail é feito por serviço seguro de e-mail transacional.
        </p>

        <h2 className="display">Seus direitos</h2>
        <p>
          Você pode solicitar, a qualquer momento, a confirmação, correção ou exclusão dos seus dados, escrevendo para{" "}
          <a href="mailto:adm@megastandscuritiba.com.br">adm@megastandscuritiba.com.br</a>. Responderemos no prazo legal.
        </p>

        <h2 className="display">Cookies</h2>
        <p>
          Este site não utiliza cookies de rastreamento ou publicidade. Podem ser usados apenas cookies técnicos
          essenciais ao funcionamento (como sessão da área administrativa).
        </p>

        <h2 className="display">Contato</h2>
        <p>
          Dúvidas sobre esta política: Mega Stands Curitiba — Av. República Argentina, 452, 4º andar, SL403, Água Verde,
          Curitiba/PR. E-mail: <a href="mailto:adm@megastandscuritiba.com.br">adm@megastandscuritiba.com.br</a>.
        </p>
        <p>Última atualização: julho de 2026.</p>
      </div>
    </div>
  );
}
