/*
  Warnings:

  - Added the required column `clubId` to the `Contract` table without a default value. This is not possible if the table is not empty.
  - Added the required column `clubId` to the `FitnessSchedule` table without a default value. This is not possible if the table is not empty.
  - Added the required column `clubId` to the `Injury` table without a default value. This is not possible if the table is not empty.
  - Added the required column `teamId` to the `Injury` table without a default value. This is not possible if the table is not empty.
  - Added the required column `clubId` to the `Penalty` table without a default value. This is not possible if the table is not empty.
  - Added the required column `teamId` to the `Penalty` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "Contract" ADD COLUMN     "clubId" TEXT NOT NULL;

-- AlterTable
ALTER TABLE "FitnessSchedule" ADD COLUMN     "clubId" TEXT NOT NULL;

-- AlterTable
ALTER TABLE "Injury" ADD COLUMN     "clubId" TEXT NOT NULL,
ADD COLUMN     "teamId" TEXT NOT NULL;

-- AlterTable
ALTER TABLE "Penalty" ADD COLUMN     "clubId" TEXT NOT NULL,
ADD COLUMN     "teamId" TEXT NOT NULL;

-- AddForeignKey
ALTER TABLE "Penalty" ADD CONSTRAINT "Penalty_teamId_fkey" FOREIGN KEY ("teamId") REFERENCES "Team"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Penalty" ADD CONSTRAINT "Penalty_clubId_fkey" FOREIGN KEY ("clubId") REFERENCES "Club"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Injury" ADD CONSTRAINT "Injury_teamId_fkey" FOREIGN KEY ("teamId") REFERENCES "Team"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Injury" ADD CONSTRAINT "Injury_clubId_fkey" FOREIGN KEY ("clubId") REFERENCES "Club"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "FitnessSchedule" ADD CONSTRAINT "FitnessSchedule_clubId_fkey" FOREIGN KEY ("clubId") REFERENCES "Club"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Contract" ADD CONSTRAINT "Contract_clubId_fkey" FOREIGN KEY ("clubId") REFERENCES "Club"("id") ON DELETE CASCADE ON UPDATE CASCADE;
