/*
  Warnings:

  - You are about to drop the column `match` on the `Penalty` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "Penalty" DROP COLUMN "match",
ADD COLUMN     "matchId" TEXT;

-- AddForeignKey
ALTER TABLE "Penalty" ADD CONSTRAINT "Penalty_matchId_fkey" FOREIGN KEY ("matchId") REFERENCES "Match"("id") ON DELETE CASCADE ON UPDATE CASCADE;
