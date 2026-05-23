/*
  Warnings:

  - Added the required column `SportId` to the `FitnessSchedule` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "FitnessSchedule" ADD COLUMN     "SportId" TEXT NOT NULL;

-- AddForeignKey
ALTER TABLE "FitnessSchedule" ADD CONSTRAINT "FitnessSchedule_SportId_fkey" FOREIGN KEY ("SportId") REFERENCES "Sport"("id") ON DELETE CASCADE ON UPDATE CASCADE;
