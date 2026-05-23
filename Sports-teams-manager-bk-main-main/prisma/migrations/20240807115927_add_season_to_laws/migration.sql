-- AlterTable
ALTER TABLE "RegulationsAndLaws" ADD COLUMN     "seasonId" TEXT;

-- AddForeignKey
ALTER TABLE "RegulationsAndLaws" ADD CONSTRAINT "RegulationsAndLaws_seasonId_fkey" FOREIGN KEY ("seasonId") REFERENCES "Season"("id") ON DELETE SET NULL ON UPDATE CASCADE;
