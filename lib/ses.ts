import { SESClient, SendEmailCommand } from "@aws-sdk/client-ses";

type LeadInfo = {
  name: string;
  phone: string;
  company?: string;
  fair?: string;
  size?: string;
  format?: string;
  message?: string;
};

// Envia e-mail via AWS SES quando um cliente preenche o formulário.
// Se as credenciais não estiverem configuradas, apenas loga e segue —
// o lead já foi salvo no banco e aparece na dashboard.
export async function sendLeadEmail(lead: LeadInfo) {
  const { AWS_REGION, AWS_ACCESS_KEY_ID, AWS_SECRET_ACCESS_KEY, CONTACT_EMAIL_FROM, CONTACT_EMAIL_TO } = process.env;
  if (!AWS_ACCESS_KEY_ID || !AWS_SECRET_ACCESS_KEY || !CONTACT_EMAIL_FROM || !CONTACT_EMAIL_TO) {
    console.warn("[SES] credenciais AWS não configuradas — e-mail não enviado (lead salvo no banco)");
    return false;
  }

  const client = new SESClient({
    region: AWS_REGION || "us-east-1",
    credentials: { accessKeyId: AWS_ACCESS_KEY_ID, secretAccessKey: AWS_SECRET_ACCESS_KEY },
  });

  const lines = [
    `Nome: ${lead.name}`,
    `Telefone: ${lead.phone}`,
    lead.company && `Empresa: ${lead.company}`,
    lead.fair && `Feira: ${lead.fair}`,
    lead.size && `Metragem do estande: ${lead.size}`,
    lead.format && `Formato: ${lead.format}`,
    lead.message && `Mensagem: ${lead.message}`,
  ].filter(Boolean);

  const escapeHtml = (v: string) =>
    v.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

  const rows = [
    ["Nome", lead.name],
    ["Telefone", lead.phone],
    ["Empresa", lead.company],
    ["Feira", lead.fair],
    ["Metragem do estande", lead.size],
    ["Formato", lead.format],
  ]
    .filter(([, value]) => Boolean(value))
    .map(
      ([label, value]) => `
        <tr>
          <td style="padding:12px 20px;border-bottom:1px solid #2a2a30;color:#a3a39b;font-size:13px;white-space:nowrap;vertical-align:top;">${label}</td>
          <td style="padding:12px 20px;border-bottom:1px solid #2a2a30;color:#f4f3ee;font-size:14px;font-weight:600;">${escapeHtml(value as string)}</td>
        </tr>`
    )
    .join("");

  const messageBlock = lead.message
    ? `
      <tr>
        <td colspan="2" style="padding:20px;">
          <div style="color:#a3a39b;font-size:13px;margin-bottom:8px;">Mensagem</div>
          <div style="color:#f4f3ee;font-size:14px;line-height:1.6;background:#141417;border:1px solid #2a2a30;border-radius:8px;padding:14px 16px;white-space:pre-wrap;">${escapeHtml(
            lead.message
          )}</div>
        </td>
      </tr>`
    : "";

  const whatsappDigits = lead.phone.replace(/\D/g, "");

  const html = `
  <!DOCTYPE html>
  <html lang="pt-BR">
    <body style="margin:0;padding:0;background:#0d0d0f;font-family:Arial,Helvetica,sans-serif;">
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#0d0d0f;padding:32px 16px;">
        <tr>
          <td align="center">
            <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:560px;background:#1a1a1e;border:1px solid #2a2a30;border-radius:12px;overflow:hidden;">
              <tr>
                <td style="background:#f2e11c;padding:20px 24px;">
                  <span style="color:#0d0d0f;font-size:12px;font-weight:700;letter-spacing:1px;text-transform:uppercase;">Mega Stand Curitiba</span>
                  <div style="color:#0d0d0f;font-size:20px;font-weight:800;margin-top:4px;">Novo contato pelo site</div>
                </td>
              </tr>
              <tr>
                <td style="padding:4px 0 0 0;">
                  <table role="presentation" width="100%" cellpadding="0" cellspacing="0">
                    ${rows}
                    ${messageBlock}
                  </table>
                </td>
              </tr>
              <tr>
                <td style="padding:24px;">
                  <a href="https://wa.me/55${whatsappDigits}" style="display:inline-block;background:#25d366;color:#0d0d0f;text-decoration:none;font-weight:700;font-size:14px;padding:12px 22px;border-radius:8px;">
                    Chamar no WhatsApp
                  </a>
                </td>
              </tr>
              <tr>
                <td style="padding:16px 24px;border-top:1px solid #2a2a30;">
                  <span style="color:#a3a39b;font-size:12px;">Lead salvo automaticamente na dashboard.</span>
                </td>
              </tr>
            </table>
          </td>
        </tr>
      </table>
    </body>
  </html>`;

  await client.send(
    new SendEmailCommand({
      Source: CONTACT_EMAIL_FROM,
      Destination: { ToAddresses: [CONTACT_EMAIL_TO] },
      Message: {
        Subject: { Data: `Novo contato pelo site: ${lead.name}`, Charset: "UTF-8" },
        Body: {
          Text: { Data: lines.join("\n"), Charset: "UTF-8" },
          Html: { Data: html, Charset: "UTF-8" },
        },
      },
    })
  );
  return true;
}
