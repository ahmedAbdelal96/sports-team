/*
  Warnings:

  - You are about to drop the column `trainingTime` on the `TrainingSession` table. All the data in the column will be lost.
  - Added the required column `endTime` to the `TrainingSession` table without a default value. This is not possible if the table is not empty.
  - Added the required column `startTIme` to the `TrainingSession` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "TrainingSession" DROP COLUMN "trainingTime",
ADD COLUMN     "endTime" TIMESTAMP(3) NOT NULL,
ADD COLUMN     "startTIme" TIMESTAMP(3) NOT NULL;
