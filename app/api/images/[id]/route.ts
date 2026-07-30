import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";

export async function GET(_req: Request, { params }: { params: { id: string } }) {
  const id = Number(params.id);
  if (!Number.isInteger(id)) return new NextResponse("Not found", { status: 404 });

  const img = await prisma.imageAsset.findUnique({ where: { id } });
  if (!img) return new NextResponse("Not found", { status: 404 });

  return new NextResponse(Buffer.from(img.data), {
    headers: {
      "Content-Type": img.mime,
      // As imagens são imutáveis (upload novo gera id novo) — cache agressivo p/ carregar rápido
      "Cache-Control": "public, max-age=31536000, immutable",
    },
  });
}
