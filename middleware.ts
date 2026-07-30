import { NextRequest, NextResponse } from "next/server";
import { jwtVerify } from "jose";

async function hasValidSession(req: NextRequest) {
  const token = req.cookies.get("ms_session")?.value;
  if (!token) return false;
  try {
    await jwtVerify(token, new TextEncoder().encode(process.env.AUTH_SECRET || "dev-secret"));
    return true;
  } catch {
    return false;
  }
}

export async function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;

  // página de login: quem já está logado vai direto para a dashboard
  if (pathname === "/admin") {
    if (await hasValidSession(req)) {
      return NextResponse.redirect(new URL("/admin/dashboard", req.url));
    }
    return NextResponse.next();
  }

  if (pathname === "/api/admin/login") return NextResponse.next();

  if (await hasValidSession(req)) return NextResponse.next();

  return pathname.startsWith("/api/")
    ? NextResponse.json({ error: "Não autorizado" }, { status: 401 })
    : NextResponse.redirect(new URL("/admin", req.url));
}

export const config = {
  matcher: ["/admin/:path*", "/api/admin/:path*"],
};
