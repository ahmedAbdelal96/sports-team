/*
  Warnings:

  - You are about to drop the column `administrativeId` on the `Attendance` table. All the data in the column will be lost.
  - You are about to drop the column `playerId` on the `Attendance` table. All the data in the column will be lost.
  - You are about to drop the column `trainingSessionId` on the `Attendance` table. All the data in the column will be lost.
  - A unique constraint covering the columns `[teamId,empId]` on the table `User` will be added. If there are existing duplicate values, this will fail.

*/
-- DropForeignKey
ALTER TABLE "Attendance" DROP CONSTRAINT "Attendance_administrativeId_fkey";

-- DropForeignKey
ALTER TABLE "Attendance" DROP CONSTRAINT "Attendance_playerId_fkey";

-- DropForeignKey
ALTER TABLE "Attendance" DROP CONSTRAINT "Attendance_trainingSessionId_fkey";

-- AlterTable
ALTER TABLE "Attendance" DROP COLUMN "administrativeId",
DROP COLUMN "playerId",
DROP COLUMN "trainingSessionId";

-- AlterTable
ALTER TABLE "User" ADD COLUMN     "empId" TEXT;

-- CreateTable
CREATE TABLE "_AttendanceToUser" (
    "A" TEXT NOT NULL,
    "B" TEXT NOT NULL
);

-- CreateIndex
CREATE UNIQUE INDEX "_AttendanceToUser_AB_unique" ON "_AttendanceToUser"("A", "B");

-- CreateIndex
CREATE INDEX "_AttendanceToUser_B_index" ON "_AttendanceToUser"("B");

-- CreateIndex
CREATE UNIQUE INDEX "User_teamId_empId_key" ON "User"("teamId", "empId");

-- AddForeignKey
ALTER TABLE "_AttendanceToUser" ADD CONSTRAINT "_AttendanceToUser_A_fkey" FOREIGN KEY ("A") REFERENCES "Attendance"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_AttendanceToUser" ADD CONSTRAINT "_AttendanceToUser_B_fkey" FOREIGN KEY ("B") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;
