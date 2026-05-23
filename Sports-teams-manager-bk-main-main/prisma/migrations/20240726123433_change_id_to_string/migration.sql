/*
  Warnings:

  - The primary key for the `AdministrativePerson` table will be changed. If it partially fails, the table could be left without primary key constraint.
  - The primary key for the `Attendance` table will be changed. If it partially fails, the table could be left without primary key constraint.
  - The primary key for the `Club` table will be changed. If it partially fails, the table could be left without primary key constraint.
  - The primary key for the `Hall` table will be changed. If it partially fails, the table could be left without primary key constraint.
  - The primary key for the `HallOnSport` table will be changed. If it partially fails, the table could be left without primary key constraint.
  - The primary key for the `Injury` table will be changed. If it partially fails, the table could be left without primary key constraint.
  - The primary key for the `Player` table will be changed. If it partially fails, the table could be left without primary key constraint.
  - The primary key for the `Sport` table will be changed. If it partially fails, the table could be left without primary key constraint.
  - The primary key for the `Supervisor` table will be changed. If it partially fails, the table could be left without primary key constraint.
  - The primary key for the `TrainingParticipation` table will be changed. If it partially fails, the table could be left without primary key constraint.
  - The primary key for the `TrainingSession` table will be changed. If it partially fails, the table could be left without primary key constraint.
  - The primary key for the `User` table will be changed. If it partially fails, the table could be left without primary key constraint.
  - The primary key for the `WarningPenalty` table will be changed. If it partially fails, the table could be left without primary key constraint.

*/
-- DropForeignKey
ALTER TABLE "AdministrativePerson" DROP CONSTRAINT "AdministrativePerson_userId_fkey";

-- DropForeignKey
ALTER TABLE "Attendance" DROP CONSTRAINT "Attendance_administrativeId_fkey";

-- DropForeignKey
ALTER TABLE "Attendance" DROP CONSTRAINT "Attendance_playerId_fkey";

-- DropForeignKey
ALTER TABLE "Attendance" DROP CONSTRAINT "Attendance_supervisorId_fkey";

-- DropForeignKey
ALTER TABLE "Attendance" DROP CONSTRAINT "Attendance_trainingSessionId_fkey";

-- DropForeignKey
ALTER TABLE "ForgotToken" DROP CONSTRAINT "ForgotToken_userId_fkey";

-- DropForeignKey
ALTER TABLE "HallOnSport" DROP CONSTRAINT "HallOnSport_hallId_fkey";

-- DropForeignKey
ALTER TABLE "HallOnSport" DROP CONSTRAINT "HallOnSport_sportId_fkey";

-- DropForeignKey
ALTER TABLE "Injury" DROP CONSTRAINT "Injury_playerId_fkey";

-- DropForeignKey
ALTER TABLE "Injury" DROP CONSTRAINT "Injury_supervisorId_fkey";

-- DropForeignKey
ALTER TABLE "Player" DROP CONSTRAINT "Player_userId_fkey";

-- DropForeignKey
ALTER TABLE "Sport" DROP CONSTRAINT "Sport_clubId_fkey";

-- DropForeignKey
ALTER TABLE "Supervisor" DROP CONSTRAINT "Supervisor_userId_fkey";

-- DropForeignKey
ALTER TABLE "TrainingParticipation" DROP CONSTRAINT "TrainingParticipation_administrativeId_fkey";

-- DropForeignKey
ALTER TABLE "TrainingParticipation" DROP CONSTRAINT "TrainingParticipation_playerId_fkey";

-- DropForeignKey
ALTER TABLE "TrainingParticipation" DROP CONSTRAINT "TrainingParticipation_trainingSessionId_fkey";

-- DropForeignKey
ALTER TABLE "TrainingSession" DROP CONSTRAINT "TrainingSession_hallId_fkey";

-- DropForeignKey
ALTER TABLE "TrainingSession" DROP CONSTRAINT "TrainingSession_sportId_fkey";

-- DropForeignKey
ALTER TABLE "TrainingSession" DROP CONSTRAINT "TrainingSession_supervisorId_fkey";

-- DropForeignKey
ALTER TABLE "User" DROP CONSTRAINT "User_clubId_fkey";

-- DropForeignKey
ALTER TABLE "User" DROP CONSTRAINT "User_sportId_fkey";

-- DropForeignKey
ALTER TABLE "WarningPenalty" DROP CONSTRAINT "WarningPenalty_administrativePersonId_fkey";

-- DropForeignKey
ALTER TABLE "WarningPenalty" DROP CONSTRAINT "WarningPenalty_playerId_fkey";

-- DropForeignKey
ALTER TABLE "WarningPenalty" DROP CONSTRAINT "WarningPenalty_supervisorId_fkey";

-- AlterTable
ALTER TABLE "AdministrativePerson" DROP CONSTRAINT "AdministrativePerson_pkey",
ALTER COLUMN "id" DROP DEFAULT,
ALTER COLUMN "id" SET DATA TYPE TEXT,
ALTER COLUMN "userId" SET DATA TYPE TEXT,
ADD CONSTRAINT "AdministrativePerson_pkey" PRIMARY KEY ("id");
DROP SEQUENCE "AdministrativePerson_id_seq";

