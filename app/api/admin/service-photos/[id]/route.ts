import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";

// Exclusão de foto da galeria de especialidade (protegido pelo middleware).
export async function DELETE(_req: Request, { params }: { params: { id: string } }) {
  const id = Number(params.id);
  if (!Number.isInteger(id)) return NextResponse.json({ error: "Id inválido" }, { status: 400 });
  await prisma.servicePhoto.delete({ where: { id } }).catch(() => null);
  return NextResponse.json({ ok: true });
}
