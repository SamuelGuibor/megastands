"use client";

import Link from "next/link";
import { useState } from "react";

const LINKS = [
  { href: "/", label: "Início" },
  { href: "/stands-construidos", label: "Construídos" },
  { href: "/stand-de-octanorm", label: "Octanorm" },
  { href: "/stands-mistos", label: "Mistos" },
  { href: "/stands-camarins", label: "Camarins e quiosques" },
  { href: "/quem-somos", label: "Quem somos" },
  { href: "/#contato", label: "Contato" },
];

export default function Nav() {
  const [open, setOpen] = useState(false);
  return (
    <div className="topbar">
      <div className="wrap">
        <nav className="mainnav" aria-label="Principal">
          <Link href="/" onClick={() => setOpen(false)}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            {/* dimensões reais do arquivo: reservam o espaço antes de carregar e evitam o header pular */}
            <img className="logo-img" src="/logo.png" alt="Mega Stands Curitiba" width={681} height={366} fetchPriority="high" />
          </Link>
          <button className="burger" aria-label="Abrir menu" aria-expanded={open} onClick={() => setOpen(!open)}>
            ☰
          </button>
          <div className={`nav-links${open ? " open" : ""}`}>
            {LINKS.map((l) => (
              <Link key={l.href} href={l.href} onClick={() => setOpen(false)}>
                {l.label}
              </Link>
            ))}
          </div>
          <Link className="btn nav-cta" href="/#contato">
            Orçamento
          </Link>
        </nav>
      </div>
    </div>
  );
}
