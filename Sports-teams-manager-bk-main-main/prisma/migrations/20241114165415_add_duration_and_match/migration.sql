/*
  Warnings:

  - You are about to drop the column `endDate` on the `CampTrainings` table. All the data in the column will be lost.

*/
-- CreateEnum
CREATE TYPE "MatchLocation" AS ENUM ('LOCAL', 'GLOBAL');

-- AlterTable
ALTER TABLE "CampTrainings" DROP COLUMN "endDate",
ADD COLUMN     "duration" DOUBLE PRECISION NOT NULL DEFAULT 0;

-- AlterTable
ALTER TABLE "Match" ADD COLUMN     "matchLocation" "MatchLocation";