-- AlterTable
ALTER TABLE "Attendance" DROP CONSTRAINT "Attendance_pkey",
ALTER COLUMN "id" DROP DEFAULT,
ALTER COLUMN "id" SET DATA TYPE TEXT,
ALTER COLUMN "playerId" SET DATA TYPE TEXT,
ALTER COLUMN "administrativeId" SET DATA TYPE TEXT,
ALTER COLUMN "trainingSessionId" SET DATA TYPE TEXT,
ALTER COLUMN "supervisorId" SET DATA TYPE TEXT,
ADD CONSTRAINT "Attendance_pkey" PRIMARY KEY ("id");
DROP SEQUENCE "Attendance_id_seq";

-- AlterTable
ALTER TABLE "Club" DROP CONSTRAINT "Club_pkey",
ALTER COLUMN "id" DROP DEFAULT,
ALTER COLUMN "id" SET DATA TYPE TEXT,
ADD CONSTRAINT "Club_pkey" PRIMARY KEY ("id");
DROP SEQUENCE "Club_id_seq";

-- AlterTable
ALTER TABLE "ForgotToken" ALTER COLUMN "userId" SET DATA TYPE TEXT;

-- AlterTable
ALTER TABLE "Hall" DROP CONSTRAINT "Hall_pkey",
ALTER COLUMN "id" DROP DEFAULT,
ALTER COLUMN "id" SET DATA TYPE TEXT,
ADD CONSTRAINT "Hall_pkey" PRIMARY KEY ("id");
DROP SEQUENCE "Hall_id_seq";

-- AlterTable
ALTER TABLE "HallOnSport" DROP CONSTRAINT "HallOnSport_pkey",
ALTER COLUMN "id" DROP DEFAULT,
ALTER COLUMN "id" SET DATA TYPE TEXT,
ALTER COLUMN "sportId" SET DATA TYPE TEXT,
ALTER COLUMN "hallId" SET DATA TYPE TEXT,
ADD CONSTRAINT "HallOnSport_pkey" PRIMARY KEY ("id");
DROP SEQUENCE "HallOnSport_id_seq";

-- AlterTable
ALTER TABLE "Injury" DROP CONSTRAINT "Injury_pkey",
ALTER COLUMN "id" DROP DEFAULT,
ALTER COLUMN "id" SET DATA TYPE TEXT,
ALTER COLUMN "playerId" SET DATA TYPE TEXT,
ALTER COLUMN "supervisorId" SET DATA TYPE TEXT,
ADD CONSTRAINT "Injury_pkey" PRIMARY KEY ("id");
DROP SEQUENCE "Injury_id_seq";

-- AlterTable
ALTER TABLE "Player" DROP CONSTRAINT "Player_pkey",
ALTER COLUMN "id" DROP DEFAULT,
ALTER COLUMN "id" SET DATA TYPE TEXT,
ALTER COLUMN "userId" SET DATA TYPE TEXT,
ADD CONSTRAINT "Player_pkey" PRIMARY KEY ("id");
DROP SEQUENCE "Player_id_seq";

-- AlterTable
ALTER TABLE "Sport" DROP CONSTRAINT "Sport_pkey",
ALTER COLUMN "id" DROP DEFAULT,
ALTER COLUMN "id" SET DATA TYPE TEXT,
ALTER COLUMN "clubId" SET DATA TYPE TEXT,
ADD CONSTRAINT "Sport_pkey" PRIMARY KEY ("id");
DROP SEQUENCE "Sport_id_seq";

-- AlterTable
ALTER TABLE "Supervisor" DROP CONSTRAINT "Supervisor_pkey",
ALTER COLUMN "id" DROP DEFAULT,
ALTER COLUMN "id" SET DATA TYPE TEXT,
ALTER COLUMN "userId" SET DATA TYPE TEXT,
ADD CONSTRAINT "Supervisor_pkey" PRIMARY KEY ("id");
DROP SEQUENCE "Supervisor_id_seq";

-- AlterTable
ALTER TABLE "TrainingParticipation" DROP CONSTRAINT "TrainingParticipation_pkey",
ALTER COLUMN "id" DROP DEFAULT,
ALTER COLUMN "id" SET DATA TYPE TEXT,
ALTER COLUMN "trainingSessionId" SET DATA TYPE TEXT,
ALTER COLUMN "playerId" SET DATA TYPE TEXT,
ALTER COLUMN "administrativeId" SET DATA TYPE TEXT,
ADD CONSTRAINT "TrainingParticipation_pkey" PRIMARY KEY ("id");
DROP SEQUENCE "TrainingParticipation_id_seq";

