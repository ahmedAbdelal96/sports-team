/*
  Warnings:

  - You are about to drop the column `startTime` on the `TimeTable` table. All the data in the column will be lost.
  - Added the required column `startDate` to the `TimeTable` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "TimeTable" DROP COLUMN "startTime",
ADD COLUMN     "startDate" TIMESTAMP(3) NOT NULL;
