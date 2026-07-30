import { NextResponse } from "next/server";
import sharp from "sharp";
import { prisma } from "@/lib/db";

export const dynamic = "force-dynamic";

export async function GET() {
  const rows = await prisma.project.findMany({
    orderBy: [{ sortOrder: "asc" }, { id: "asc" }],
    select: {
      id: true,
      title: true,
      local: true,
      tipo: true,
      area: true,
      prazo: true,
      desc: true,
      images: { select: { id: true }, orderBy: { id: "asc" } },
    },
  });
  return NextResponse.json(rows.map((r) => ({ ...r, imageIds: r.images.map((i) => i.id) })));
}

// Redimensiona e comprime cada foto antes de salvar — o site carrega rápido
async function processImage(file: File) {
  const input = Buffer.from(await file.arrayBuffer());
  return sharp(input).rotate().resize({ width: 1600, withoutEnlargement: true }).webp({ quality: 78 }).toBuffer();
}

export async function POST(req: Request) {
  const form = await req.formData();
  const title = String(form.get("title") || "").trim();
  if (!title) return NextResponse.json({ error: "Título é obrigatório" }, { status: 400 });

  const max = await prisma.project.aggregate({ _max: { sortOrder: true } });
  const project = await prisma.project.create({
    data: {
      title,
      local: String(form.get("local") || "").trim(),
      tipo: String(form.get("tipo") || "").trim(),
      area: String(form.get("area") || "").trim(),
      prazo: String(form.get("prazo") || "").trim(),
      desc: String(form.get("desc") || "").trim(),
      sortOrder: (max._max.sortOrder ?? 0) + 1,
    },
  });

  for (const file of form.getAll("images")) {
    if (!(file instanceof File) || file.size === 0) continue;
    if (file.size > 15 * 1024 * 1024) continue;
    const data = await processImage(file);
    await prisma.imageAsset.create({ data: { mime: "image/webp", data, projectId: project.id } });
  }

  return NextResponse.json(project);
}
