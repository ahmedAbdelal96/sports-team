/*
  Warnings:

  - You are about to drop the column `traningSessionId` on the `Injury` table. All the data in the column will be lost.

*/
-- DropForeignKey
ALTER TABLE "Injury" DROP CONSTRAINT "Injury_traningSessionId_fkey";

-- AlterTable
ALTER TABLE "Injury" DROP COLUMN "traningSessionId",
ADD COLUMN     "trainingSessionId" TEXT;

-- AddForeignKey
ALTER TABLE "Injury" ADD CONSTRAINT "Injury_trainingSessionId_fkey" FOREIGN KEY ("trainingSessionId") REFERENCES "TrainingSession"("id") ON DELETE CASCADE ON UPDATE CASCADE;
