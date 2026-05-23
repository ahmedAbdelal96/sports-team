/*
  Warnings:

  - You are about to drop the column `startTIme` on the `TrainingSession` table. All the data in the column will be lost.
  - Added the required column `startTime` to the `TrainingSession` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "TrainingSession" DROP COLUMN "startTIme",
ADD COLUMN     "startTime" TIMESTAMP(3) NOT NULL;
