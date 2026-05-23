/*
  Warnings:

  - You are about to drop the column `createdById` on the `Injury` table. All the data in the column will be lost.

*/
-- DropForeignKey
ALTER TABLE "Injury" DROP CONSTRAINT "Injury_createdById_fkey";

-- AlterTable
ALTER TABLE "Injury" DROP COLUMN "createdById";
