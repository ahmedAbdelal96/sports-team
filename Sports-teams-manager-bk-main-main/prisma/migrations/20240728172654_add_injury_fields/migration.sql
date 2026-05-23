/*
  Warnings:

  - You are about to drop the column `date` on the `Injury` table. All the data in the column will be lost.
  - You are about to drop the column `supervisorId` on the `Injury` table. All the data in the column will be lost.
  - Added the required column `createdBy` to the `Injury` table without a default value. This is not possible if the table is not empty.
  - Added the required column `reportedAt` to the `Injury` table without a default value. This is not possible if the table is not empty.
  - Added the required column `severity` to the `Injury` table without a default value. This is not possible if the table is not empty.
  - Added the required column `status` to the `Injury` table without a default value. This is not possible if the table is not empty.

*/
-- CreateEnum
CREATE TYPE "Severity" AS ENUM ('MINOR', 'MODERATE', 'SEVERE');

-- CreateEnum
CREATE TYPE "InjuryStatus" AS ENUM ('Ongoing', 'Healed', 'UnderReview');

-- DropForeignKey
ALTER TABLE "Injury" DROP CONSTRAINT "Injury_supervisorId_fkey";

-- AlterTable
ALTER TABLE "Injury" DROP COLUMN "date",
DROP COLUMN "supervisorId",
ADD COLUMN     "createdBy" TEXT NOT NULL,
ADD COLUMN     "reportedAt" TIMESTAMP(3) NOT NULL,
ADD COLUMN     "severity" "Severity" NOT NULL,
ADD COLUMN     "status" "InjuryStatus" NOT NULL;

-- AddForeignKey
ALTER TABLE "Injury" ADD CONSTRAINT "Injury_createdBy_fkey" FOREIGN KEY ("createdBy") REFERENCES "Supervisor"("id") ON DELETE CASCADE ON UPDATE CASCADE;
