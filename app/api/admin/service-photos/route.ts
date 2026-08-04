import { NextResponse } from "next/server";
import sharp from "sharp";
import { prisma } from "@/lib/db";
import { SERVICES } from "@/lib/services";

// Galeria das páginas de especialidade — listagem e upload (protegido pelo
// middleware de sessão, como todo /api/admin/*).

export const dynamic = "force-dynamic";

const CATEGORIES = SERVICES.map((s) => s.slug);

export async function GET(req: Request) {
  const category = new URL(req.url).searchParams.get("category") ?? "";
  if (!CATEGORIES.includes(category)) {
    return NextResponse.json({ error: "Categoria inválida" }, { status: 400 });
  }
  const rows = await prisma.servicePhoto.findMany({
    where: { category },
    orderBy: [{ sortOrder: "asc" }, { id: "asc" }],
    select: { id: true, alt: true, sortOrder: true },
  });
  return NextResponse.json(rows);
}

export async function POST(req: Request) {
  const form = await req.formData();
  const category = String(form.get("category") || "");
  if (!CATEGORIES.includes(category)) {
    return NextResponse.json({ error: "Categoria inválida" }, { status: 400 });
  }

  const files = form.getAll("images").filter((f): f is File => f instanceof File && f.size > 0);
  if (files.length === 0) return NextResponse.json({ error: "Nenhuma foto enviada" }, { status: 400 });

  const max = await prisma.servicePhoto.aggregate({ _max: { sortOrder: true }, where: { category } });
  let order = (max._max.sortOrder ?? 0) + 1;

  const nome = SERVICES.find((s) => s.slug === category)?.titulo ?? category;
  let created = 0;
  for (const file of files) {
    if (file.size > 15 * 1024 * 1024) continue; // mesma trava do portfólio
    const input = Buffer.from(await file.arrayBuffer());
    // Duas resoluções prontas no upload: lightbox e card. `.rotate()` aplica a
    // orientação EXIF (foto de celular chega deitada sem isso).
    const base = sharp(input).rotate();
    const full = await base.clone().resize({ width: 1600, height: 1600, fit: "inside", withoutEnlargement: true }).webp({ quality: 82 }).toBuffer();
    const thumb = await base.clone().resize({ width: 640, height: 640, fit: "inside", withoutEnlargement: true }).webp({ quality: 76 }).toBuffer();
    await prisma.servicePhoto.create({
      data: { category, full, thumb, alt: `Projeto ${nome} — Mega Stands`, sortOrder: order++ },
    });
    created++;
  }

  return NextResponse.json({ created });
}
