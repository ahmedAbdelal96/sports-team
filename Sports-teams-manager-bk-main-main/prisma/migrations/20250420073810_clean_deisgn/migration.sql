/*
  Warnings:

  - You are about to drop the column `playerId` on the `FitnessSchedule` table. All the data in the column will be lost.
  - You are about to drop the column `playerId` on the `Injury` table. All the data in the column will be lost.
  - You are about to drop the column `administrativePersonId` on the `Penalty` table. All the data in the column will be lost.
  - You are about to drop the column `playerId` on the `Penalty` table. All the data in the column will be lost.
  - You are about to drop the column `address` on the `User` table. All the data in the column will be lost.
  - You are about to drop the column `birthCertificateImage` on the `User` table. All the data in the column will be lost.
  - You are about to drop the column `birthLocation` on the `User` table. All the data in the column will be lost.
  - You are about to drop the column `civilNumberExpireDate` on the `User` table. All the data in the column will be lost.
  - You are about to drop the column `civilNumberImage` on the `User` table. All the data in the column will be lost.
  - You are about to drop the column `clubJoinDate` on the `User` table. All the data in the column will be lost.
  - You are about to drop the column `leftOrRight` on the `User` table. All the data in the column will be lost.
  - You are about to drop the column `loanContractImage` on the `User` table. All the data in the column will be lost.
  - You are about to drop the column `loanEndDate` on the `User` table. All the data in the column will be lost.
  - You are about to drop the column `loanStartDate` on the `User` table. All the data in the column will be lost.
  - You are about to drop the column `loanedFromClub` on the `User` table. All the data in the column will be lost.
  - You are about to drop the column `loanedToClub` on the `User` table. All the data in the column will be lost.
  - You are about to drop the column `passportImage` on the `User` table. All the data in the column will be lost.
  - You are about to drop the column `passportNumber` on the `User` table. All the data in the column will be lost.
  - You are about to drop the column `passportNumberExpireDate` on the `User` table. All the data in the column will be lost.
  - You are about to drop the column `passportNumberStartDate` on the `User` table. All the data in the column will be lost.
  - You are about to drop the column `playerStatus` on the `User` table. All the data in the column will be lost.
  - You are about to drop the column `position` on the `User` table. All the data in the column will be lost.
  - You are about to drop the column `previousClub` on the `User` table. All the data in the column will be lost.
  - You are about to drop the column `role` on the `User` table. All the data in the column will be lost.
  - You are about to drop the column `tall` on the `User` table. All the data in the column will be lost.
  - You are about to drop the column `tshirtNumber` on the `User` table. All the data in the column will be lost.
  - You are about to drop the column `userContract` on the `User` table. All the data in the column will be lost.
  - You are about to drop the column `weight` on the `User` table. All the data in the column will be lost.
  - You are about to drop the `AdministrativePerson` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `Player` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `SuperAdmin` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `Supervisor` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `_Administratives` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `_MainPlayers` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `_SubPlayers` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `notifications` table. If the table is not empty, all the data it contains will be lost.
  - Made the column `seasonId` on table `Camp` required. This step will fail if there are existing NULL values in that column.
  - Made the column `teamId` on table `Camp` required. This step will fail if there are existing NULL values in that column.
  - Added the required column `userId` to the `FitnessSchedule` table without a default value. This is not possible if the table is not empty.
  - Made the column `seasonId` on table `FitnessSchedule` required. This step will fail if there are existing NULL values in that column.
  - Made the column `teamId` on table `FitnessSchedule` required. This step will fail if there are existing NULL values in that column.
  - Added the required column `userId` to the `Injury` table without a default value. This is not possible if the table is not empty.
  - Made the column `seasonId` on table `Injury` required. This step will fail if there are existing NULL values in that column.
  - Added the required column `userId` to the `Penalty` table without a default value. This is not possible if the table is not empty.
  - Made the column `issuedById` on table `Penalty` required. This step will fail if there are existing NULL values in that column.
  - Made the column `seasonId` on table `Penalty` required. This step will fail if there are existing NULL values in that column.
  - Added the required column `subscriptionEnd` to the `Team` table without a default value. This is not possible if the table is not empty.
  - Added the required column `subscriptionStart` to the `Team` table without a default value. This is not possible if the table is not empty.
  - Made the column `seasonId` on table `TimeTable` required. This step will fail if there are existing NULL values in that column.
  - Made the column `teamId` on table `TimeTable` required. This step will fail if there are existing NULL values in that column.
  - Made the column `seasonId` on table `TrainingSession` required. This step will fail if there are existing NULL values in that column.
  - Made the column `teamId` on table `TrainingSession` required. This step will fail if there are existing NULL values in that column.
  - Added the required column `roleId` to the `User` table without a default value. This is not possible if the table is not empty.

*/
-- DropForeignKey
ALTER TABLE "AdministrativePerson" DROP CONSTRAINT "AdministrativePerson_userId_fkey";

