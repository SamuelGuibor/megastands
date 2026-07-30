import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { sendLeadEmail } from "@/lib/ses";

export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Corpo inválido" }, { status: 400 });
  }

  const s = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "");
  const name = s(body.name, 120);
  const phone = s(body.phone, 30);
  if (!name || !phone) {
    return NextResponse.json({ error: "Nome e telefone são obrigatórios" }, { status: 400 });
  }

  const lead = {
    name,
    phone,
    company: s(body.company, 120) || null,
    fair: s(body.fair, 160) || null,
    size: s(body.size, 60) || null,
    format: s(body.format, 30) || null,
    message: s(body.message, 2000) || null,
  };

  await prisma.lead.create({ data: lead });

  // E-mail é melhor-esforço: o lead já está salvo e visível na dashboard.
  try {
    await sendLeadEmail({
      name: lead.name,
      phone: lead.phone,
      company: lead.company ?? undefined,
      fair: lead.fair ?? undefined,
      size: lead.size ?? undefined,
      format: lead.format ?? undefined,
      message: lead.message ?? undefined,
    });
  } catch (err) {
    console.error("[SES] falha ao enviar e-mail de lead:", err);
  }

  return NextResponse.json({ ok: true });
}
