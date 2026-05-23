/*
  Warnings:

  - You are about to drop the column `SportId` on the `FitnessSchedule` table. All the data in the column will be lost.
  - Added the required column `sportId` to the `FitnessSchedule` table without a default value. This is not possible if the table is not empty.

*/
-- DropForeignKey
ALTER TABLE "FitnessSchedule" DROP CONSTRAINT "FitnessSchedule_SportId_fkey";

-- AlterTable
ALTER TABLE "FitnessSchedule" DROP COLUMN "SportId",
ADD COLUMN     "sportId" TEXT NOT NULL;

-- AddForeignKey
ALTER TABLE "FitnessSchedule" ADD CONSTRAINT "FitnessSchedule_sportId_fkey" FOREIGN KEY ("sportId") REFERENCES "Sport"("id") ON DELETE CASCADE ON UPDATE CASCADE;
