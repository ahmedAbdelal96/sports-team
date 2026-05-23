/*
  Warnings:

  - You are about to drop the column `createdBy` on the `Injury` table. All the data in the column will be lost.
  - Added the required column `createdById` to the `Injury` table without a default value. This is not possible if the table is not empty.

*/
-- DropForeignKey
ALTER TABLE "Injury" DROP CONSTRAINT "Injury_createdBy_fkey";

-- AlterTable
ALTER TABLE "Injury" DROP COLUMN "createdBy",
ADD COLUMN     "createdById" TEXT NOT NULL,
ALTER COLUMN "description" DROP NOT NULL;

-- AddForeignKey
ALTER TABLE "Injury" ADD CONSTRAINT "Injury_createdById_fkey" FOREIGN KEY ("createdById") REFERENCES "Supervisor"("id") ON DELETE CASCADE ON UPDATE CASCADE;
