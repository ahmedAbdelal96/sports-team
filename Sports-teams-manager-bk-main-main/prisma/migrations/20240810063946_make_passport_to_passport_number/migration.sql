/*
  Warnings:

  - You are about to drop the column `Passport` on the `User` table. All the data in the column will be lost.
  - A unique constraint covering the columns `[PassportNumber]` on the table `User` will be added. If there are existing duplicate values, this will fail.

*/
-- DropIndex
DROP INDEX "User_Passport_key";

-- AlterTable
ALTER TABLE "User" DROP COLUMN "Passport",
ADD COLUMN     "PassportNumber" TEXT;

-- CreateIndex
CREATE UNIQUE INDEX "User_PassportNumber_key" ON "User"("PassportNumber");
