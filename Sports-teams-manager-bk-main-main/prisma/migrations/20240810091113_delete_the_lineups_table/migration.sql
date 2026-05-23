/*
  Warnings:

  - You are about to drop the `MatchLineup` table. If the table is not empty, all the data it contains will be lost.

*/
-- DropForeignKey
ALTER TABLE "MatchLineup" DROP CONSTRAINT "MatchLineup_matchId_fkey";

-- DropForeignKey
ALTER TABLE "_Administratives" DROP CONSTRAINT "_Administratives_B_fkey";

-- DropForeignKey
ALTER TABLE "_MainPlayers" DROP CONSTRAINT "_MainPlayers_A_fkey";

-- DropForeignKey
ALTER TABLE "_SubPlayers" DROP CONSTRAINT "_SubPlayers_A_fkey";

-- AlterTable
ALTER TABLE "Match" ADD COLUMN     "seasonId" TEXT;

-- DropTable
DROP TABLE "MatchLineup";

-- AddForeignKey
ALTER TABLE "Match" ADD CONSTRAINT "Match_seasonId_fkey" FOREIGN KEY ("seasonId") REFERENCES "Season"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_Administratives" ADD CONSTRAINT "_Administratives_B_fkey" FOREIGN KEY ("B") REFERENCES "Match"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_MainPlayers" ADD CONSTRAINT "_MainPlayers_A_fkey" FOREIGN KEY ("A") REFERENCES "Match"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_SubPlayers" ADD CONSTRAINT "_SubPlayers_A_fkey" FOREIGN KEY ("A") REFERENCES "Match"("id") ON DELETE CASCADE ON UPDATE CASCADE;
