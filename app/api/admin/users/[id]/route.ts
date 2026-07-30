import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { prisma } from "@/lib/db";
import { verifyToken, SESSION_COOKIE } from "@/lib/auth";

export async function DELETE(_req: Request, { params }: { params: { id: string } }) {
  const id = Number(params.id);
  const user = await prisma.adminUser.findUnique({ where: { id } });
  if (!user) return NextResponse.json({ error: "Admin não encontrado" }, { status: 404 });

  const token = cookies().get(SESSION_COOKIE)?.value;
  const me = token ? (await verifyToken(token))?.email : null;
  if (me && me === user.email) {
    return NextResponse.json({ error: "Você não pode excluir a sua própria conta" }, { status: 400 });
  }

  const total = await prisma.adminUser.count();
  if (total <= 1) return NextResponse.json({ error: "É preciso manter pelo menos um admin" }, { status: 400 });

  await prisma.adminUser.delete({ where: { id } });
  return NextResponse.json({ ok: true });
}
