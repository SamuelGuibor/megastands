import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import bcrypt from "bcryptjs";
import { prisma } from "@/lib/db";
import { verifyToken, SESSION_COOKIE } from "@/lib/auth";

export const dynamic = "force-dynamic";

async function currentEmail() {
  const token = cookies().get(SESSION_COOKIE)?.value;
  if (!token) return null;
  return (await verifyToken(token))?.email ?? null;
}

export async function GET() {
  const [me, users] = await Promise.all([
    currentEmail(),
    prisma.adminUser.findMany({ orderBy: { id: "asc" }, select: { id: true, name: true, email: true } }),
  ]);
  return NextResponse.json({ me, users });
}

export async function POST(req: Request) {
  let body: { name?: string; email?: string; password?: string };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Corpo inválido" }, { status: 400 });
  }

  const name = (body.name || "").trim();
  const email = (body.email || "").trim().toLowerCase();
  const password = body.password || "";
  if (!name || !email.includes("@")) return NextResponse.json({ error: "Nome e e-mail válidos são obrigatórios" }, { status: 400 });
  if (password.length < 8) return NextResponse.json({ error: "A senha precisa ter pelo menos 8 caracteres" }, { status: 400 });

  const exists = await prisma.adminUser.findUnique({ where: { email } });
  if (exists) return NextResponse.json({ error: "Já existe um admin com esse e-mail" }, { status: 409 });

  const user = await prisma.adminUser.create({
    data: { name, email, passwordHash: bcrypt.hashSync(password, 10) },
    select: { id: true, name: true, email: true },
  });
  return NextResponse.json(user);
}
