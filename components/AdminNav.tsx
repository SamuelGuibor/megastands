"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import LogoutButton from "@/components/LogoutButton";

const LINKS = [
  { href: "/admin/dashboard", label: "Contatos" },
  { href: "/admin/portfolio", label: "Portfólio" },
  { href: "/admin/galerias", label: "Galerias" },
  { href: "/admin/equipe", label: "Equipe" },
];

export default function AdminNav() {
  const pathname = usePathname();
  return (
    <div className="admin-nav">
      {LINKS.map((l) => (
        <Link key={l.href} href={l.href} className={pathname.startsWith(l.href) ? "active" : ""}>
          {l.label}
        </Link>
      ))}
      <Link href="/" target="_blank">
        Ver site ↗
      </Link>
      <LogoutButton />
    </div>
  );
}
