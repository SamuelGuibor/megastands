import { NextResponse } from "next/server";
import sharp from "sharp";
import { prisma } from "@/lib/db";

export async function PUT(req: Request, { params }: { params: { id: string } }) {
  const id = Number(params.id);
  const existing = await prisma.project.findUnique({ where: { id } });
  if (!existing) return NextResponse.json({ error: "Projeto não encontrado" }, { status: 404 });

  const form = await req.formData();
  const data: Record<string, string> = {};
  for (const key of ["title", "local", "tipo", "area", "prazo", "desc"] as const) {
    const v = form.get(key);
    if (typeof v === "string") data[key] = v.trim();
  }

  const updated = await prisma.project.update({ where: { id }, data });

  // fotos novas são adicionadas ao projeto (sem apagar as existentes)
  for (const file of form.getAll("images")) {
    if (!(file instanceof File) || file.size === 0) continue;
    if (file.size > 15 * 1024 * 1024) continue;
    const input = Buffer.from(await file.arrayBuffer());
    const buf = await sharp(input).rotate().resize({ width: 1600, withoutEnlargement: true }).webp({ quality: 78 }).toBuffer();
    await prisma.imageAsset.create({ data: { mime: "image/webp", data: buf, projectId: id } });
  }

  return NextResponse.json(updated);
}

export async function DELETE(_req: Request, { params }: { params: { id: string } }) {
  const id = Number(params.id);
  const existing = await prisma.project.findUnique({ where: { id } });
  if (!existing) return NextResponse.json({ error: "Projeto não encontrado" }, { status: 404 });

  // as fotos do projeto são removidas em cascata pelo banco
  await prisma.project.delete({ where: { id } });
  return NextResponse.json({ ok: true });
}