-- DropForeignKey
ALTER TABLE "Camp" DROP CONSTRAINT "Camp_seasonId_fkey";

-- DropForeignKey
ALTER TABLE "FitnessSchedule" DROP CONSTRAINT "FitnessSchedule_playerId_fkey";

-- DropForeignKey
ALTER TABLE "FitnessSchedule" DROP CONSTRAINT "FitnessSchedule_seasonId_fkey";

-- DropForeignKey
ALTER TABLE "FitnessSchedule" DROP CONSTRAINT "FitnessSchedule_teamId_fkey";

-- DropForeignKey
ALTER TABLE "Injury" DROP CONSTRAINT "Injury_playerId_fkey";

-- DropForeignKey
ALTER TABLE "Injury" DROP CONSTRAINT "Injury_seasonId_fkey";

-- DropForeignKey
ALTER TABLE "Penalty" DROP CONSTRAINT "Penalty_administrativePersonId_fkey";

-- DropForeignKey
ALTER TABLE "Penalty" DROP CONSTRAINT "Penalty_issuedById_fkey";

-- DropForeignKey
ALTER TABLE "Penalty" DROP CONSTRAINT "Penalty_playerId_fkey";

-- DropForeignKey
ALTER TABLE "Penalty" DROP CONSTRAINT "Penalty_seasonId_fkey";

-- DropForeignKey
ALTER TABLE "Player" DROP CONSTRAINT "Player_userId_fkey";

-- DropForeignKey
ALTER TABLE "SuperAdmin" DROP CONSTRAINT "SuperAdmin_userId_fkey";

-- DropForeignKey
ALTER TABLE "Supervisor" DROP CONSTRAINT "Supervisor_userId_fkey";

-- DropForeignKey
ALTER TABLE "TimeTable" DROP CONSTRAINT "TimeTable_seasonId_fkey";

-- DropForeignKey
ALTER TABLE "TrainingSession" DROP CONSTRAINT "TrainingSession_seasonId_fkey";

-- DropForeignKey
ALTER TABLE "_Administratives" DROP CONSTRAINT "_Administratives_A_fkey";

-- DropForeignKey
ALTER TABLE "_Administratives" DROP CONSTRAINT "_Administratives_B_fkey";

-- DropForeignKey
ALTER TABLE "_MainPlayers" DROP CONSTRAINT "_MainPlayers_A_fkey";

-- DropForeignKey
ALTER TABLE "_MainPlayers" DROP CONSTRAINT "_MainPlayers_B_fkey";

-- DropForeignKey
ALTER TABLE "_SubPlayers" DROP CONSTRAINT "_SubPlayers_A_fkey";

-- DropForeignKey
ALTER TABLE "_SubPlayers" DROP CONSTRAINT "_SubPlayers_B_fkey";

-- AlterTable
ALTER TABLE "Camp" ALTER COLUMN "seasonId" SET NOT NULL,
ALTER COLUMN "teamId" SET NOT NULL;

