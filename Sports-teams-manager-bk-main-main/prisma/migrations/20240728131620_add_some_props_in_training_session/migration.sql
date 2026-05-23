/*
  Warnings:

  - You are about to drop the column `supervisorId` on the `TrainingSession` table. All the data in the column will be lost.
  - You are about to drop the column `time` on the `TrainingSession` table. All the data in the column will be lost.
  - Added the required column `trainingTime` to the `TrainingSession` table without a default value. This is not possible if the table is not empty.

*/
-- CreateEnum
CREATE TYPE "SessionStatus" AS ENUM ('scheduled', 'completed', 'canceled');

-- DropForeignKey
ALTER TABLE "TrainingSession" DROP CONSTRAINT "TrainingSession_supervisorId_fkey";

-- AlterTable
ALTER TABLE "TrainingSession" DROP COLUMN "supervisorId",
DROP COLUMN "time",
ADD COLUMN     "description" TEXT,
ADD COLUMN     "duration" INTEGER,
ADD COLUMN     "name" TEXT,
ADD COLUMN     "status" "SessionStatus" NOT NULL DEFAULT 'scheduled',
ADD COLUMN     "trainingTime" TIMESTAMP(3) NOT NULL;
