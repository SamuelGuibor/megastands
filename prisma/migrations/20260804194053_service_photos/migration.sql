-- CreateTable
CREATE TABLE "ServicePhoto" (
    "id" SERIAL NOT NULL,
    "category" TEXT NOT NULL,
    "alt" TEXT NOT NULL DEFAULT '',
    "sortOrder" INTEGER NOT NULL DEFAULT 0,
    "full" BYTEA NOT NULL,
    "thumb" BYTEA NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "ServicePhoto_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "ServicePhoto_category_sortOrder_idx" ON "ServicePhoto"("category", "sortOrder");