-- AlterTable
ALTER TABLE "FitnessSchedule" DROP COLUMN "playerId",
ADD COLUMN     "userId" TEXT NOT NULL,
ALTER COLUMN "seasonId" SET NOT NULL,
ALTER COLUMN "teamId" SET NOT NULL;

-- AlterTable
ALTER TABLE "Injury" DROP COLUMN "playerId",
ADD COLUMN     "userId" TEXT NOT NULL,
ALTER COLUMN "seasonId" SET NOT NULL;

-- AlterTable
ALTER TABLE "Penalty" DROP COLUMN "administrativePersonId",
DROP COLUMN "playerId",
ADD COLUMN     "userId" TEXT NOT NULL,
ALTER COLUMN "issuedById" SET NOT NULL,
ALTER COLUMN "seasonId" SET NOT NULL;

-- AlterTable
ALTER TABLE "Team" ADD COLUMN     "subscriptionEnd" TIMESTAMP(3) NOT NULL,
ADD COLUMN     "subscriptionStart" TIMESTAMP(3) NOT NULL;

-- AlterTable
ALTER TABLE "TimeTable" ALTER COLUMN "seasonId" SET NOT NULL,
ALTER COLUMN "teamId" SET NOT NULL;

-- AlterTable
ALTER TABLE "TrainingSession" ALTER COLUMN "seasonId" SET NOT NULL,
ALTER COLUMN "teamId" SET NOT NULL;

-- AlterTable
ALTER TABLE "User" DROP COLUMN "address",
DROP COLUMN "birthCertificateImage",
DROP COLUMN "birthLocation",
DROP COLUMN "civilNumberExpireDate",
DROP COLUMN "civilNumberImage",
DROP COLUMN "clubJoinDate",
DROP COLUMN "leftOrRight",
DROP COLUMN "loanContractImage",
DROP COLUMN "loanEndDate",
DROP COLUMN "loanStartDate",
DROP COLUMN "loanedFromClub",
DROP COLUMN "loanedToClub",
DROP COLUMN "passportImage",
DROP COLUMN "passportNumber",
DROP COLUMN "passportNumberExpireDate",
DROP COLUMN "passportNumberStartDate",
DROP COLUMN "playerStatus",
DROP COLUMN "position",
DROP COLUMN "previousClub",
DROP COLUMN "role",
DROP COLUMN "tall",
DROP COLUMN "tshirtNumber",
DROP COLUMN "userContract",
DROP COLUMN "weight",
ADD COLUMN     "roleId" TEXT NOT NULL;

-- DropTable
DROP TABLE "AdministrativePerson";

-- DropTable
DROP TABLE "Player";

-- DropTable
DROP TABLE "SuperAdmin";

-- DropTable
DROP TABLE "Supervisor";

-- DropTable
DROP TABLE "_Administratives";

-- DropTable
DROP TABLE "_MainPlayers";

-- DropTable
DROP TABLE "_SubPlayers";

-- DropTable
DROP TABLE "notifications";

-- DropEnum
DROP TYPE "Role";

