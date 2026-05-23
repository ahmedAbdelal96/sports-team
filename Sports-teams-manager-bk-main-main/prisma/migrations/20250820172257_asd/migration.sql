-- DropForeignKey
ALTER TABLE "public"."Camp" DROP CONSTRAINT "Camp_seasonId_fkey";

-- DropForeignKey
ALTER TABLE "public"."Certificates" DROP CONSTRAINT "Certificates_userId_fkey";

-- DropForeignKey
ALTER TABLE "public"."FitnessSchedule" DROP CONSTRAINT "FitnessSchedule_seasonId_fkey";

-- DropForeignKey
ALTER TABLE "public"."FitnessSchedule" DROP CONSTRAINT "FitnessSchedule_teamId_fkey";

-- DropForeignKey
ALTER TABLE "public"."Injury" DROP CONSTRAINT "Injury_seasonId_fkey";

-- DropForeignKey
ALTER TABLE "public"."Match" DROP CONSTRAINT "Match_seasonId_fkey";

-- DropForeignKey
ALTER TABLE "public"."Match" DROP CONSTRAINT "Match_teamId_fkey";

-- DropForeignKey
ALTER TABLE "public"."Penalty" DROP CONSTRAINT "Penalty_seasonId_fkey";

-- DropForeignKey
ALTER TABLE "public"."RegulationsAndLaws" DROP CONSTRAINT "RegulationsAndLaws_seasonId_fkey";

-- DropForeignKey
ALTER TABLE "public"."RegulationsAndLaws" DROP CONSTRAINT "RegulationsAndLaws_teamId_fkey";

-- DropForeignKey
ALTER TABLE "public"."TimeTable" DROP CONSTRAINT "TimeTable_seasonId_fkey";

-- DropForeignKey
ALTER TABLE "public"."TrainingSession" DROP CONSTRAINT "TrainingSession_seasonId_fkey";

-- AddForeignKey
ALTER TABLE "public"."Penalty" ADD CONSTRAINT "Penalty_seasonId_fkey" FOREIGN KEY ("seasonId") REFERENCES "public"."Season"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."Injury" ADD CONSTRAINT "Injury_seasonId_fkey" FOREIGN KEY ("seasonId") REFERENCES "public"."Season"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."TimeTable" ADD CONSTRAINT "TimeTable_seasonId_fkey" FOREIGN KEY ("seasonId") REFERENCES "public"."Season"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."Camp" ADD CONSTRAINT "Camp_seasonId_fkey" FOREIGN KEY ("seasonId") REFERENCES "public"."Season"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."Match" ADD CONSTRAINT "Match_seasonId_fkey" FOREIGN KEY ("seasonId") REFERENCES "public"."Season"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."Match" ADD CONSTRAINT "Match_teamId_fkey" FOREIGN KEY ("teamId") REFERENCES "public"."Team"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."TrainingSession" ADD CONSTRAINT "TrainingSession_seasonId_fkey" FOREIGN KEY ("seasonId") REFERENCES "public"."Season"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."RegulationsAndLaws" ADD CONSTRAINT "RegulationsAndLaws_seasonId_fkey" FOREIGN KEY ("seasonId") REFERENCES "public"."Season"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."RegulationsAndLaws" ADD CONSTRAINT "RegulationsAndLaws_teamId_fkey" FOREIGN KEY ("teamId") REFERENCES "public"."Team"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."FitnessSchedule" ADD CONSTRAINT "FitnessSchedule_seasonId_fkey" FOREIGN KEY ("seasonId") REFERENCES "public"."Season"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."FitnessSchedule" ADD CONSTRAINT "FitnessSchedule_teamId_fkey" FOREIGN KEY ("teamId") REFERENCES "public"."Team"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."Certificates" ADD CONSTRAINT "Certificates_userId_fkey" FOREIGN KEY ("userId") REFERENCES "public"."User"("id") ON DELETE CASCADE ON UPDATE CASCADE;
