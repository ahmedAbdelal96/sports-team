/*
  Warnings:

  - You are about to drop the column `empId` on the `User` table. All the data in the column will be lost.

*/
-- DropIndex
DROP INDEX "User_teamId_empId_key";

-- AlterTable
ALTER TABLE "User" DROP COLUMN "empId";
