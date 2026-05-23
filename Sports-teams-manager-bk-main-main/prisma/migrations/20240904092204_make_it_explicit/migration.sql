/*
  Warnings:

  - You are about to drop the `_AttendanceToUser` table. If the table is not empty, all the data it contains will be lost.
  - Added the required column `date` to the `Attendance` table without a default value. This is not possible if the table is not empty.

*/
-- DropForeignKey
ALTER TABLE "_AttendanceToUser" DROP CONSTRAINT "_AttendanceToUser_A_fkey";

-- DropForeignKey
ALTER TABLE "_AttendanceToUser" DROP CONSTRAINT "_AttendanceToUser_B_fkey";

-- AlterTable
ALTER TABLE "Attendance" ADD COLUMN     "date" TIMESTAMP(3) NOT NULL;

-- DropTable
DROP TABLE "_AttendanceToUser";

-- CreateTable
CREATE TABLE "AttendanceOnUser" (
    "id" TEXT NOT NULL,
    "attendanceId" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "checkInTime" TIMESTAMP(3) NOT NULL,
    "checkOutTime" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "AttendanceOnUser_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "AttendanceOnUser_attendanceId_userId_key" ON "AttendanceOnUser"("attendanceId", "userId");

-- AddForeignKey
ALTER TABLE "AttendanceOnUser" ADD CONSTRAINT "AttendanceOnUser_attendanceId_fkey" FOREIGN KEY ("attendanceId") REFERENCES "Attendance"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "AttendanceOnUser" ADD CONSTRAINT "AttendanceOnUser_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;
