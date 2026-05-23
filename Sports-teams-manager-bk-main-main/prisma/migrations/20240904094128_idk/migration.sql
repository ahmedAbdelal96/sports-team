/*
  Warnings:

  - You are about to drop the column `status` on the `Attendance` table. All the data in the column will be lost.
  - Added the required column `status` to the `AttendanceOnUser` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "Attendance" DROP COLUMN "status";

-- AlterTable
ALTER TABLE "AttendanceOnUser" ADD COLUMN     "status" "AttendanceStatus" NOT NULL;