-- CreateTable
CREATE TABLE "Role" (
    "id" TEXT NOT NULL,
    "teamId" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Role_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Permission" (
    "id" TEXT NOT NULL,
    "code" TEXT,
    "name" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "privateRole" BOOLEAN NOT NULL DEFAULT false,
    "category" TEXT NOT NULL DEFAULT '',
    "tooltip" TEXT,

    CONSTRAINT "Permission_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Profile" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "passportNumber" TEXT,
    "address" TEXT,
    "civilNumberExpireDate" TIMESTAMP(3),
    "passportNumberStartDate" TIMESTAMP(3),
    "passportNumberExpireDate" TIMESTAMP(3),
    "tall" TEXT,
    "weight" TEXT,
    "tshirtNumber" TEXT,
    "position" TEXT,
    "birthLocation" TEXT,
    "playerStatus" "PlayerStatus",
    "loanStartDate" TIMESTAMP(3),
    "loanEndDate" TIMESTAMP(3),
    "loanedToClub" TEXT,
    "loanedFromClub" TEXT,
    "clubJoinDate" TIMESTAMP(3),
    "previousClub" TEXT,
    "leftOrRight" "leftOrRight",
    "birthCertificateImage" TEXT[],
    "passportImage" TEXT[],
    "civilNumberImage" TEXT[],
    "loanContractImage" TEXT[],
    "userContract" TEXT[],
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Profile_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Notification" (
    "id" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "body" TEXT NOT NULL,
    "deepLink" TEXT,
    "topic" TEXT,
    "userId" TEXT NOT NULL,
    "readOrNot" BOOLEAN NOT NULL DEFAULT false,
    "eventDate" TIMESTAMP(3),
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Notification_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "_PermissionToRole" (
    "A" TEXT NOT NULL,
    "B" TEXT NOT NULL,

    CONSTRAINT "_PermissionToRole_AB_pkey" PRIMARY KEY ("A","B")
);

-- CreateIndex
CREATE UNIQUE INDEX "Role_teamId_name_key" ON "Role"("teamId", "name");

-- CreateIndex
CREATE UNIQUE INDEX "Permission_code_key" ON "Permission"("code");

-- CreateIndex
CREATE UNIQUE INDEX "Permission_name_key" ON "Permission"("name");

-- CreateIndex
CREATE UNIQUE INDEX "Profile_userId_key" ON "Profile"("userId");

-- CreateIndex
CREATE INDEX "_PermissionToRole_B_index" ON "_PermissionToRole"("B");

-- AddForeignKey
ALTER TABLE "User" ADD CONSTRAINT "User_roleId_fkey" FOREIGN KEY ("roleId") REFERENCES "Role"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Role" ADD CONSTRAINT "Role_teamId_fkey" FOREIGN KEY ("teamId") REFERENCES "Team"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Profile" ADD CONSTRAINT "Profile_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Penalty" ADD CONSTRAINT "Penalty_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Penalty" ADD CONSTRAINT "Penalty_issuedById_fkey" FOREIGN KEY ("issuedById") REFERENCES "User"("id") ON DELETE NO ACTION ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Penalty" ADD CONSTRAINT "Penalty_seasonId_fkey" FOREIGN KEY ("seasonId") REFERENCES "Season"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "TimeTable" ADD CONSTRAINT "TimeTable_seasonId_fkey" FOREIGN KEY ("seasonId") REFERENCES "Season"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "TrainingSession" ADD CONSTRAINT "TrainingSession_seasonId_fkey" FOREIGN KEY ("seasonId") REFERENCES "Season"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Injury" ADD CONSTRAINT "Injury_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Injury" ADD CONSTRAINT "Injury_seasonId_fkey" FOREIGN KEY ("seasonId") REFERENCES "Season"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Camp" ADD CONSTRAINT "Camp_seasonId_fkey" FOREIGN KEY ("seasonId") REFERENCES "Season"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "FitnessSchedule" ADD CONSTRAINT "FitnessSchedule_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "FitnessSchedule" ADD CONSTRAINT "FitnessSchedule_seasonId_fkey" FOREIGN KEY ("seasonId") REFERENCES "Season"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "FitnessSchedule" ADD CONSTRAINT "FitnessSchedule_teamId_fkey" FOREIGN KEY ("teamId") REFERENCES "Team"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Notification" ADD CONSTRAINT "Notification_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_PermissionToRole" ADD CONSTRAINT "_PermissionToRole_A_fkey" FOREIGN KEY ("A") REFERENCES "Permission"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_PermissionToRole" ADD CONSTRAINT "_PermissionToRole_B_fkey" FOREIGN KEY ("B") REFERENCES "Role"("id") ON DELETE CASCADE ON UPDATE CASCADE;
