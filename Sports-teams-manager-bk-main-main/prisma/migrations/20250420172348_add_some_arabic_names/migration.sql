/*
  Warnings:

  - A unique constraint covering the columns `[arabicName]` on the table `Club` will be added. If there are existing duplicate values, this will fail.
  - A unique constraint covering the columns `[arabicName]` on the table `Sport` will be added. If there are existing duplicate values, this will fail.

*/
-- AlterTable
ALTER TABLE "Club" ADD COLUMN     "arabicLocation" TEXT,
ADD COLUMN     "arabicName" TEXT;

-- AlterTable
ALTER TABLE "Profile" ADD COLUMN     "arabicAddress" TEXT;

-- AlterTable
ALTER TABLE "Sport" ADD COLUMN     "arabicName" TEXT;

-- AlterTable
ALTER TABLE "Team" ADD COLUMN     "arabicName" TEXT;

-- AlterTable
ALTER TABLE "User" ADD COLUMN     "arabicName" TEXT;

-- CreateIndex
CREATE UNIQUE INDEX "Club_arabicName_key" ON "Club"("arabicName");

-- CreateIndex
CREATE UNIQUE INDEX "Sport_arabicName_key" ON "Sport"("arabicName");
