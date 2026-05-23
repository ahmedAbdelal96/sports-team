/*
  Warnings:

  - You are about to drop the column `sportId` on the `Camp` table. All the data in the column will be lost.
  - You are about to drop the column `sportId` on the `FitnessSchedule` table. All the data in the column will be lost.
  - You are about to drop the column `sportId` on the `Match` table. All the data in the column will be lost.
  - You are about to drop the column `sportId` on the `RegulationsAndLaws` table. All the data in the column will be lost.
  - You are about to drop the column `clubId` on the `Sport` table. All the data in the column will be lost.
  - You are about to drop the column `createdAt` on the `Sport` table. All the data in the column will be lost.
  - You are about to drop the column `updatedAt` on the `Sport` table. All the data in the column will be lost.
  - You are about to drop the column `sportId` on the `TimeTable` table. All the data in the column will be lost.
  - You are about to drop the column `clubId` on the `TrainingSession` table. All the data in the column will be lost.
  - You are about to drop the column `sportId` on the `TrainingSession` table. All the data in the column will be lost.
  - You are about to drop the column `sportId` on the `User` table. All the data in the column will be lost.
  - You are about to drop the `_HallSports` table. If the table is not empty, all the data it contains will be lost.
  - Added the required column `clubId` to the `Hall` table without a default value. This is not possible if the table is not empty.

*/
-- DropForeignKey
ALTER TABLE "Camp" DROP CONSTRAINT "Camp_sportId_fkey";

-- DropForeignKey
ALTER TABLE "FitnessSchedule" DROP CONSTRAINT "FitnessSchedule_sportId_fkey";

-- DropForeignKey
ALTER TABLE "Match" DROP CONSTRAINT "Match_sportId_fkey";

-- DropForeignKey
ALTER TABLE "RegulationsAndLaws" DROP CONSTRAINT "RegulationsAndLaws_sportId_fkey";

-- DropForeignKey
ALTER TABLE "Sport" DROP CONSTRAINT "Sport_clubId_fkey";

-- DropForeignKey
ALTER TABLE "TimeTable" DROP CONSTRAINT "TimeTable_sportId_fkey";

-- DropForeignKey
ALTER TABLE "TrainingSession" DROP CONSTRAINT "TrainingSession_clubId_fkey";

-- DropForeignKey
ALTER TABLE "TrainingSession" DROP CONSTRAINT "TrainingSession_sportId_fkey";

-- DropForeignKey
ALTER TABLE "User" DROP CONSTRAINT "User_sportId_fkey";

-- DropForeignKey
ALTER TABLE "_HallSports" DROP CONSTRAINT "_HallSports_A_fkey";

-- DropForeignKey
ALTER TABLE "_HallSports" DROP CONSTRAINT "_HallSports_B_fkey";

-- DropIndex
DROP INDEX "Hall_name_idx";

-- DropIndex
DROP INDEX "Sport_clubId_idx";

-- DropIndex
DROP INDEX "Sport_name_clubId_key";

-- DropIndex
DROP INDEX "Sport_name_idx";

-- DropIndex
DROP INDEX "User_sportId_idx";

-- AlterTable
ALTER TABLE "Camp" DROP COLUMN "sportId",
ADD COLUMN     "teamId" TEXT;

-- AlterTable
ALTER TABLE "FitnessSchedule" DROP COLUMN "sportId",
ADD COLUMN     "teamId" TEXT;

-- AlterTable
ALTER TABLE "Hall" ADD COLUMN     "clubId" TEXT NOT NULL;

-- AlterTable
ALTER TABLE "Match" DROP COLUMN "sportId",
ADD COLUMN     "teamId" TEXT;

-- AlterTable
ALTER TABLE "RegulationsAndLaws" DROP COLUMN "sportId",
ADD COLUMN     "teamId" TEXT;

-- AlterTable
ALTER TABLE "Sport" DROP COLUMN "clubId",
DROP COLUMN "createdAt",
DROP COLUMN "updatedAt";

-- AlterTable
ALTER TABLE "TimeTable" DROP COLUMN "sportId",
ADD COLUMN     "teamId" TEXT;

-- AlterTable
ALTER TABLE "TrainingSession" DROP COLUMN "clubId",
DROP COLUMN "sportId",
ADD COLUMN     "teamId" TEXT;

-- AlterTable
ALTER TABLE "User" DROP COLUMN "sportId",
ADD COLUMN     "teamId" TEXT;

-- DropTable
DROP TABLE "_HallSports";

-- CreateTable
CREATE TABLE "Team" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "clubId" TEXT NOT NULL,
    "sportId" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Team_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "User_teamId_idx" ON "User"("teamId");

-- AddForeignKey
ALTER TABLE "Team" ADD CONSTRAINT "Team_clubId_fkey" FOREIGN KEY ("clubId") REFERENCES "Club"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Team" ADD CONSTRAINT "Team_sportId_fkey" FOREIGN KEY ("sportId") REFERENCES "Sport"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Hall" ADD CONSTRAINT "Hall_clubId_fkey" FOREIGN KEY ("clubId") REFERENCES "Club"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "User" ADD CONSTRAINT "User_teamId_fkey" FOREIGN KEY ("teamId") REFERENCES "Team"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "TimeTable" ADD CONSTRAINT "TimeTable_teamId_fkey" FOREIGN KEY ("teamId") REFERENCES "Team"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "TrainingSession" ADD CONSTRAINT "TrainingSession_teamId_fkey" FOREIGN KEY ("teamId") REFERENCES "Team"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Camp" ADD CONSTRAINT "Camp_teamId_fkey" FOREIGN KEY ("teamId") REFERENCES "Team"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "RegulationsAndLaws" ADD CONSTRAINT "RegulationsAndLaws_teamId_fkey" FOREIGN KEY ("teamId") REFERENCES "Team"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "FitnessSchedule" ADD CONSTRAINT "FitnessSchedule_teamId_fkey" FOREIGN KEY ("teamId") REFERENCES "Team"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Match" ADD CONSTRAINT "Match_teamId_fkey" FOREIGN KEY ("teamId") REFERENCES "Team"("id") ON DELETE SET NULL ON UPDATE CASCADE;
