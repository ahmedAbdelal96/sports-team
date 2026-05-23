/*
  Warnings:

  - Added the required column `type` to the `Penalty` table without a default value. This is not possible if the table is not empty.

*/
-- CreateEnum
CREATE TYPE "PenaltyType" AS ENUM ('SUSPENSIONS', 'WARNING', 'FINES');

-- AlterTable
ALTER TABLE "Penalty" ADD COLUMN     "fineAmount" INTEGER DEFAULT 0,
ADD COLUMN     "type" "PenaltyType" NOT NULL;
