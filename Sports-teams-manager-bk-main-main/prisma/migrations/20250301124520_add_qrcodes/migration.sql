-- CreateTable
CREATE TABLE "AttendanceQRCode" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "attendanceId" TEXT NOT NULL,
    "checkInQRCode" TEXT NOT NULL,
    "checkOutQRCode" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "AttendanceQRCode_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "AttendanceQRCode_attendanceId_idx" ON "AttendanceQRCode"("attendanceId");

-- AddForeignKey
ALTER TABLE "AttendanceQRCode" ADD CONSTRAINT "AttendanceQRCode_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "AttendanceQRCode" ADD CONSTRAINT "AttendanceQRCode_attendanceId_fkey" FOREIGN KEY ("attendanceId") REFERENCES "Attendance"("id") ON DELETE CASCADE ON UPDATE CASCADE;
