-- DropForeignKey
ALTER TABLE "Match" DROP CONSTRAINT "Match_hallId_fkey";

-- AddForeignKey
ALTER TABLE "Match" ADD CONSTRAINT "Match_hallId_fkey" FOREIGN KEY ("hallId") REFERENCES "Hall"("id") ON DELETE NO ACTION ON UPDATE CASCADE;
