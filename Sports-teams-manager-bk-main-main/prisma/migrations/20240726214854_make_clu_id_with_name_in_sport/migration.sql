/*
  Warnings:

  - A unique constraint covering the columns `[name,clubId]` on the table `Sport` will be added. If there are existing duplicate values, this will fail.

*/
-- DropIndex
DROP INDEX "Sport_name_key";

-- CreateIndex
CREATE UNIQUE INDEX "Sport_name_clubId_key" ON "Sport"("name", "clubId");
