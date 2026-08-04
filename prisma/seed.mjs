import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";
import { readFileSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const prisma = new PrismaClient();
const here = dirname(fileURLToPath(import.meta.url));

const PROJECTS = [
  { files: ["foto1.jpg"], title: "Expo Apras 2025", local: "Expo Unimed — Curitiba/PR", tipo: "Stand construído", area: "96 m²", prazo: "4 dias", desc: "Stand de dois ambientes com sala de reunião fechada, depósito e testeira iluminada. Estrutura em madeira e vidro com pintura automotiva, projetada em 3D e aprovada pelo cliente antes da fabricação." },
  { files: ["misto.jpg"], title: "Feira do Móvel", local: "Expoara — Arapongas/PR", tipo: "Stand misto", area: "54 m²", prazo: "2 dias", desc: "Base modular octanorm com balcão central e testeira em marcenaria. A adesivagem completa dos painéis trouxe a identidade da marca com prazo e custo reduzidos." },
  { files: ["quiosque.jpg"], title: "Festival de Verão", local: "Litoral do Paraná", tipo: "Quiosque de ativação", area: "25 m²", prazo: "1 noite", desc: "Quiosque de design futurista para ativação de marca em área externa, dimensionado para fluxo intenso de público. Montagem noturna concluída antes da abertura dos portões." },
  { files: ["foto2.jpg"], title: "Congresso Médico PR", local: "Expo Unimed — Curitiba/PR", tipo: "Stand construído", area: "72 m²", prazo: "3 dias", desc: "Stand institucional com lounge de atendimento, painel retroiluminado e piso elevado. Acabamento em MDF e vidro com iluminação cênica." },
  { files: ["construido.jpg"], title: "Smart City Expo", local: "Curitiba/PR", tipo: "Projeto 3D → entrega", area: "120 m²", prazo: "5 dias", desc: "Do render à realidade: projeto aprovado em 3D e entregue fiel ao desenho — estrutura em dry wall e ferro com mezanino para reuniões." },
];

async function main() {
  const email = process.env.ADMIN_EMAIL || "admin@megastandscuritiba.com.br";
  const password = process.env.ADMIN_PASSWORD || "megastands2026";
  await prisma.adminUser.upsert({
    where: { email },
    update: {},
    create: { email, name: "Administrador", passwordHash: bcrypt.hashSync(password, 10) },
  });
  console.log("Admin:", email);

  if ((await prisma.project.count()) === 0) {
    let order = 0;
    for (const p of PROJECTS) {
      const project = await prisma.project.create({
        data: { title: p.title, local: p.local, tipo: p.tipo, area: p.area, prazo: p.prazo, desc: p.desc, sortOrder: order++ },
      });
      for (const file of p.files) {
        const data = readFileSync(join(here, "assets", file));
        await prisma.imageAsset.create({ data: { mime: "image/jpeg", data, projectId: project.id } });
      }
    }
    console.log("Projetos:", PROJECTS.length);
  } else {
    console.log("Projetos já existem — seed de portfólio pulado");
  }
}

main().finally(() => prisma.$disconnect());
