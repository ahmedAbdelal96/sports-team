/*
  Warnings:

  - You are about to drop the column `supervisorId` on the `Attendance` table. All the data in the column will be lost.
  - You are about to drop the `TrainingParticipation` table. If the table is not empty, all the data it contains will be lost.

*/
-- DropForeignKey
ALTER TABLE "Attendance" DROP CONSTRAINT "Attendance_supervisorId_fkey";

-- DropForeignKey
ALTER TABLE "TrainingParticipation" DROP CONSTRAINT "TrainingParticipation_administrativeId_fkey";

-- DropForeignKey
ALTER TABLE "TrainingParticipation" DROP CONSTRAINT "TrainingParticipation_playerId_fkey";

-- DropForeignKey
ALTER TABLE "TrainingParticipation" DROP CONSTRAINT "TrainingParticipation_trainingSessionId_fkey";

-- AlterTable
ALTER TABLE "Attendance" DROP COLUMN "supervisorId";

-- DropTable
DROP TABLE "TrainingParticipation";
