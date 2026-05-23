/*
  Warnings:

  - Added the required column `endDate` to the `Camp` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "Camp" ADD COLUMN     "endDate" TIMESTAMP(3) NOT NULL;

-- AlterTable
ALTER TABLE "CampTrainings" ADD COLUMN     "duration" INTEGER;
