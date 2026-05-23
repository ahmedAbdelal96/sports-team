/*
  Warnings:

  - You are about to drop the column `clubId` on the `TrainingSession` table. All the data in the column will be lost.

*/
-- DropForeignKey
ALTER TABLE "TrainingSession" DROP CONSTRAINT "TrainingSession_clubId_fkey";

-- AlterTable
ALTER TABLE "TrainingSession" DROP COLUMN "clubId";
