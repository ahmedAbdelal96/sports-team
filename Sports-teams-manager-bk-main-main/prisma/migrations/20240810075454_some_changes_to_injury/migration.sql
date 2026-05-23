/*
  Warnings:

  - You are about to drop the column `description` on the `Injury` table. All the data in the column will be lost.
  - You are about to drop the column `reportedAt` on the `Injury` table. All the data in the column will be lost.
  - You are about to drop the column `status` on the `Injury` table. All the data in the column will be lost.
  - Added the required column `fromDate` to the `Injury` table without a default value. This is not possible if the table is not empty.
  - Added the required column `injuryNumber` to the `Injury` table without a default value. This is not possible if the table is not empty.
  - Added the required column `toDate` to the `Injury` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "Injury" DROP COLUMN "description",
DROP COLUMN "reportedAt",
DROP COLUMN "status",
ADD COLUMN     "fromDate" TIMESTAMP(3) NOT NULL,
ADD COLUMN     "injuryNumber" TEXT NOT NULL,
ADD COLUMN     "reason" TEXT,
ADD COLUMN     "toDate" TIMESTAMP(3) NOT NULL,
ADD COLUMN     "treatmentCost" INTEGER,
ADD COLUMN     "treatmentDuration" TEXT;
