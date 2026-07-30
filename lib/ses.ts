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

  await client.send(
    new SendEmailCommand({
      Source: CONTACT_EMAIL_FROM,
      Destination: { ToAddresses: [CONTACT_EMAIL_TO] },
      Message: {
        Subject: { Data: `Novo contato pelo site: ${lead.name}`, Charset: "UTF-8" },
        Body: { Text: { Data: lines.join("\n"), Charset: "UTF-8" } },
      },
    })
  );
  return true;
}
