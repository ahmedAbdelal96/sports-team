/*
  Warnings:

  - Added the required column `teamId` to the `Due` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "Due" ADD COLUMN     "teamId" TEXT NOT NULL,
ALTER COLUMN "totalDues" SET DATA TYPE TEXT,
ALTER COLUMN "AmountRecieved" SET DATA TYPE TEXT;

-- AlterTable
ALTER TABLE "DuePayment" ALTER COLUMN "number" SET DATA TYPE TEXT;

-- AlterTable
ALTER TABLE "User" ALTER COLUMN "tall" SET DATA TYPE TEXT,
ALTER COLUMN "tshirtNumber" SET DATA TYPE TEXT,
ALTER COLUMN "weight" SET DATA TYPE TEXT;

-- AddForeignKey
ALTER TABLE "Due" ADD CONSTRAINT "Due_teamId_fkey" FOREIGN KEY ("teamId") REFERENCES "Team"("id") ON DELETE CASCADE ON UPDATE CASCADE;
