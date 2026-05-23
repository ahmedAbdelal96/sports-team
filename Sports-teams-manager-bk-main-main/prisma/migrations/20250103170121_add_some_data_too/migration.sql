-- AlterTable
ALTER TABLE "Injury" ADD COLUMN     "campId" TEXT,
ADD COLUMN     "fitnessScheduleId" TEXT,
ADD COLUMN     "matchId" TEXT,
ADD COLUMN     "traningSessionId" TEXT;

-- AddForeignKey
ALTER TABLE "Injury" ADD CONSTRAINT "Injury_traningSessionId_fkey" FOREIGN KEY ("traningSessionId") REFERENCES "TrainingSession"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Injury" ADD CONSTRAINT "Injury_matchId_fkey" FOREIGN KEY ("matchId") REFERENCES "Match"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Injury" ADD CONSTRAINT "Injury_campId_fkey" FOREIGN KEY ("campId") REFERENCES "Camp"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Injury" ADD CONSTRAINT "Injury_fitnessScheduleId_fkey" FOREIGN KEY ("fitnessScheduleId") REFERENCES "FitnessSchedule"("id") ON DELETE CASCADE ON UPDATE CASCADE;
