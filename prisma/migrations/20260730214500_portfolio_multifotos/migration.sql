-- Fotos múltiplas por projeto: ImageAsset passa a apontar para Project
ALTER TABLE "ImageAsset" ADD COLUMN "projectId" INTEGER;

-- Migra as capas existentes (Project.imageId) para a nova relação
UPDATE "ImageAsset" a SET "projectId" = p."id" FROM "Project" p WHERE p."imageId" = a."id";

ALTER TABLE "ImageAsset" ADD CONSTRAINT "ImageAsset_projectId_fkey" FOREIGN KEY ("projectId") REFERENCES "Project"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- Remove a coluna antiga de capa única
ALTER TABLE "Project" DROP CONSTRAINT "Project_imageId_fkey";
ALTER TABLE "Project" DROP COLUMN "imageId";

-- Editor de textos do site foi removido (edição fica só no portfólio)
DROP TABLE "SiteText";
