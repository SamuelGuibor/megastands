import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";

// Serve uma foto de galeria de especialidade. `?size=thumb` devolve a versão
// de card (~640px); sem o parâmetro, a grande do lightbox (~1600px).
export async function GET(req: Request, { params }: { params: { id: string } }) {
  const id = Number(params.id);
  if (!Number.isInteger(id)) return new NextResponse("Not found", { status: 404 });

  const photo = await prisma.servicePhoto.findUnique({ where: { id } });
  if (!photo) return new NextResponse("Not found", { status: 404 });

  const size = new URL(req.url).searchParams.get("size");
  const data = size === "thumb" ? photo.thumb : photo.full;

  return new NextResponse(Buffer.from(data), {
    headers: {
      "Content-Type": "image/webp",
      // Imutável (upload novo gera id novo) — mesmo cache agressivo do portfólio.
      "Cache-Control": "public, max-age=31536000, immutable",
    },
  });
}
