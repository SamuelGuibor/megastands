import { prisma } from "./db";

export type ProjectWithImages = {
  id: number;
  title: string;
  local: string;
  tipo: string;
  area: string;
  prazo: string;
  desc: string;
  imageIds: number[];
};

export async function getProjects(): Promise<ProjectWithImages[]> {
  const rows = await prisma.project.findMany({
    orderBy: [{ sortOrder: "asc" }, { id: "asc" }],
    select: {
      id: true,
      title: true,
      local: true,
      tipo: true,
      area: true,
      prazo: true,
      desc: true,
      images: { select: { id: true }, orderBy: { id: "asc" } },
    },
  });
  return rows.map((r) => ({ ...r, imageIds: r.images.map((i) => i.id), images: undefined }) as unknown as ProjectWithImages);
}