-- AlterTable
ALTER TABLE "TrainingSession" DROP CONSTRAINT "TrainingSession_pkey",
ALTER COLUMN "id" DROP DEFAULT,
ALTER COLUMN "id" SET DATA TYPE TEXT,
ALTER COLUMN "sportId" SET DATA TYPE TEXT,
ALTER COLUMN "hallId" SET DATA TYPE TEXT,
ALTER COLUMN "supervisorId" SET DATA TYPE TEXT,
ADD CONSTRAINT "TrainingSession_pkey" PRIMARY KEY ("id");
DROP SEQUENCE "TrainingSession_id_seq";

-- AlterTable
ALTER TABLE "User" DROP CONSTRAINT "User_pkey",
ALTER COLUMN "id" DROP DEFAULT,
ALTER COLUMN "id" SET DATA TYPE TEXT,
ALTER COLUMN "sportId" SET DATA TYPE TEXT,
ALTER COLUMN "clubId" SET DATA TYPE TEXT,
ADD CONSTRAINT "User_pkey" PRIMARY KEY ("id");
DROP SEQUENCE "User_id_seq";

-- AlterTable
ALTER TABLE "WarningPenalty" DROP CONSTRAINT "WarningPenalty_pkey",
ALTER COLUMN "id" DROP DEFAULT,
ALTER COLUMN "id" SET DATA TYPE TEXT,
ALTER COLUMN "playerId" SET DATA TYPE TEXT,
ALTER COLUMN "administrativePersonId" SET DATA TYPE TEXT,
ALTER COLUMN "supervisorId" SET DATA TYPE TEXT,
ADD CONSTRAINT "WarningPenalty_pkey" PRIMARY KEY ("id");
DROP SEQUENCE "WarningPenalty_id_seq";

-- AddForeignKey
ALTER TABLE "Sport" ADD CONSTRAINT "Sport_clubId_fkey" FOREIGN KEY ("clubId") REFERENCES "Club"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "HallOnSport" ADD CONSTRAINT "HallOnSport_sportId_fkey" FOREIGN KEY ("sportId") REFERENCES "Sport"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "HallOnSport" ADD CONSTRAINT "HallOnSport_hallId_fkey" FOREIGN KEY ("hallId") REFERENCES "Hall"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "User" ADD CONSTRAINT "User_sportId_fkey" FOREIGN KEY ("sportId") REFERENCES "Sport"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "User" ADD CONSTRAINT "User_clubId_fkey" FOREIGN KEY ("clubId") REFERENCES "Club"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Player" ADD CONSTRAINT "Player_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "AdministrativePerson" ADD CONSTRAINT "AdministrativePerson_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Supervisor" ADD CONSTRAINT "Supervisor_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Injury" ADD CONSTRAINT "Injury_playerId_fkey" FOREIGN KEY ("playerId") REFERENCES "Player"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Injury" ADD CONSTRAINT "Injury_supervisorId_fkey" FOREIGN KEY ("supervisorId") REFERENCES "Supervisor"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "TrainingSession" ADD CONSTRAINT "TrainingSession_sportId_fkey" FOREIGN KEY ("sportId") REFERENCES "Sport"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "TrainingSession" ADD CONSTRAINT "TrainingSession_hallId_fkey" FOREIGN KEY ("hallId") REFERENCES "Hall"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "TrainingSession" ADD CONSTRAINT "TrainingSession_supervisorId_fkey" FOREIGN KEY ("supervisorId") REFERENCES "Supervisor"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "TrainingParticipation" ADD CONSTRAINT "TrainingParticipation_trainingSessionId_fkey" FOREIGN KEY ("trainingSessionId") REFERENCES "TrainingSession"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "TrainingParticipation" ADD CONSTRAINT "TrainingParticipation_playerId_fkey" FOREIGN KEY ("playerId") REFERENCES "Player"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "TrainingParticipation" ADD CONSTRAINT "TrainingParticipation_administrativeId_fkey" FOREIGN KEY ("administrativeId") REFERENCES "AdministrativePerson"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Attendance" ADD CONSTRAINT "Attendance_playerId_fkey" FOREIGN KEY ("playerId") REFERENCES "Player"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Attendance" ADD CONSTRAINT "Attendance_administrativeId_fkey" FOREIGN KEY ("administrativeId") REFERENCES "AdministrativePerson"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Attendance" ADD CONSTRAINT "Attendance_trainingSessionId_fkey" FOREIGN KEY ("trainingSessionId") REFERENCES "TrainingSession"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Attendance" ADD CONSTRAINT "Attendance_supervisorId_fkey" FOREIGN KEY ("supervisorId") REFERENCES "Supervisor"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "WarningPenalty" ADD CONSTRAINT "WarningPenalty_playerId_fkey" FOREIGN KEY ("playerId") REFERENCES "Player"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "WarningPenalty" ADD CONSTRAINT "WarningPenalty_administrativePersonId_fkey" FOREIGN KEY ("administrativePersonId") REFERENCES "AdministrativePerson"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "WarningPenalty" ADD CONSTRAINT "WarningPenalty_supervisorId_fkey" FOREIGN KEY ("supervisorId") REFERENCES "Supervisor"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ForgotToken" ADD CONSTRAINT "ForgotToken_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;
