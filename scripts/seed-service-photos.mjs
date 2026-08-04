// Importa as fotos estáticas de public/fotos/galeria para a tabela
// ServicePhoto — a partir daí a equipe gerencia tudo pelo painel (Galerias).
// Idempotente: só roda se a categoria ainda estiver vazia no banco.
//
// Uso:  node scripts/seed-service-photos.mjs
import { PrismaClient } from "@prisma/client";
import sharp from "sharp";
import { readFile } from "node:fs/promises";
import path from "node:path";

const prisma = new PrismaClient();
const dir = path.resolve("public/fotos/galeria");

const SEED = {
  "stands-construidos": [
    ["construidos-fsk.jpg", "Stand construído FSK com pórticos azuis e talhas em exposição"],
    ["construidos-schaeffler.jpg", "Stand construído Schaeffler com letreiro luminoso e ilhas de produto"],
    ["construidos-brustolin.jpg", "Stand construído Brustolin com testeira suspensa e vitrines refrigeradas"],
    ["construidos-bierbaum-1.jpg", "Stand construído da cervejaria Bierbaum em madeira e verde"],
    ["construidos-integralmedica-1.jpg", "Stand construído Integralmedica com treliças e LED"],
    ["construidos-bierbaum-2.jpg", "Fachada do stand Bierbaum com letras caixa e floreiras"],
    ["construidos-integralmedica-2.jpg", "Stand Integralmedica com balcão central iluminado"],
    ["construidos-sanwey.jpg", "Stand construído Sanwey com painéis gráficos e TV central"],
  ],
  "stands-mistos": [
    ["mistos-bacarin.jpg", "Stand misto Grupo Bacarin com vitrines modulares e marcenaria verde"],
    ["mistos-beltex.jpg", "Stand misto Beltex com testeira em marcenaria e vitrines de correias"],
    ["mistos-energis8.jpg", "Stand misto Energis 8 com painel gráfico e balcão laranja"],
  ],
  "stands-camarins": [
    ["camarins-credenciamento.jpg", "Balcão de credenciamento do Prêmio Queijos do Paraná"],
    ["camarins-bemvindos.jpg", "Painel de boas-vindas com lounge do Prêmio Queijos do Paraná"],
    ["camarins-quiosques.jpg", "Quiosques de universidades em evento no Paraná"],
  ],
};

for (const [category, files] of Object.entries(SEED)) {
  const existing = await prisma.servicePhoto.count({ where: { category } });
  if (existing > 0) {
    console.log(`${category}: já tem ${existing} foto(s) no banco — pulando.`);
    continue;
  }
  let order = 1;
  for (const [file, alt] of files) {
    const input = await readFile(path.join(dir, file));
    const base = sharp(input).rotate();
    const full = await base.clone().resize({ width: 1600, height: 1600, fit: "inside", withoutEnlargement: true }).webp({ quality: 82 }).toBuffer();
    const thumb = await base.clone().resize({ width: 640, height: 640, fit: "inside", withoutEnlargement: true }).webp({ quality: 76 }).toBuffer();
    await prisma.servicePhoto.create({ data: { category, alt, full, thumb, sortOrder: order++ } });
    console.log(`${category}: ${file} importada (${Math.round(full.length / 1024)} KB webp)`);
  }
}

await prisma.$disconnect();
console.log("Seed concluído.");
