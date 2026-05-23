-- AlterTable
ALTER TABLE "AttendanceQRCode" ADD COLUMN     "checkInUsed" BOOLEAN NOT NULL DEFAULT false,
ADD COLUMN     "checkOutUsed" BOOLEAN NOT NULL DEFAULT false;
