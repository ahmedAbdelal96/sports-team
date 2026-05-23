/*
  Warnings:

  - Made the column `nationality` on table `User` required. This step will fail if there are existing NULL values in that column.

*/
-- AlterTable
ALTER TABLE "User" ALTER COLUMN "nationality" SET NOT NULL,
ALTER COLUMN "gender" DROP DEFAULT;
